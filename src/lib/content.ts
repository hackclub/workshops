// Reads every page of the site from src/content/docs: the guides, the YSWS programs and the docs.
// This is the only file that knows where the text lives. Everything else asks getCollection() for it, so if the
// guides move, only this file changes.
import { execFileSync } from 'node:child_process'
import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { z } from 'zod'
import { HOME, SITE } from './site'

const ROOT = 'src/content/docs'

// What someone running a guide as a workshop needs. A guide has one set; a workshop in parts has one for each part.
const address = z
  .string()
  .regex(
    /^(https:\/\/|\/[^/])/,
    'needs a full https:// address, or a /path to a file in public/'
  )
const lesson = z.object({
  slides: z.url().optional(), // the deck people present (Figma, Google Slides, Canva, Pitch...), shown above the guide
  slides_source: z.url().optional(), // the same deck where it can be copied and edited, when that is another address
  slides_pdf: address.optional(), // the deck as a PDF, for when the deck's site is slow or blocked
  notes: address.optional(), // speaker notes, or a sheet to hand out
  poster: address.optional(), // a poster to hang up before the workshop
  video: z.url().optional() // a walkthrough video, shown above the guide
})

// Fields every page can have. The rules only guides must follow (difficulty, time, topics, a real ysws slug, a url
// for links) are checked in src/lib/guides.ts, which fails the build with a clear error.
const fields = z.object({
  title: z.string(),
  description: z.string().optional(),
  type: z.enum(['guide', 'jam', 'batch', 'workshop', 'link']).optional(),
  author: z.string().optional(), // one name; use authors for more people or a GitHub picture
  // Who wrote it. github shows their GitHub picture and links to their profile.
  authors: z
    .array(z.object({ name: z.string(), github: z.string().optional() }))
    .optional(),
  // Anyone else to thank: art, photos, testing, the original version.
  credits: z
    .array(
      z.object({ name: z.string(), for: z.string(), url: z.url().optional() })
    )
    .default([]),
  source: z.url().optional(), // where the guide first lived, like a workshops.hackclub.com page
  ysws: z.string().optional(), // slug of a page in src/content/docs/ysws
  topics: z.array(z.string()).default([]), // the first is the guide's main topic, where the sidebar files it
  // The subcategory inside its main topic, like "Raspberry Pi" under Hardware (the list is in src/lib/categories.ts).
  // Left out, the site picks one from the title.
  category: z.string().optional(),
  // Its place in a series inside that subcategory: 1, 2, 3... Guides with an order come first, in that order.
  order: z.number().optional(),
  languages: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]), // extra words a guide is found by, like ["version control", "pcb"]
  difficulty: z.enum(['beginner', 'intermediate', 'advanced']).optional(),
  time: z.string().optional(), // "1 hour", "2-3 hours"
  last_checked: z.coerce.date().optional(),
  thumbnail: z.string().optional(), // CDN URL (a local ./cover.png only shows after the upload script runs)
  url: z.url().optional(), // for type: link
  license: z.string().optional(), // the original's licence when it isn't this repo's, like "CC BY-SA 4.0"
  ...lesson.shape,
  // For a workshop in parts: the materials of each part. "part: 2" belongs to the heading "## Part 2: ...".
  parts: z
    .array(lesson.extend({ part: z.number().int().positive() }))
    .optional(),
  // Set when this copy isn't the author's own version any more: the page says so under its title and links the original.
  // "improved" has fixes and new steps; "rewritten" is mostly new text.
  changed: z.enum(['improved', 'rewritten']).optional(),
  imported: z.boolean().optional(), // moved here from an older site or repo
  // Set to false on guides that are not a build (reference, tips, process, links): hides the "You built it!" card.
  finish: z.boolean().optional(),
  // Up to 3 guide slugs (like first-website) for "What to build next". Left out, the site picks them.
  build_next: z.array(z.string()).max(3).optional(),
  // Page settings
  tableOfContents: z.boolean().optional(), // false hides "On this page"
  editUrl: z.boolean().optional(), // false hides "Edit page"
  lastUpdated: z.boolean().optional(), // false hides the date
  pagefind: z.boolean().optional(), // false keeps a page out of the search
  // YSWS program pages
  program: z
    .object({
      status: z.enum(['running', 'ended', 'upcoming']),
      site: z.url().optional(),
      color: z.string().optional(), // background behind the logo, like the program's own site
      background: z.string().optional(), // the program's own background picture: /programs/<slug>/background.<ext>
      icon: z.string().optional(), // small square picture for the sidebar and guide pages: /programs/<slug>/icon.png
      logo: z.string().optional(), // the program's wordmark for cards: /programs/<slug>/logo.webp
      art: z.string().optional(), // who made the logo, shown on the program page
      // Optional project submission URL for the program API.
      submit: z.url().optional(),
      // The program's Slack channel for questions: "Stuck?" on its guides opens it.
      help: z
        .object({
          channel: z.string(),
          id: z.string().regex(/^C[A-Z0-9]{6,}$/)
        })
        .optional()
    })
    .optional()
})

