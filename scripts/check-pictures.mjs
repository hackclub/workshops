// Checks the pictures in the guides a pull request changes, so a broken or huge picture is caught before
// merge instead of after. The Build workflow runs it on pull requests with the changed files:
//
//   node scripts/check-pictures.mjs src/content/docs/guides/dodge.md src/content/docs/guides/dodge/screen.jpg
//
// With no files it checks every guide. It fails (exit 1) on:
//   - a picture file that isn't there
//   - a picture file over 8 MB (the Hack Club CDN refuses very big files, and they load slowly anyway)
//   - a private-user-images.githubusercontent.com link, which stops working after a few minutes
//     (it comes from copying a picture's address out of a private repo; drag the picture in again instead)
// and warns about a picture with no alt text. On GitHub each problem shows on its line of the file.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, extname, join, relative, resolve } from 'node:path'

const ROOT = process.cwd()
const MAX_MB = 8
const PICTURE = /\.(png|jpe?g|gif|webp|avif|svg)$/i
const onGitHub = !!process.env.GITHUB_ACTIONS

const walk = dir =>
  readdirSync(dir, { withFileTypes: true }).flatMap(e =>
    e.isDirectory()
      ? walk(join(dir, e.name))
      : /\.mdx?$/.test(e.name)
        ? [join(dir, e.name)]
        : []
  )

const given = process.argv.slice(2).filter(f => existsSync(f))
const pages = given.length
  ? given.filter(f => /\.mdx?$/.test(f))
  : walk(join(ROOT, 'src/content'))
const files = given.filter(f => PICTURE.test(f))

let errors = 0
let warnings = 0
const say = (kind, file, line, msg) => {
  if (kind === 'error') errors++
  else warnings++
  const where = relative(ROOT, resolve(file))
  if (onGitHub)
    console.log(`::${kind} file=${where}${line ? `,line=${line}` : ''}::${msg}`)
  else
    console.log(
      `${kind === 'error' ? 'Error' : 'Warning'}: ${where}${line ? `:${line}` : ''}: ${msg}`
    )
}
const sized = new Set() // each file is reported once, even when a page and the file list both name it
const tooBig = (file, line, path) => {
  if (sized.has(path)) return
  sized.add(path)
  const mb = statSync(path).size / 2 ** 20
  if (mb > MAX_MB)
    say(
      'error',
      file,
      line,
      `${relative(ROOT, path)} is ${mb.toFixed(1)} MB. Keep pictures under ${MAX_MB} MB: resize it, or run bun run update-guide <guide> --image <file>, which does it for you.`
    )
}

for (const page of pages) {
  const lines = readFileSync(page, 'utf8').split(/\r?\n/)
  let fenced = false
  lines.forEach((text, i) => {
    // Examples inside code blocks aren't real pictures.
    if (/^\s*(```|~~~)/.test(text)) fenced = !fenced
    if (fenced) return
    // So are examples written as inline code, like `![the board](./board.png)`.
    const prose = text.replace(/`[^`]*`/g, '')
    const refs = [
      ...[
        ...prose.matchAll(
          /!\[([^\]]*)\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g
        )
      ].map(m => ({ alt: m[1], url: m[2] })),
      ...[...prose.matchAll(/<img\b[^>]*?\bsrc=["']([^"']+)["'][^>]*>/gi)].map(
        m => ({
          alt: m[0].match(/\balt=["']([^"']*)["']/i)?.[1] ?? '',
          url: m[1]
        })
      )
    ]
    for (const { alt, url } of refs) {
      const line = i + 1
      if (
        /^https:\/\/private-user-images\.githubusercontent\.com\//i.test(url)
      ) {
        say(
          'error',
          page,
          line,
          'This picture link stops working after a few minutes. Drag the picture into the pull request description again and paste the new github.com/user-attachments link instead.'
        )
        continue
      }
      if (!/^https?:\/\//.test(url) && PICTURE.test(url.split(/[?#]/)[0])) {
        let rel = url.split(/[?#]/)[0]
        try {
          rel = decodeURI(rel)
        } catch {
          /* keep it as written */
        }
        const path = rel.startsWith('/')
          ? join(ROOT, 'public', rel)
          : resolve(dirname(page), rel)
        if (!existsSync(path))
          say(
            'error',
            page,
            line,
            `Can't find the picture ${url}. Check the file name and that it's in the guide's folder.`
          )
        else tooBig(page, line, path)
      }
      if (
        !alt.trim() &&
        (/^https?:\/\//.test(url) ||
          PICTURE.test(extname(url.split(/[?#]/)[0])))
      ) {
        say(
          'warning',
          page,
          line,
          "This picture has no alt text. Say what it shows inside the square brackets, for people who can't see it."
        )
      }
    }
  })
}
for (const f of files) tooBig(f, 0, resolve(f))

console.log(
  `Checked ${pages.length} page(s) and ${files.length} picture file(s): ${errors} error(s), ${warnings} warning(s).`
)
process.exit(errors ? 1 : 0)
