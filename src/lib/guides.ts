import { getCollection, type Entry } from './content'
import { redirectedGuides } from './redirects.mjs'

// A guide whose address redirects to another page (src/lib/redirects.mjs) is not listed anywhere.
const listed = (d: { id: string }) =>
  d.id.startsWith('guides/') && !redirectedGuides.has(d.id)
import {
  GITHUB_SECTION,
  languageName,
  sectionIndex,
  topicSections
} from './sections'

export type Program = {
  slug: string
  name: string
  description: string
  status: 'running' | 'ended' | 'upcoming'
  site?: string
  icon?: string
  logo?: string
  art?: string
  color: string
  background?: string
  submit?: string
  help?: { channel: string; url: string }
  guides: number
}

// A program without its own colour still gets a plate, from Hack Club's palette, picked by name.
const plates = [
  '#1f2d3d',
  '#8492a6',
  '#ec3750',
  '#338eda',
  '#a633d6',
  '#33d6a6'
]
const plateFor = (slug: string) =>
  plates[[...slug].reduce((n, c) => n + c.charCodeAt(0), 0) % plates.length]

export function toProgram(d: Entry, guides = 0): Program {
  const p = d.data.program
  return {
    slug: d.id.replace('ysws/', ''),
    name: d.data.title,
    description: d.data.description ?? '',
    status: p?.status ?? 'ended',
    site: p?.site,
    icon: p?.icon,
    logo: p?.logo,
    art: p?.art,
    color: p?.color ?? plateFor(d.id),
    background: p?.background,
    submit: p?.submit,
    help: p?.help && {
      channel: p.help.channel,
      url: `https://hackclub.slack.com/archives/${p.help.id}`
    },
    guides
  }
}

export async function getPrograms(): Promise<Program[]> {
  const docs = await getCollection()
  const count = (slug: string) =>
    docs.filter(d => listed(d) && d.data.ysws === slug).length
  return docs
    .filter(d => d.id.startsWith('ysws/'))
    .map(d => toProgram(d, count(d.id.replace('ysws/', ''))))
    .sort(
      (a, b) =>
        Number(b.status === 'running') - Number(a.status === 'running') ||
        a.name.localeCompare(b.name)
    )
}

// Everyone who wrote a guide: authors, or the older single author line.
export function authorsOf(d: Pick<Entry['data'], 'author' | 'authors'>) {
  if (d.authors?.length) return d.authors
  return [
    {
      name: d.author ?? 'Hack Club',
      github: !d.author || d.author === 'Hack Club' ? 'hackclub' : undefined
    }
  ]
}

export type GuideCard = {
  slug: string
  title: string
  description: string
  type: string
  author?: string
  ysws?: string
  yswsName?: string
  program?: Pick<Program, 'slug' | 'name' | 'icon' | 'logo' | 'color'>
  topics: string[]
  // Where the sidebar files the guide (src/lib/sections.ts): its main topic, and the section inside it,
  // like "Raspberry Pi" under Hardware. A guide in a small, unsplit topic has no section.
  sectionTopic: string
  section?: string
  // Its place in a series inside its section (front matter `order`), so a filtered section lists the series in order.
  order?: number
  languages: string[]
  // The one language the sidebar and the Language filter file a guide under: the first that is not HTML or CSS.
  language: string
  tags: string[]
  difficulty?: string
  time?: string
  minutes: number
  lastChecked?: string
  unverified: boolean
  outdated: boolean
  thumbnail?: string
  cover: string // the thumbnail, or a drawn picture for the guide's topic when it has none
  href?: string // set for type: link, opens the linked site
}

// A guide with no picture of its own gets a drawn one, made by src/app/covers/[file]/route.ts.
export const coverOf = (slug: string, thumbnail?: string) =>
  thumbnail ?? `/covers/${slug.replace(/^guides\//, '')}.svg`

const YEAR = 365 * 24 * 60 * 60 * 1000

