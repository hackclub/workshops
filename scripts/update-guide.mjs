// Gets a guide ready for an update pull request. It records a full check when requested, adds you to `credits`
// if you give your name, copies in any pictures you give it, and prints the link that opens a pull
// request with the update template.
//
//   bun run update-guide blink
//   bun run update-guide blink --name "Your Name" --for "updating it for Arduino IDE 2" --github you
//   bun run update-guide blink --image ~/Desktop/wiring.jpg --alt "the LED wired to pin 13"
//
// It only touches the front matter of that one guide, and it never adds the same person twice.
// Pictures go in a folder named after the guide (src/content/docs/guides/blink/), made smaller if they're
// big, and it prints the Markdown line for each one. After the pull request is merged, the image upload
// workflow moves them to the Hack Club CDN and swaps in the CDN link.
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  statSync,
  writeFileSync
} from 'node:fs'
import { basename, extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

const root = fileURLToPath(new URL('..', import.meta.url))
const guidesDir = join(root, 'src/content/docs/guides')
const repo = 'hackclub/workshops'

const help = `Get a guide ready for an update pull request.

  bun run update-guide <guide file name> [flags]

Flags:
  --checked            record today as the day you completed the whole guide
  --name <name>        your name, to add you to the guide's credits
  --for <what>         what you did, like "fixing the wiring steps" (needed with --name)
  --github <user>      your GitHub username, for the link on your name
  --image <file>       a picture to add (png, jpg, gif, webp or svg). Repeat it for more than one
  --alt <text>         what the picture shows, for people who can't see it. One per --image, in order
  --help               show this

With just a guide name, this records a full check. Adding a credit or picture alone leaves the date unchanged.`

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    checked: { type: 'boolean' },
    name: { type: 'string' },
    for: { type: 'string' },
    github: { type: 'string' },
    image: { type: 'string', multiple: true },
    alt: { type: 'string', multiple: true },
    help: { type: 'boolean' }
  }
})

if (values.help || positionals.length !== 1) {
  console.log(help)
  process.exit(values.help ? 0 : 1)
}

const slug = positionals[0].replace(/\.md$/, '').replace(/^.*\//, '')
const file = join(guidesDir, `${slug}.md`)
if (!existsSync(file)) {
  console.error(
    `There's no guide called "${slug}" in src/content/docs/guides. Use the file name without .md, like "blink".`
  )
  process.exit(1)
}
if (values.name && !values.for) {
  console.error(
    'Add --for with what you did, like --for "fixing the wiring steps", so the credit says why you are there.'
  )
  process.exit(1)
}

const text = readFileSync(file, 'utf8')
const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/)
if (!m) {
  console.error(
    `${slug}.md has no front matter between --- lines, so nothing was changed.`
  )
  process.exit(1)
}
let lines = m[1].split(/\r?\n/)
// Today's date where you are, not in UTC, so a late-night fix gets the right day.
const now = new Date()
const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()]
  .map(n => String(n).padStart(2, '0'))
  .join('-')

// A date-only invocation records a full check. Editing credits or images doesn't imply one.
const checked = values.checked || Object.keys(values).length === 0
if (checked) {
  const lc = lines.findIndex(l => /^last_checked:/.test(l))
  if (lc >= 0) lines[lc] = `last_checked: ${today}`
  else lines.push(`last_checked: ${today}`)
}

// credits: add one entry, under the existing list or as a new list.
let credited = false
if (values.name) {
  const already = lines.some(
    l => /^\s+-\s/.test(l) && l.includes(JSON.stringify(values.name))
  )
  if (!already) {
    const parts = [
      `name: ${JSON.stringify(values.name)}`,
      `for: ${JSON.stringify(values.for)}`
    ]
    if (values.github)
      parts.push(
        `url: ${JSON.stringify(`https://github.com/${values.github.replace(/^@/, '')}`)}`
      )
    const entry = `  - { ${parts.join(', ')} }`
    const start = lines.findIndex(l => /^credits:\s*$/.test(l))
    if (start >= 0) {
      let end = start + 1
      while (end < lines.length && /^\s+/.test(lines[end])) end++
      lines.splice(end, 0, entry)
    } else if (lines.some(l => /^credits:/.test(l))) {
      console.error(
        'This guide writes credits on one line. Add yourself by hand, like the example in the pull request template.'
      )
      process.exit(1)
    } else {
      const at = lines.findIndex(l => /^(source|license|ysws|topics):/.test(l))
      lines.splice(at >= 0 ? at : lines.length, 0, 'credits:', entry)
    }
    credited = true
  }
}

