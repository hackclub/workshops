// What the home page can filter by, how a filter looks in the address (?topic=Hardware&level=beginner), and which
// guides it leaves. Nothing here draws anything.
import { topicLabel } from '../../lib/topics'
import {
  wordsOf,
  type Card,
  type CardProgram,
  type Library
} from '../../lib/library'
import type { Option } from './Dropdown'

export type Filters = {
  q: string
  topic: string
  section: string
  language: string
  level: string
  length: string
  ysws: string
  sort: string
}
export const NONE: Filters = {
  q: '',
  topic: '',
  section: '',
  language: '',
  level: '',
  length: '',
  ysws: '',
  sort: 'az'
}

const levels = ['beginner', 'intermediate', 'advanced']
export const levelName = (l?: string) =>
  l ? l[0].toUpperCase() + l.slice(1) : ''
// Time filters, by the guide's lower estimate in minutes.
const lengths: Record<string, { label: string; fits: (m: number) => boolean }> =
  {
    tiny: { label: 'Under 30 minutes', fits: m => m < 30 },
    short: { label: '30 minutes to an hour', fits: m => m >= 30 && m < 60 },
    medium: { label: '1 to 3 hours', fits: m => m >= 60 && m <= 180 },
    long: { label: 'Longer', fits: m => m > 180 && m < 9999 }
  }
export const levelOptions: Option[] = [
  { value: '', label: 'Any level' },
  ...levels.map(l => ({ value: l, label: levelName(l) }))
]
export const lengthOptions: Option[] = [
  { value: '', label: 'Any length' },
  ...Object.entries(lengths).map(([value, { label }]) => ({ value, label }))
]
export const sortOptions: Option[] = [
  { value: 'az', label: 'A to Z' },
  { value: 'easy', label: 'Easiest first' },
  { value: 'short', label: 'Shortest first' },
  { value: 'new', label: 'Recently checked' }
]

export const isFiltering = (f: Filters, fixedYsws = '') =>
  !!(
    f.q.trim() ||
    f.topic ||
    f.section ||
    f.language ||
    f.level ||
    f.length ||
    (f.ysws && !fixedYsws) ||
    f.sort !== 'az'
  )

/** Running programs first, then coming soon, then ended. A program with no guides is left out: picking it would show nothing. */
export function programOptions(programs: CardProgram[]): Option[] {
  const groups = {
    running: 'Running now',
    upcoming: 'Coming soon',
    ended: 'Ended'
  } as const
  return [
    { value: '', label: 'All programs' },
    ...(['running', 'upcoming', 'ended'] as const).flatMap(s =>
      programs
        .filter(p => p.status === s && p.guides)
        .map(p => ({
          value: p.slug,
          label: `${p.name} (${p.guides})`,
          group: groups[s]
        }))
    )
  ]
}

/** The languages of the topic you're in (or of every guide), with how many guides use each. A language with one guide is left out. */
export function languageOptions(guides: Card[], topic: string): Option[] {
  const counts = new Map<string, number>()
  // Each guide counts under its main language, the same one the sidebar files it under.
  for (const g of guides)
    if ((!topic || g.topics.includes(topic)) && g.language)
      counts.set(g.language, (counts.get(g.language) ?? 0) + 1)
  const langs = [...counts]
    .filter(([, n]) => n >= 2)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  return [
    { value: '', label: 'Any language' },
    ...langs.map(([l, n]) => ({ value: l, label: `${l} (${n})` }))
  ]
}

export function sectionOptions(
  sections: Library['sections'],
  topic: string
): Option[] {
  const list = topic ? sections[topic] : undefined
  return list
    ? [
        { value: '', label: `All ${topicLabel(topic)}` },
        ...list.items.map(i => ({
          value: i.label,
          label: `${i.label} (${i.count})`
        }))
      ]
    : []
}

type Known = {
  topics: string[]
  guides?: Card[]
  programs: CardProgram[]
  sections: Library['sections']
}

