// The sidebar's lists, built from each page's front matter: a new guide shows up under its topic, and a new program
// under its status, without editing this file. src/components/Sidebar.tsx draws them.
import { getCollection } from './content'
import { docsNav } from './docs-nav'
import { getGuides } from './guides'
import { redirectedGuides } from './redirects.mjs'
import { topicSections } from './sections'
import { topicLabel } from './topics'

export type NavLink = {
  label: string
  href: string
  title?: string
  className?: string
  /** A program's own icon, on its colour, next to the program and to every guide made for it. */
  icon?: string
  plate?: string
  program?: string
  status?: string
}
export type NavGroup = {
  label: string
  open?: boolean
  items: NavItem[]
  /** The same guides as tiles on the home page, behind the small grid icon. */
  tiles?: { href: string; title: string }
  /** Shows the first few links and the current one, then this link to the rest. */
  rest?: { href: string; label: string }
}
export type NavItem = NavLink | NavGroup

// A section with more guides than SHOW_MORE_AT shows its first few and a red link to the rest on the home page.
const SHOW_MORE_AT = 9
const SHOW_FIRST = 8
/** A flat topic's list shows this many guides, then "Show all". */
export const SHORT = 5

const home = (topic: string, section?: string) =>
  `/?topic=${encodeURIComponent(topic)}${section ? `&section=${encodeURIComponent(section)}` : ''}#guides`

export async function librarySidebar(): Promise<NavItem[]> {
  const pages = await getCollection()
  const programs = pages.filter(p => p.id.startsWith('ysws/'))
  const programOf = new Map(programs.map(p => [p.id.slice(5), p]))

  const badge = (slug?: string): Partial<NavLink> => {
    const p = slug ? programOf.get(slug)?.data.program : undefined
    if (!p?.icon || !/^(https:\/\/|\/[^/])/.test(p.icon)) return {}
    return {
      icon: p.icon,
      plate: /^#[0-9a-f]{3,8}$/i.test(p.color ?? '') ? p.color : 'transparent'
    }
  }

  // A guide whose address redirects elsewhere is left out, so its link never opens a different guide.
  const guides = pages
    .filter(p => p.id.startsWith('guides/') && !redirectedGuides.has(p.id))
    .map(({ id, data: d }) => ({
      slug: id,
      title: d.title,
      description: d.description,
      topic: d.topics[0] ?? 'More',
      languages: d.languages,
      level: d.difficulty as string | undefined,
      type: d.type as string | undefined,
      category: d.category,
      order: d.order,
      ysws: d.ysws
    }))
  type Page = (typeof guides)[number]
  const guide = (g: Page): NavLink => {
    const program = g.ysws ? programOf.get(g.ysws) : undefined
    return {
      label: g.title,
      href: `/${g.slug}/`,
      ...(program && {
        ...badge(g.ysws),
        program: g.ysws,
        title: `A ${program.data.title} guide`
      })
    }
  }

  // How many guides each topic has: the same count the home page's topic tabs show.
  const cards = await getGuides()
  const count = (topic: string) =>
    cards.filter(g => g.topics.includes(topic)).length
  const tiles = (name: string, href: string) => ({
    href,
    title: `See all ${name} guides as tiles`
  })

  // Topics and their subcategories come from src/lib/sections.ts, which the home page's filters and each guide's
  // breadcrumb use too, so a guide sits in the same place everywhere.
  const { topics, github } = topicSections(guides)
  const topicGroups = topics.map((t): NavGroup => {
    const name = topicLabel(t.topic)
    const base = { label: name, tiles: tiles(name, home(t.topic)) }
    if (t.kind === 'flat')
      return {
        ...base,
        items: t.pages.map(guide),
        ...(t.pages.length > SHORT + 1 && {
          rest: {
            href: home(t.topic),
            label: `Show all ${count(t.topic)} ${name} guides`
          }
        })
      }
    return {
      ...base,
      items: t.sections.map((s): NavGroup => {
        const items: NavItem[] = s.pages.map(guide)
        const rest = items.length - SHOW_FIRST
        // Lowercase the first word only when it is a normal word, so "USB hub" and "CSS" keep their capitals.
        const label =
          s.kind === 'rest'
            ? `More guides in ${t.topic} (${rest}) →`
            : `More ${s.label.replace(/^[A-Z](?![A-Z])/, c => c.toLowerCase())} guides (${rest}) →`
        return {
          label: s.label,
          tiles: tiles(s.label, home(t.topic, s.label)),
          items:
            items.length > SHOW_MORE_AT
              ? [
                  ...items.slice(0, SHOW_FIRST),
                  {
                    label,
                    href: home(t.topic, s.label),
                    className: 'show-more'
                  }
                ]
              : items
        }
      })
    }
  })

  // Running and upcoming programs open; ended ones (most of them) sit in a folded group below.
  const statusText = {
    running: 'Running now',
    upcoming: 'Coming soon',
    ended: 'Ended'
  } as const
  const sorted = programs
    .map(p => ({ status: p.data.program?.status ?? ('ended' as const), p }))
    .sort(
      (a, b) =>
        Number(b.status === 'running') - Number(a.status === 'running') ||
        a.p.data.title.localeCompare(b.p.data.title)
    )
  const program = ({ status, p }: (typeof sorted)[number]): NavLink => ({
    label: p.data.title,
    href: `/${p.id}/`,
    ...badge(p.id.slice(5)),
    status,
    title: statusText[status]
  })
  const current = sorted.filter(x => x.status !== 'ended').map(program)
  const ended = sorted.filter(x => x.status === 'ended').map(program)

  return [
    { label: 'Topics', open: true, items: topicGroups },
    { label: 'GitHub', items: github.map(guide) },
    {
      label: 'YSWS programs',
      items: [
        ...(current.length
          ? [{ label: 'Running and coming soon', open: true, items: current }]
          : []),
        ...(ended.length ? [{ label: 'Ended', items: ended }] : [])
      ]
    },
    // A button to the docs for guides, which have their own sidebar.
    { label: 'Docs for guides', href: '/docs/', className: 'docs-button' }
  ]
}

export const docsSidebar = (): NavItem[] =>
  docsNav.map(g => ({ label: g.label, items: g.items }))