// "45 minutes", "2 hours", "2-3 hours", "1 hour 30 minutes", "1h30m", "half an hour" -> minutes, for sorting.
// A range counts as its lower end.
export function toMinutes(time?: string) {
  if (!time) return 9999
  const t = time
    .toLowerCase()
    .replace(/half an hour/g, '30 minutes')
    .replace(/\ban hour\b/g, '1 hour')
  let total = 0
  let found = false
  for (const m of t.matchAll(
    /(\d+(?:\.\d+)?)(?:\s*(?:-|to)\s*\d+(?:\.\d+)?)?\s*(hours?|hrs?|h|minutes?|mins?|m)(?![a-z])/g
  )) {
    found = true
    total += m[2].startsWith('h') ? parseFloat(m[1]) * 60 : parseFloat(m[1])
  }
  if (found) return total
  const n = parseFloat(t)
  return Number.isNaN(n) ? 9999 : n * 60 // a bare number means hours
}

// Most web guides list HTML and CSS first, so the main language is the first one that is neither.
const primaryLanguage = (langs: string[]) =>
  langs.find(l => !/^(html|css)$/i.test(l)) ??
  (langs.length ? 'HTML & CSS' : '')
const isWebUrl = (u?: string) => !!u && /^https?:\/\//.test(u)
// A picture is a web address, or a file in public/ written as /path (like the sample pictures).
const isPicture = (u?: string) => isWebUrl(u) || (!!u && /^\/[^/]/.test(u))

const badgeOf = (p?: Program) =>
  p
    ? { slug: p.slug, name: p.name, icon: p.icon, logo: p.logo, color: p.color }
    : undefined

// The same fields the sidebar reads, so src/lib/sections.ts files every guide in the same place for both.
type Doc = Entry
const sectionPage = (d: Doc) => ({
  slug: d.id,
  title: d.data.title,
  description: d.data.description,
  topic: d.data.topics[0] ?? 'More',
  languages: d.data.languages,
  level: d.data.difficulty,
  type: d.data.type,
  category: d.data.category,
  order: d.data.order
})

let cards: Promise<GuideCard[]> | undefined

/** Every guide as a card. Worked out once per build. */
export const getGuides = (): Promise<GuideCard[]> =>
  process.env.NODE_ENV === 'development'
    ? readGuides()
    : (cards ??= readGuides())

async function readGuides(): Promise<GuideCard[]> {
  const docs = await getCollection()
  const programs = new Map(
    docs
      .filter(d => d.id.startsWith('ysws/'))
      .map(d => [d.id.replace('ysws/', ''), toProgram(d)])
  )
  const guides = docs.filter(listed)

  // Rules every guide must follow. Breaking one fails the build with a list of what to fix.
  const problems: string[] = []
  for (const d of guides) {
    const where = d.filePath ?? `src/content/docs/${d.id}`
    const g = d.data
    if (g.ysws && !programs.has(g.ysws))
      problems.push(
        `${where}: ysws "${g.ysws}" is not a program. Use one of: ${[...programs.keys()].join(', ')}`
      )
    for (const n of g.build_next ?? [])
      if (!guides.some(o => o.id === `guides/${n}`))
        problems.push(
          `${where}: build_next "${n}" is not a guide. Use a file name from src/content/docs/guides, without .md`
        )
    if (g.type === 'link') {
      if (!g.url) problems.push(`${where}: a guide with type: link needs a url`)
      else if (!isWebUrl(g.url))
        problems.push(`${where}: url must start with https:// or http://`)
      continue
    }
    if (!g.difficulty)
      problems.push(
        `${where}: add difficulty (beginner, intermediate or advanced)`
      )
    if (!g.time) problems.push(`${where}: add time, like "2 hours"`)
    if (!g.topics.length)
      problems.push(`${where}: add at least one topic, like topics: [Hardware]`)
  }
  if (problems.length)
    throw new Error(`Some guides need fixing:\n  ${problems.join('\n  ')}`)

  // "hardware" and "Hardware" are one topic: keep the first spelling seen.
  // Topics and languages keep separate spellings, so one list can't rename the other.
  const tidier = () => {
    const spelling = new Map<string, string>()
    return (xs: string[]) => [
      ...new Set(
        xs.map(x => {
          const k = x.trim().toLowerCase()
          if (!spelling.has(k)) spelling.set(k, x.trim())
          return spelling.get(k)!
        })
      )
    ]
  }
  const tidyTopic = tidier()
  const tidyLanguage = tidier()

  const where = sectionIndex(guides.map(sectionPage))
  return guides
    .map(d => ({
      slug: d.id,
      title: d.data.title,
      description: d.data.description ?? '',
      type: d.data.type ?? 'guide',
      author: authorsOf(d.data)
        .map(a => a.name)
        .join(' and '),
      ysws: d.data.ysws,
      yswsName: d.data.ysws
        ? (programs.get(d.data.ysws)?.name ?? d.data.ysws)
        : undefined,
      program: badgeOf(programs.get(d.data.ysws ?? '')),
      topics: tidyTopic(d.data.topics),
      sectionTopic: where.get(d.id)?.topic ?? tidyTopic(d.data.topics)[0] ?? '',
      section: where.get(d.id)?.section,
      order: d.data.order,
      languages: tidyLanguage(d.data.languages.map(languageName)),
      language: primaryLanguage(
        tidyLanguage(d.data.languages.map(languageName))
      ),
      tags: [...new Set(d.data.tags.map(t => t.trim()).filter(Boolean))],
      difficulty: d.data.difficulty,
      time: d.data.time,
      minutes: toMinutes(d.data.time),
      lastChecked: d.data.last_checked?.toISOString().slice(0, 10),
      unverified: !d.data.last_checked,
      outdated: d.data.last_checked
        ? Date.now() - d.data.last_checked.getTime() > YEAR
        : false,
      // A ./relative thumbnail only works after the upload script swaps in its CDN link.
      thumbnail: isPicture(d.data.thumbnail) ? d.data.thumbnail : undefined,
      cover: coverOf(
        d.id,
        isPicture(d.data.thumbnail) ? d.data.thumbnail : undefined
      ),
      href:
        d.data.type === 'link' && isWebUrl(d.data.url) ? d.data.url : undefined
    }))
    .sort((a, b) => a.title.localeCompare(b.title))
}

