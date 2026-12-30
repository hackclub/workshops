// Makes a new guide. It asks a few questions, checks every answer against the rules the build uses
// (src/content.config.ts and src/lib/guides.ts), and writes src/content/docs/guides/<slug>.md with
// the front matter filled in and the body copied from .github/guide-template.md.
//
//   bun run new-guide                      asks each question
//   bun run new-guide --help            lists the flags, for answering without questions
//
// It never overwrites a file, and it writes nothing until every answer is in.
import { createInterface } from 'node:readline/promises'
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { readCutGuides } from './cut-guides.mjs'

const root = fileURLToPath(new URL('..', import.meta.url))
const guidesDir = join(root, 'src/content/docs/guides')
const yswsDir = join(root, 'src/content/docs/ysws')
const topicsFile = join(root, 'src/lib/topics.ts')
// The body of each kind of guide. The first line of each file says what it's for.
const templates = {
  build: join(root, '.github/templates/build.md'),
  reference: join(root, '.github/templates/reference.md')
}

const help = `Make a new guide in src/content/docs/guides.

  bun run new-guide                    answer the questions one by one
  bun run new-guide [flags]            answer some or all of them with flags

Flags (any you leave out are asked, unless you add --yes):
  --title "Make a weather station"
  --description "Read temperature with an ESP32 and show it on a web page."
  --author "Your Name"
  --github your-github-username        optional
  --ysws tty                           optional: a program's file name in src/content/docs/ysws
  --topics "Hardware, Web"             one or more of the topics; the first is the main one
  --languages "C++, Arduino"           optional
  --difficulty beginner                beginner, intermediate or advanced
  --time "2 hours"
  --template build                     optional: build (default, the reader makes something) or
                                       reference (explains an idea; no "You built it!" card)
  --link https://example.com/guide     only for a guide that lives on another site
  --yes                                don't ask anything: fail if a needed flag is missing
  --help                               show this
`

let args
try {
  args = parseArgs({
    options: {
      title: { type: 'string' },
      description: { type: 'string' },
      author: { type: 'string' },
      github: { type: 'string' },
      ysws: { type: 'string' },
      topics: { type: 'string' },
      languages: { type: 'string' },
      difficulty: { type: 'string' },
      time: { type: 'string' },
      template: { type: 'string' },
      link: { type: 'string' },
      yes: { type: 'boolean', short: 'y', default: false },
      help: { type: 'boolean', short: 'h', default: false }
    }
  }).values
} catch (e) {
  console.error(`${e.message}\n\n${help}`)
  process.exit(1)
}
if (args.help) {
  console.log(help)
  process.exit(0)
}

// ---------------------------------------------------------------- what the repo allows