// Pictures: checked first, so a bad file stops the script before anything is written.
const MAX_MB = 8 // the build's picture check fails above this, and the CDN refuses very big files
const images = (values.image ?? []).map((src, i) => {
  const from = src.replace(/^~(?=\/|$)/, process.env.HOME ?? '~')
  if (!existsSync(from)) {
    console.error(`Can't find the picture ${src}.`)
    process.exit(1)
  }
  const ext = extname(from).toLowerCase()
  if (!/^\.(png|jpe?g|gif|webp|svg)$/.test(ext)) {
    console.error(
      `${basename(from)} isn't a png, jpg, gif, webp or svg. Save it as one of those first.`
    )
    process.exit(1)
  }
  // A short, safe file name: "My Photo (1).JPG" becomes "my-photo-1.jpg".
  const name =
    basename(from, extname(from))
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 50) || `picture-${i + 1}`
  return {
    from,
    ext: ext === '.jpeg' ? '.jpg' : ext,
    name,
    alt: values.alt?.[i]?.trim() ?? ''
  }
})
const added = []
if (images.length) {
  const dir = join(guidesDir, slug)
  mkdirSync(dir, { recursive: true })
  // sharp is already a dependency (the share pictures use it). It makes a big photo smaller; a gif or an
  // svg is copied as it is, so animations and drawings keep working.
  const sharp = (await import('sharp')).default
  for (const img of images) {
    let target = join(dir, `${img.name}${img.ext}`)
    for (let n = 2; existsSync(target); n++)
      target = join(dir, `${img.name}-${n}${img.ext}`)
    if (img.ext === '.gif' || img.ext === '.svg') copyFileSync(img.from, target)
    else {
      const pic = sharp(img.from, { failOn: 'none' })
        .rotate()
        .resize({ width: 1600, withoutEnlargement: true })
      if (img.ext === '.png')
        await pic
          .png({ compressionLevel: 9, palette: true, quality: 90 })
          .toFile(target)
      else if (img.ext === '.webp')
        await pic.webp({ quality: 82 }).toFile(target)
      else await pic.jpeg({ quality: 82, mozjpeg: true }).toFile(target)
    }
    const mb = statSync(target).size / 2 ** 20
    if (mb > MAX_MB) {
      console.error(
        `${basename(target)} is still ${mb.toFixed(1)} MB, over the ${MAX_MB} MB limit. Make it shorter or smaller (a gif can often be a short .mp4 clip) and try again.`
      )
      process.exit(1)
    }
    added.push({ ...img, file: basename(target), mb })
  }
}

writeFileSync(
  file,
  text.replace(m[1], () => lines.join('\n'))
)

console.log(`Updated src/content/docs/guides/${slug}.md`)
if (checked) console.log(`  last_checked is ${today}`)
if (credited) console.log(`  ${values.name} is in credits, for ${values.for}`)
else if (values.name) console.log(`  ${values.name} was already in credits`)
if (added.length) {
  console.log(
    `  ${added.length === 1 ? '1 picture' : `${added.length} pictures`} added to src/content/docs/guides/${slug}/`
  )
  console.log(`
Paste each line where the picture goes in the guide:`)
  for (const a of added)
    console.log(
      `  ![${a.alt || 'WHAT THE PICTURE SHOWS'}](./${slug}/${a.file})`
    )
  if (added.some(a => !a.alt))
    console.log(
      `  (put what each picture shows in place of the capitals, for people who can't see it)`
    )
}
console.log(`
Next:
  1. Make your change and check it with bun run dev at http://localhost:4321/guides/${slug}/
  2. Commit and push to your fork
  3. Open the pull request with the update template:
     https://github.com/${repo}/compare/main...YOUR-USERNAME:YOUR-BRANCH?quick_pull=1&template=update-guide.md&title=${encodeURIComponent(`Update ${slug}: `)}
     (put your GitHub username and branch name in place of the capitals)`)
