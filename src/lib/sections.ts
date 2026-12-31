// Where each guide sits: its topic, then the section inside that topic, a subcategory like "Raspberry Pi" or
// "Servers and self-hosting". The sidebar (src/lib/sidebar.ts), the home page's filters
// (src/components/library/GuideLibrary.tsx) and the breadcrumb on each guide all use this one file, so a guide is
// in the same place everywhere.
//
// A guide's `category` in its front matter puts it in that subcategory. A guide without one is placed by the
// rules in src/lib/categories.ts, from words in its title and description. A small topic with only one
// subcategory stays one flat list. Inside a subcategory, guides with an `order` come first, in that order (a
// series reads 1, 2, 3), then the rest, easiest first.
import { setFor } from './categories'
import { sortTopics } from './topics'

export const SPLIT_AT = 8 // a topic with more guides than this gets sections
export const MIN_CATEGORY = 3 // a subcategory the rules found with fewer guides than this folds into the rest

// Git and GitHub guides are their own group in the sidebar and their own section on the home page,
// so they are left out of their topic's other sections.
export const GITHUB_SECTION = 'Git and GitHub'
export const GITHUB_GUIDES = new Set([
  'guides/guide-to-web-dev-04-git-and-github',
  'guides/stardance-good-git-commits',
  'guides/markdown-files',
  'guides/embassy-git-and-github'
])

export type SectionPage = {
  slug: string
  title: string
  description?: string
  /** The guide's main (first) topic. */
  topic: string
  /** Its languages as written in the front matter. */
  languages: string[]
  level?: string
  type?: string
  /** The subcategory named in the front matter, if any. */
  category?: string
  /** Its place in a series inside its subcategory, if any. */
  order?: number
}

export type Section<P> = {
  label: string
  kind: 'category' | 'rest'
  pages: P[]
}
export type TopicSections<P> = {
  topic: string
  pages: P[]
  kind: 'flat' | 'category'
  sections: Section<P>[]
}

// "js" and "javascript" are one language, so are "ts" and "typescript".
export const languageName = (l: string) => {
  const t = l.trim()
  if (/^(js|javascript)$/i.test(t)) return 'JavaScript'
  if (/^(ts|typescript)$/i.test(t)) return 'TypeScript'
  return t
}
// The main language is the first one that is not HTML or CSS, since most web guides list HTML first.
export const mainLanguage = (languages: string[]) => {
  const langs = languages.map(languageName)
  return (
    langs.find(l => !/^(html|css)$/i.test(l)) ??
    (langs.length ? 'HTML & CSS' : 'Other')
  )
}

const levels = ['beginner', 'intermediate', 'advanced']
const levelRank = (g: SectionPage) =>
  levels.includes(g.level ?? '') ? levels.indexOf(g.level ?? '') : levels.length
const byName = (a: SectionPage, b: SectionPage) =>
  a.title.localeCompare(b.title)
// A series first, in its order; then guides you read here before links to other sites; then easiest first.
const ordered = (n?: number) =>
  typeof n === 'number' && Number.isFinite(n) ? n : Infinity
export const byPlace = (a: SectionPage, b: SectionPage) =>
  ordered(a.order) - ordered(b.order) ||
  (a.type === 'link' ? 1 : 0) - (b.type === 'link' ? 1 : 0) ||
  levelRank(a) - levelRank(b) ||
  byName(a, b)

/** The subcategory a guide sits in inside its topic: its own `category`, or the first rule that matches. */
export function sectionOf(g: SectionPage, topic = g.topic): string | undefined {
  if (g.category?.trim()) return g.category.trim()
  const { rules } = setFor(topic)
  // The title decides first; the description only when no rule matches the title
  // ("Build a USB Hub" is a PCB, even if its description mentions a keyboard).
  return (
    rules.find(([, re]) => re.test(g.title)) ??
    rules.find(([, re]) => re.test(g.description ?? ''))
  )?.[0]
}

// Guides sorted into subcategories. null means splitting doesn't help (fewer than two), so the list stays flat.
function byCategory<P extends SectionPage>(
  list: P[],
  topic: string
): Section<P>[] | null {
  const {
    order,
    rest: restLabel = 'More',
    restFirst = false,
    minCategory = MIN_CATEGORY
  } = setFor(topic)
  const buckets = new Map<string, P[]>()
  const chosen = new Set<string>() // subcategories a guide named itself, which always show
  for (const g of list) {
    const label = sectionOf(g, topic)
    // A guide that names the rest group ("Projects", "Other") simply joins it.
    if (!label || label === restLabel) continue
    if (g.category?.trim()) chosen.add(label)
    buckets.set(label, [...(buckets.get(label) ?? []), g])
  }
  // A subcategory the rules found with only one or two guides is an extra click for nothing: those guides join the rest.
  const keep = (label: string) =>
    chosen.has(label) || (buckets.get(label)?.length ?? 0) >= minCategory
  const named = [...buckets.keys()].filter(keep)
  const rest = list
    .filter(g => !named.includes(sectionOf(g, topic) ?? ''))
    .sort(byPlace)
  // The set's order first (the rest group sits where the order puts it, or first or last), then any other
  // subcategory a guide named, A to Z.
  const listed = order.includes(restLabel)
    ? order
    : restFirst
      ? [restLabel, ...order]
      : [...order, restLabel]
  const labels = [...listed, ...named.filter(l => !listed.includes(l)).sort()]
  const sections = labels.flatMap((label): Section<P>[] =>
    label === restLabel
      ? rest.length
        ? [{ label, kind: 'rest', pages: rest }]
        : []
      : named.includes(label)
        ? [
            {
              label,
              kind: 'category',
              pages: (buckets.get(label) ?? []).sort(byPlace)
            }
          ]
        : []
  )
  return sections.length < 2 ? null : sections
}

/** Every topic, in the same order as the home page's tabs, with its sections. Git and GitHub guides come back on their own. */
export function topicSections<P extends SectionPage>(
  guides: P[]
): { topics: TopicSections<P>[]; github: P[] } {
  const github = guides
    .filter(g => GITHUB_GUIDES.has(g.slug))
    .sort((a, b) => levelRank(a) - levelRank(b) || byName(a, b))
  const topics = sortTopics([...new Set(guides.map(g => g.topic))]).map(
    (topic): TopicSections<P> => {
      const pages = guides
        .filter(g => g.topic === topic && !GITHUB_GUIDES.has(g.slug))
        .sort(byPlace)
      if (pages.length <= SPLIT_AT && !pages.some(g => g.category?.trim()))
        return { topic, pages, kind: 'flat', sections: [] }
      const c = byCategory(pages, topic)
      return c
        ? { topic, pages, kind: 'category', sections: c }
        : { topic, pages, kind: 'flat', sections: [] }
    }
  )
  return { topics, github }
}

/** Each guide's topic and section, by slug. A guide in a flat topic has no section. */
export function sectionIndex<P extends SectionPage>(guides: P[]) {
  const { topics, github } = topicSections(guides)
  const index = new Map<string, { topic: string; section?: string }>()
  for (const t of topics) {
    for (const g of t.pages) index.set(g.slug, { topic: t.topic })
    for (const s of t.sections)
      for (const g of s.pages)
        index.set(g.slug, { topic: t.topic, section: s.label })
  }
  for (const g of github)
    index.set(g.slug, { topic: g.topic, section: GITHUB_SECTION })
  return index
}