const levelRank = { beginner: 0, intermediate: 1, advanced: 2 } as const

export type SectionList = {
  kind: 'category'
  items: { label: string; count: number }[]
}

/** Each split topic's sections in sidebar order, with how many guides each has, for the home page's section filter. */
export async function getSections(): Promise<Record<string, SectionList>> {
  const docs = (await getCollection()).filter(listed)
  const { topics, github } = topicSections(docs.map(sectionPage))
  const out: Record<string, SectionList> = {}
  for (const t of topics) {
    const items = t.sections.map(s => ({
      label: s.label,
      count: s.pages.length
    }))
    // Git and GitHub guides have their own sidebar group; on the home page they are a section of their topic.
    const gh = github.filter(g => g.topic === t.topic).length
    if (gh) items.push({ label: GITHUB_SECTION, count: gh })
    if (items.length > 1 && t.kind !== 'flat')
      out[t.topic] = { kind: t.kind, items }
  }
  return out
}

// Up to three guides to try after this one. The guide's own `next` list comes first; the rest are
// picked from guides that share its topic or program, the same level or one step harder first.
export async function whatNext(
  slug: string,
  chosen: string[] = []
): Promise<GuideCard[]> {
  const all = await getGuides()
  const here = all.find(g => g.slug === slug)
  if (!here) return []
  const picked = chosen
    .map(n => all.find(g => g.slug === `guides/${n}`))
    .filter((g): g is GuideCard => !!g)
  const rank = (g: GuideCard) =>
    levelRank[(g.difficulty ?? 'beginner') as keyof typeof levelRank]
  const step = (g: GuideCard) => {
    const d = rank(g) - rank(here)
    return d === 0 || d === 1 ? 0 : d > 1 ? 1 : 2 // same level or one harder first, easier ones last
  }
  const score = (g: GuideCard) =>
    (g.topics.some(t => here.topics.includes(t)) ? 0 : 2) +
    (here.ysws && g.ysws === here.ysws ? 0 : 1) +
    step(g)
  const rest = all
    .filter(g => g.slug !== slug && !g.href && !picked.includes(g))
    .sort((a, b) => score(a) - score(b) || a.minutes - b.minutes)
  // Related guides come first; if there are fewer than three, others at a fitting level fill the gaps.
  return [...picked, ...rest].slice(0, 3)
}