export type Lesson = z.infer<typeof lesson>
export type PageData = z.infer<typeof fields>
export type Entry = {
  /** The page's address without slashes at the ends: "guides/blink", "ysws/pixl", "docs/write" or "index". */
  id: string
  data: PageData
  /** The Markdown under the front matter. */
  body: string
  /** The file, from the root of the repo. */
  filePath: string
}

/** Every Markdown file in a folder, with its front matter checked. src/lib/pages.ts reads its own two folders with it. */
export function readFolder<T extends z.ZodType>(root: string, schema: T) {
  type Item = { id: string; data: z.infer<T>; body: string; filePath: string }
  const problems: string[] = []
  const entries = (
    readdirSync(path.join(/* turbopackIgnore: true */ process.cwd(), root), {
      recursive: true
    }) as string[]
  )
    .map(f => f.replaceAll('\\', '/'))
    .filter(f => /\.mdx?$/.test(f))
    .sort()
    .flatMap((file): Item[] => {
      const filePath = `${root}/${file}`
      // Normalise Windows line endings, so a CRLF checkout builds the same site.
      const { data, content } = matter(
        readFileSync(
          path.join(/* turbopackIgnore: true */ process.cwd(), filePath),
          'utf8'
        ).replace(/\r\n?/g, '\n')
      )
      const checked = schema.safeParse(data)
      if (!checked.success) {
        problems.push(
          ...checked.error.issues.map(
            i =>
              `${filePath}: ${i.path.join('.') || 'front matter'}: ${i.message}`
          )
        )
        return []
      }
      return [
        {
          id: file.replace(/\.mdx?$/, '').replace(/\/index$/, ''),
          data: checked.data,
          body: content,
          filePath
        }
      ]
    })
  if (problems.length)
    throw new Error(`Some pages need fixing:\n  ${problems.join('\n  ')}`)
  return entries
}
// The API docs give addresses on workshops.hackclub.com. On a copy of the site that lives somewhere else (SITE_URL), they give
// that copy's own, so an example you paste works.
const ours =
  /(?<=https:\/\/|`)workshops\.hackclub\.com(?=\/(?:api|guides|ysws|programs|covers|\?)|['"`])/g
const read = (): Entry[] =>
  readFolder(ROOT, fields).map(e =>
    e.id.startsWith('docs/api') && SITE.origin !== HOME
      ? { ...e, body: e.body.replace(ours, SITE.host) }
      : e
  )

let all: Entry[] | undefined
let byId: Map<string, Entry> | undefined

/** Every page. Read once per build (and on each request in `bun run dev`, so an edit shows after a refresh). */
export async function getCollection(): Promise<Entry[]> {
  if (process.env.NODE_ENV === 'development') return read()
  return (all ??= read())
}

export async function getPage(id: string): Promise<Entry | undefined> {
  if (process.env.NODE_ENV === 'development')
    return read().find(e => e.id === id)
  byId ??= new Map((await getCollection()).map(e => [e.id, e]))
  return byId.get(id)
}

let dates: Map<string, string> | undefined

/** When a page last changed, from git. Empty when the build has no git history, or only part of it: a shallow
 *  clone (Vercel's, unless VERCEL_DEEP_CLONE is set) would show the day of its first commit on every page. */
export function lastUpdated(filePath: string): Date | undefined {
  if (!dates) {
    dates = new Map()
    try {
      if (
        execFileSync('git', ['rev-parse', '--is-shallow-repository'], {
          encoding: 'utf8'
        }).trim() === 'true'
      )
        return
      const log = execFileSync(
        'git',
        ['log', '--format=t:%cI', '--name-only', '--', 'src/content'],
        { encoding: 'utf8', maxBuffer: 1 << 28 }
      )
      let date = ''
      for (const line of log.split('\n')) {
        if (line.startsWith('t:')) date = line.slice(2)
        else if (line && !dates.has(line)) dates.set(line, date)
      }
    } catch {
      /* no git here: pages show no date */
    }
  }
  const d = dates.get(filePath)
  return d ? new Date(d) : undefined
}