/** The filters an address asks for. Only known values count, so a mistyped link never leaves a list with nothing chosen. */
export function fromUrl(
  search: string,
  { topics, programs, sections }: Known,
  fixedYsws = ''
): Filters {
  const p = new URLSearchParams(search)
  const get = (k: string) => p.get(k) ?? ''
  const topic =
    topics.find(t => t.toLowerCase() === get('topic').toLowerCase()) ?? ''
  // "category" is the old name for a section, and older links named a language as the section (section=Python).
  const asked = p.get('section') ?? get('category')
  const known = !!(topic && sections[topic]?.items.some(i => i.label === asked))
  return {
    q: get('q'),
    topic,
    section: known ? asked : '',
    language: get('lang') || (asked && !known ? asked : ''),
    level: levels.includes(get('level').toLowerCase())
      ? get('level').toLowerCase()
      : '',
    length: Object.hasOwn(lengths, get('time')) ? get('time') : '',
    ysws:
      fixedYsws ||
      (programs.some(x => x.slug === get('ysws') && x.guides)
        ? get('ysws')
        : ''),
    sort: sortOptions.some(o => o.value === get('sort')) ? get('sort') : 'az'
  }
}

export function toUrl(f: Filters, fixedYsws = '') {
  const p = new URLSearchParams()
  if (f.q) p.set('q', f.q)
  if (f.topic) p.set('topic', f.topic)
  if (f.language) p.set('lang', f.language)
  if (f.section && f.topic) p.set('section', f.section)
  if (f.level) p.set('level', f.level)
  if (f.length) p.set('time', f.length)
  if (f.ysws && !fixedYsws) p.set('ysws', f.ysws)
  if (f.sort !== 'az') p.set('sort', f.sort)
  return p.toString()
}

/** A section or language that isn't in the topic is dropped, so the list never shows nothing behind a stale choice. */
export function settle(f: Filters, { guides, sections }: Known): Filters {
  const section =
    f.section && sections[f.topic]?.items.some(i => i.label === f.section)
      ? f.section
      : ''
  const language =
    f.language &&
    guides &&
    !languageOptions(guides, f.topic).some(o => o.value === f.language)
      ? ''
      : f.language
  return section === f.section && language === f.language
    ? f
    : { ...f, section, language }
}

// Guides with no level go last when sorting easiest first.
const rank = (g: Card) =>
  g.difficulty ? levels.indexOf(g.difficulty) : levels.length
const place = (g: Card) => g.order ?? 1e9

// Each guide's words, split once.
const read = new WeakMap<Card, string[]>()

export function choose(
  guides: Card[],
  programs: CardProgram[],
  f: Filters
): Card[] {
  const query = wordsOf(f.q)
  const nameOf = new Map(programs.map(p => [p.slug, p.name]))
  const words = (g: Card) => {
    let w = read.get(g)
    if (!w)
      read.set(
        g,
        (w = wordsOf(
          [
            g.title,
            g.description,
            ...g.topics,
            ...g.languages,
            ...g.tags,
            nameOf.get(g.ysws ?? '') ?? ''
          ].join(' ')
        ))
      )
    return w
  }
  // Every typed word has to start a word somewhere in the guide's title, description, topics, languages, tags or program.
  const matches = (g: Card) => {
    const has = words(g)
    return query.every(w => has.some(x => x.startsWith(w)))
  }
  const list = guides.filter(
    g =>
      (!f.topic || g.topics.includes(f.topic)) &&
      (!f.section || (g.sectionTopic === f.topic && g.section === f.section)) &&
      (!f.language || g.language === f.language) &&
      (!f.level || g.difficulty === f.level) &&
      (!f.length || lengths[f.length].fits(g.minutes)) &&
      (!f.ysws || g.ysws === f.ysws) &&
      (!query.length || matches(g))
  )
  const order: Record<string, (a: Card, b: Card) => number> = {
    // Inside one section, the same order as the sidebar (byPlace in src/lib/sections.ts): a series by its order
    // (1, 2, 3), then guides you read here before links, then easiest first, then A to Z.
    az: (a, b) =>
      (f.section
        ? place(a) - place(b) ||
          Number(!!a.href) - Number(!!b.href) ||
          rank(a) - rank(b)
        : 0) || a.title.localeCompare(b.title),
    new: (a, b) => (b.lastChecked ?? '').localeCompare(a.lastChecked ?? ''),
    short: (a, b) => a.minutes - b.minutes,
    easy: (a, b) => rank(a) - rank(b)
  }
  return list.sort(order[f.sort])
}