const frontMatter = text => text.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? ''
const unquote = s => s.trim().replace(/^(['"])(.*)\1$/, '$2')
const mdFiles = dir =>
  existsSync(dir) ? readdirSync(dir).filter(f => /\.mdx?$/.test(f)) : []

// File names match the guides that are here already.
const slugify = s =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

// YSWS programs: one page each in src/content/docs/ysws.
const programs = mdFiles(yswsDir)
  .map(f => {
    const fm = frontMatter(readFileSync(join(yswsDir, f), 'utf8'))
    const slug = f.replace(/\.mdx?$/, '')
    const title = fm.match(/^title:\s*(.+)$/m)
    return {
      slug,
      title: title ? unquote(title[1]) : slug,
      running: /^\s+status:\s*running\b/m.test(fm)
    }
  })
  .sort((a, b) => a.title.localeCompare(b.title))

// Topics: the tiles on the home page, from src/lib/topics.ts.
const topics = [
  ...readFileSync(topicsFile, 'utf8').matchAll(/name:\s*'([^']+)'/g)
].map(m => m[1])
if (!topics.length) {
  console.error(`Couldn't read the topics from ${topicsFile}.`)
  process.exit(1)
}

// Languages: the ones guides already use, most used first, so spellings stay the same.
const languageCount = new Map()
const spelling = new Map()
const countLanguage = (raw, n = 1) => {
  const name = unquote(raw)
  if (!name) return
  const key = name.toLowerCase()
  if (!spelling.has(key)) spelling.set(key, name)
  languageCount.set(key, (languageCount.get(key) ?? 0) + n)
}
const common = [
  'JavaScript',
  'TypeScript',
  'Python',
  'HTML',
  'CSS',
  'C',
  'C++',
  'C#',
  'Go',
  'Rust',
  'Arduino',
  'Bash',
  'GDScript',
  'Lua'
]
for (const l of common) countLanguage(l, 0)
for (const f of mdFiles(guidesDir)) {
  const fm = frontMatter(readFileSync(join(guidesDir, f), 'utf8'))
  const inline = fm.match(/^languages:\s*\[(.*)\]\s*$/m)
  if (inline) inline[1].split(',').forEach(l => countLanguage(l))
  const block = fm.match(/^languages:\s*\r?\n((?:\s+-\s+.*\r?\n?)+)/m)
  if (block)
    block[1]
      .split(/\r?\n/)
      .forEach(l => countLanguage(l.replace(/^\s+-\s+/, '')))
}
// Suggest the common ones, most used first (not every spelling guides use, like "JS").
const commonLanguages = common
  .sort(
    (a, b) =>
      languageCount.get(b.toLowerCase()) - languageCount.get(a.toLowerCase())
  )
  .slice(0, 10)
  .map(l => spelling.get(l.toLowerCase()))

// ---------------------------------------------------------------- checking answers

class Invalid extends Error {}
const no = msg => {
  throw new Invalid(msg)
}
const oneLine = (s, what, max) => {
  const v = s.trim().replace(/\s+/g, ' ')
  if (!v) no(`Please add ${what}.`)
  if (v.length > max)
    no(`Keep it under ${max} characters (this one has ${v.length}).`)
  return v
}
const isSkip = s => /^(|0|none|no|n|-)$/i.test(s.trim())

// "45 minutes", "2 hours", "2-3 hours", "1h30m", "half an hour": the lengths src/lib/guides.ts can sort.
const hasLength = time =>
  /(\d+(?:\.\d+)?)(?:\s*(?:-|to)\s*\d+(?:\.\d+)?)?\s*(hours?|hrs?|h|minutes?|mins?|m)(?![a-z])/.test(
    time
      .toLowerCase()
      .replace(/half an hour/g, '30 minutes')
      .replace(/\ban hour\b/g, '1 hour')
  )

const fileFor = slug => join(guidesDir, `${slug}.md`)
const taken = slug =>
  existsSync(fileFor(slug)) || existsSync(join(guidesDir, `${slug}.mdx`))

const checks = {
  title(s) {
    const title = oneLine(s, 'a title', 120)
    const slug = slugify(title)
    if (!slug)
      no(
        'The title needs some letters or numbers, so the guide gets a file name.'
      )
    if (taken(slug))
      no(
        `src/content/docs/guides/${slug}.md already exists. Pick another title, or edit that guide instead.`
      )
    const cut = readCutGuides(root).find(c => c.guide === slug)
    if (cut)
      no(
        `This guide was taken off the site on ${cut.cut_on}: ${cut.reason} If it should come back, take its line out of docs/cut-guides.csv first.`
      )
    return { title, slug }
  },
  description: s => oneLine(s, 'a one-line description', 200),
  author: s => oneLine(s, 'your name', 80),
  github(s) {
    const v = s
      .trim()
      .replace(/^@/, '')
      .replace(/^https?:\/\/(www\.)?github\.com\//i, '')
      .replace(/\/+$/, '')
    if (isSkip(v)) return undefined
    if (!/^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i.test(v))
      no(
        "That isn't a GitHub username (letters, numbers and single dashes). Press Enter to skip it."
      )
    return v
  },
  ysws(s) {
    const v = s.trim()
    if (isSkip(v)) return undefined
    const n = Number(v)
    if (Number.isInteger(n) && n >= 1 && n <= programs.length)
      return programs[n - 1].slug
    const found = programs.find(
      p =>
        p.slug === v.toLowerCase() || p.title.toLowerCase() === v.toLowerCase()
    )
    if (found) return found.slug
    no(`"${v}" isn't a program. Type a number from the list, or 0 for none.`)
  },
  topics(s) {
    const picked = []
    for (const word of s.split(/[,\s]+/).filter(Boolean)) {
      const n = Number(word)
      const topic = Number.isInteger(n)
        ? topics[n - 1]
        : topics.find(t => t.toLowerCase() === word.toLowerCase())
      if (!topic)
        no(
          `"${word}" isn't one of the topics. Type numbers from the list, like 3 or 3, 1.`
        )
      if (!picked.includes(topic)) picked.push(topic)
    }
    if (!picked.length) no('Pick at least one topic.')
    return picked
  },
  languages(s) {
    if (isSkip(s)) return []
    const picked = []
    for (const raw of s.split(',')) {
      const v = raw.trim()
      if (!v) continue
      if (v.length > 30)
        no(
          `"${v}" is long for a language name. Separate languages with commas.`
        )
      const name = spelling.get(v.toLowerCase()) ?? v
      if (!picked.some(p => p.toLowerCase() === name.toLowerCase()))
        picked.push(name)
    }
    return picked
  },
  difficulty(s) {
    const v = s.trim().toLowerCase()
    const levels = ['beginner', 'intermediate', 'advanced']
    const found =
      levels[Number(v) - 1] ?? levels.find(l => v && l.startsWith(v))
    if (!found) no('Type beginner, intermediate or advanced (or 1, 2 or 3).')
    return found
  },
  time(s) {
    const v = oneLine(s, 'how long it takes', 30)
    if (!hasLength(v))
      no(
        'Write a length with a unit, like "45 minutes", "2 hours" or "2-3 hours".'
      )
    return v
  },
  template(s) {
    const v = s.trim().toLowerCase()
    if (isSkip(v)) return 'build'
    const kinds = ['build', 'reference']
    const found = kinds[Number(v) - 1] ?? kinds.find(k => k === v)
    if (!found)
      no('Type build or reference (or 1 or 2). Press Enter for build.')
    return found
  },
  isLink(s) {
    const v = s.trim().toLowerCase()
    if (/^(|n|no)$/.test(v)) return false
    if (/^(y|yes)$/.test(v)) return true
    no('Type y or n.')
  },
  url(s) {
    const v = s.trim()
    let ok = false
    try {
      ok = /^https?:$/.test(new URL(v).protocol)
    } catch {}
    if (!ok) no('Paste the full link, starting with https://')
    return v
  }
}

// ---------------------------------------------------------------- asking

let rl
let lines
const piped = !process.stdin.isTTY

async function readLine(prompt) {
  if (!rl) {
    rl = createInterface({
      input: process.stdin,
      output: process.stdout,
      terminal: !piped
    })
    rl.on('SIGINT', () => {
      console.log('\nStopped. Nothing was written.')
      process.exit(130)
    })
    // The iterator keeps lines that arrive early, so answers piped in all at once aren't lost.
    lines = rl[Symbol.asyncIterator]()
  }
  rl.setPrompt(prompt)
  rl.prompt()
  const { value, done } = await lines.next()
  if (done) return undefined
  if (piped) process.stdout.write(`${value}\n`) // show piped answers, so the log reads like a session
  return value
}

const problems = [] // with --yes, every missing or wrong flag, listed together at the end

// Answers from a flag when there is one, otherwise asks (showing `intro` first) until the answer passes.
async function ask(name, question, flag, check, intro) {
  if (flag !== undefined) {
    try {
      return check(flag)
    } catch (e) {
      if (!(e instanceof Invalid)) throw e
      if (args.yes) return void problems.push(`--${name}: ${e.message}`)
      console.log(`--${name}: ${e.message}`)
    }
  } else if (args.yes) {
    try {
      return check('')
    } catch (e) {
      if (!(e instanceof Invalid)) throw e
      return void problems.push(`--${name} is needed.`)
    }
  }
  if (intro) console.log(`\n${intro}`)
  for (;;) {
    const line = await readLine(`${question} `)
    if (line === undefined) {
      console.error(
        `\nThe input ended before "${question}" was answered. Nothing was written.`
      )
      process.exit(1)
    }
    try {
      return check(line)
    } catch (e) {
      if (!(e instanceof Invalid)) throw e
      console.log(`  ${e.message}`)
    }
  }
}

const columns = items => {
  const width = Math.max(...items.map(i => i.length)) + 2
  const per = Math.max(1, Math.min(3, Math.floor(78 / width)))
  const rows = Math.ceil(items.length / per)
  const out = []
  for (let r = 0; r < rows; r++) {
    const row = []
    for (let c = 0; c < per; c++) {
      const i = c * rows + r
      if (i < items.length) row.push(items[i].padEnd(width))
    }
    out.push(`  ${row.join('').trimEnd()}`)
  }
  return out.join('\n')
}
// ---------------------------------------------------------------- the questions

if (!args.yes)
  console.log(`Let's make a new guide. Questions marked (optional) can be skipped with Enter.
Ctrl+C stops at any point, and nothing is written until the last answer.`)

const { title, slug } =
  (await ask(
    'title',
    'Title:',
    args.title,
    checks.title,
    'What does the reader make? Like "Make a weather station".'
  )) ?? {}
const description = await ask(
  'description',
  'Description:',
  args.description,
  checks.description,
  'One line about what the reader makes, like "Read temperature with an ESP32 and show it on a web page."'
)
const author = await ask(
  'author',
  'Your name:',
  args.author,
  checks.author,
  'Who wrote it? Your name shows on the guide.'
)
const github = await ask(
  'github',
  'GitHub username (optional):',
  args.github,
  checks.github
)

const ysws = await ask(
  'ysws',
  'Program number (0 for none):',
  args.ysws,
  checks.ysws,
  `Is it for a You Ship We Ship program? (* running now)\n   0. None\n${columns(
    programs.map(
      (p, i) =>
        `${String(i + 1).padStart(2)}. ${p.title}${p.running ? ' *' : ''}`
    )
  )}`
)

const pickedTopics = await ask(
  'topics',
  'Topic numbers, like 3 or 3, 1:',
  args.topics,
  checks.topics,
  `Topics: pick one or more. The first is the main one.\n${columns(topics.map((t, i) => `${i + 1}. ${t}`))}`
)

const languages = await ask(
  'languages',
  'Languages (optional):',
  args.languages,
  checks.languages,
  `Languages and tools, separated by commas. Common ones: ${commonLanguages.join(', ')}`
)

const difficulty = await ask(
  'difficulty',
  'Difficulty:',
  args.difficulty,
  checks.difficulty,
  'How hard is it? 1. beginner  2. intermediate  3. advanced'
)

const time = await ask(
  'time',
  'Time:',
  args.time,
  checks.time,
  'How long does it take, like "45 minutes" or "2-3 hours"?'
)

const isLink =
  args.link !== undefined ||
  (await ask(
    'link',
    'Link guide? (y/N):',
    undefined,
    checks.isLink,
    'Does the guide live on another site, so its card should just open that link?'
  ))
const url = isLink
  ? await ask('link', 'Link to the guide:', args.link, checks.url)
  : undefined
const kind = isLink
  ? 'build'
  : await ask(
      'template',
      'Kind of guide (1 build, 2 reference, Enter for build):',
      args.template,
      checks.template,
      `What is it?\n   1. build      the reader makes something, and ends with "You built it!"\n   2. reference  explains an idea, tool or rules, with no project to finish`
    )

if (rl) rl.close()
if (problems.length) {
  console.error(
    `Nothing was written. Fix these flags:\n  ${problems.join('\n  ')}\n\nRun with --help for every flag.`
  )
  process.exit(1)
}

// ---------------------------------------------------------------- writing the file

const now = new Date()
const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()]
  .map(n => String(n).padStart(2, '0'))
  .join('-')
const q = s => JSON.stringify(s) // a JSON string is a valid double-quoted YAML string
const list = xs => `[${xs.map(q).join(', ')}]`

const front = [
  '---',
  `title: ${q(title)}`,
  `description: ${q(description)}`,
  `type: ${isLink ? 'link' : 'guide'}`,
  'authors:',
  `  - name: ${q(author)}`,
  ...(github ? [`    github: ${q(github)}`] : []),
  ...(url ? [`url: ${q(url)}`] : []),
  ...(ysws ? [`ysws: ${ysws}`] : []),
  `topics: ${list(pickedTopics)}`,
  `languages: ${list(languages)}`,
  `difficulty: ${difficulty}`,
  `time: ${q(time)}`,
  `last_checked: ${today}`,
  ...(kind === 'reference' ? ['finish: false'] : []), // no "You built it!" card: there's nothing to build
  '---'
].join('\n')

// The template starts with a note for people copying it by hand; the guide doesn't need it.
const body = isLink
  ? `This guide lives on its own site: [open it](${url}).\n`
  : readFileSync(templates[kind], 'utf8')
      .replace(/\r\n/g, '\n')
      .replace(/^\s*<!--[\s\S]*?-->\s*/, '')

const file = fileFor(slug)
const shortPath = `src/content/docs/guides/${slug}.md`
try {
  writeFileSync(file, `${front}\n\n${body}`, { flag: 'wx' }) // wx: fail instead of overwriting
} catch (e) {
  if (e.code === 'EEXIST') {
    console.error(
      `${shortPath} already exists, so nothing was written. Pick another title.`
    )
    process.exit(1)
  }
  throw e
}

console.log(`
Made ${shortPath}

${front}

Next:
${
  isLink
    ? `  1. Check the link and the description in that file. The card on the site opens the link.`
    : `  1. Write your guide in that file. Each section has a note saying what goes in it;
     delete the notes and any section you don't need.
  2. Put pictures next to the file and add them like ![what the picture shows](./picture.png),
     or drag them into your pull request and paste the link GitHub gives you.
     After merge, both move to the Hack Club CDN by themselves.`
}
  ${isLink ? 2 : 3}. Run bun run dev and open http://localhost:4321/guides/${slug}/ to see it.
  ${isLink ? 3 : 4}. Open a pull request and tick its checklist. The build checks the front matter again.

The full guide to writing one is at http://localhost:4321/write/ (src/content/docs/write/).`)
