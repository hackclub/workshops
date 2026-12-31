import { getCollection, type Entry } from './content'
import { redirectedGuides } from './redirects.mjs'
import { authorsOf, coverOf, toMinutes, toProgram } from './guides'
import { blurbFor, sortTopics } from './topics'
import { translationsOf } from './pages'

export const API_VERSION = '1.1.0'

type SiteUrl = URL | undefined
type Doc = Entry

export type ApiProgram = {
  slug: string
  name: string
  description: string
  status: 'running' | 'ended' | 'upcoming'
  url: string
  site: string | null
  icon: string | null
  logo: string | null
  art: string | null
  color: string
  submit: string | null
  help: { channel: string; url: string } | null
  guideCount: number
  guideSlugs: string[]
}

export type ApiTopic = {
  slug: string
  name: string
  description: string
  url: string
  guideCount: number
  guideSlugs: string[]
}

/** What someone needs to run a guide as a workshop. */
export type ApiMaterials = {
  slides: string | null
  slidesSource: string | null
  slidesPdf: string | null
  notes: string | null
  poster: string | null
  video: string | null
}

export type ApiGuide = ApiMaterials & {
  slug: string
  title: string
  description: string
  type: string
  url: string
  external: string | null
  authors: { name: string; github?: string }[]
  credits: { name: string; for: string; url?: string }[]
  topics: string[]
  languages: string[]
  tags: string[]
  difficulty: 'beginner' | 'intermediate' | 'advanced' | null
  time: string | null
  minutes: number | null
  ysws: string | null
  program: Pick<
    ApiProgram,
    | 'slug'
    | 'name'
    | 'status'
    | 'url'
    | 'site'
    | 'icon'
    | 'logo'
    | 'art'
    | 'color'
  > | null
  source: string | null
  license: string | null
  lastChecked: string | null
  unverified: boolean
  outdated: boolean
  thumbnail: string | null
  cover: string
  parts: ({ part: number } & ApiMaterials)[]
  translations: { locale: string; url: string }[]
  buildNext: string[]
  finish: boolean
}

export type ApiStats = {
  guideCount: number
  programCount: number
  topicCount: number
  linkCount: number
  unverifiedGuideCount: number
  outdatedGuideCount: number
  byType: Record<string, number>
  byDifficulty: Record<string, number>
  byProgramStatus: Record<string, number>
}

export type ApiCatalog = {
  apiVersion: string
  generatedAt: string
  stats: ApiStats
  guides: ApiGuide[]
  programs: ApiProgram[]
  topics: ApiTopic[]
}

const YEAR = 365 * 24 * 60 * 60 * 1000
const isHttpUrl = (value?: string) => !!value && /^https?:\/\//i.test(value)

export function apiUrl(site: SiteUrl, path: string) {
  const cleanPath = path.replace(/^\/+/, '')
  return site ? new URL(cleanPath, site).href : `/${cleanPath}`
}

// Used only for endpoint templates whose literal {slug} must not be URL-escaped.
export function apiTemplateUrl(site: SiteUrl, path: string) {
  const cleanPath = path.replace(/^\/+/, '')
  return site
    ? `${site.href.replace(/\/?$/, '/')}${cleanPath}`
    : `/${cleanPath}`
}

function publicAsset(site: SiteUrl, value?: string) {
  if (!value) return null
  if (isHttpUrl(value)) return value
  if (value.startsWith('/')) return site ? new URL(value, site).href : value
  return null
}

export function topicSlug(name: string) {
  return name
    .normalize('NFKD')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export function apiJson(data: unknown, init: ResponseInit = {}) {
  const headers = new Headers(init.headers)
  headers.set('Content-Type', 'application/json; charset=utf-8')
  // These endpoints are public, read-only catalog data; no credentialed requests are used.
  headers.set('Access-Control-Allow-Origin', '*')
  headers.set('Access-Control-Allow-Methods', 'GET, HEAD')
  headers.set(
    'Cache-Control',
    'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400'
  )
  return new Response(JSON.stringify(data, null, 2), { ...init, headers })
}

function materials(
  data: Partial<
    Pick<
      Doc['data'],
      'slides' | 'slides_source' | 'slides_pdf' | 'notes' | 'poster' | 'video'
    >
  >,
  site: SiteUrl
): ApiMaterials {
  return {
    slides: data.slides ?? null,
    slidesSource: data.slides_source ?? null,
    slidesPdf: publicAsset(site, data.slides_pdf),
    notes: publicAsset(site, data.notes),
    poster: publicAsset(site, data.poster),
    video: data.video ?? null
  }
}

function guideApiRecord(
  entry: Doc,
  site: SiteUrl,
  programs: Map<string, ApiProgram>,
  checkedAt: number
): ApiGuide {
  const data = entry.data
  const slug = entry.id
  const ysws = data.ysws ?? null
  const program = ysws ? programs.get(ysws) : undefined
  const checked = data.last_checked
  const thumbnail = publicAsset(site, data.thumbnail)
  const cover =
    publicAsset(site, coverOf(slug, thumbnail ?? undefined)) ?? coverOf(slug)
  const minutes = toMinutes(data.time)

  return {
    slug,
    title: data.title,
    description: data.description ?? '',
    type: data.type ?? 'guide',
    url: apiUrl(site, `${slug}/`),
    external: data.type === 'link' ? (data.url ?? null) : null,
    authors: authorsOf(data).map(({ name, github }) => ({
      name,
      ...(github ? { github } : {})
    })),
    credits: (data.credits ?? []).map(({ name, for: purpose, url }) => ({
      name,
      for: purpose,
      ...(url ? { url } : {})
    })),
    topics: data.topics,
    languages: data.languages,
    tags: [...new Set(data.tags.map(tag => tag.trim()).filter(Boolean))],
    difficulty: data.difficulty ?? null,
    time: data.time ?? null,
    minutes: minutes < 9999 ? minutes : null,
    ysws,
    program: program
      ? {
          slug: program.slug,
          name: program.name,
          status: program.status,
          url: program.url,
          site: program.site,
          icon: program.icon,
          logo: program.logo,
          art: program.art,
          color: program.color
        }
      : null,
    source: data.source ?? null,
    license: data.license ?? null,
    lastChecked: checked?.toISOString().slice(0, 10) ?? null,
    unverified: !checked,
    outdated: checked ? checkedAt - checked.getTime() > YEAR : false,
    thumbnail,
    cover,
    ...materials(data, site),
    parts: (data.parts ?? []).map(part => ({
      part: part.part,
      ...materials(part, site)
    })),
    translations: translationsOf(entry).map(({ locale }) => ({
      locale,
      url: apiUrl(site, `${slug}/${locale}/`)
    })),
    buildNext: (data.build_next ?? []).map(name => `guides/${name}`),
    finish: data.finish ?? data.type !== 'link'
  }
}

function programApiRecord(
  program: ReturnType<typeof toProgram>,
  site: SiteUrl,
  guideSlugs: string[]
): ApiProgram {
  return {
    slug: program.slug,
    name: program.name,
    description: program.description,
    status: program.status,
    url: apiUrl(site, `ysws/${program.slug}/`),
    site: program.site ?? null,
    icon: publicAsset(site, program.icon) ?? null,
    logo: publicAsset(site, program.logo) ?? null,
    art: program.art ?? null,
    color: program.color,
    submit: program.submit ?? null,
    help: program.help ?? null,
    guideCount: guideSlugs.length,
    guideSlugs
  }
}

const catalogCache = new Map<string, Promise<ApiCatalog>>()

export function getApiCatalog(site?: SiteUrl): Promise<ApiCatalog> {
  const key = site?.href ?? ''
  const cached = catalogCache.get(key)
  if (cached) return cached
  const value = buildApiCatalog(site)
  catalogCache.set(key, value)
  return value
}

async function buildApiCatalog(site?: SiteUrl): Promise<ApiCatalog> {
  const docs = await getCollection()
  const guideEntries = docs.filter(
    entry => entry.id.startsWith('guides/') && !redirectedGuides.has(entry.id)
  )
  const programEntries = docs.filter(entry => entry.id.startsWith('ysws/'))
  const now = Date.now()

  const guideSlugsByProgram = new Map<string, string[]>()
  for (const entry of guideEntries) {
    if (!entry.data.ysws) continue
    const list = guideSlugsByProgram.get(entry.data.ysws) ?? []
    list.push(entry.id)
    guideSlugsByProgram.set(entry.data.ysws, list)
  }

  const programs = programEntries
    .map(entry => {
      const slug = entry.id.replace(/^ysws\//, '')
      const guideSlugs = (guideSlugsByProgram.get(slug) ?? []).sort()
      return programApiRecord(
        toProgram(entry, guideSlugs.length),
        site,
        guideSlugs
      )
    })
    .sort(
      (a, b) =>
        Number(b.status === 'running') - Number(a.status === 'running') ||
        a.name.localeCompare(b.name)
    )
  const programsBySlug = new Map(
    programs.map(program => [program.slug, program])
  )
  const guides = guideEntries
    .map(entry => guideApiRecord(entry, site, programsBySlug, now))
    .sort((a, b) => a.title.localeCompare(b.title))

  const topicNames = sortTopics([
    ...new Set(guides.flatMap(guide => guide.topics))
  ])
  const topics = topicNames.map(name => {
    const guideSlugs = guides
      .filter(guide => guide.topics.includes(name))
      .map(guide => guide.slug)
      .sort()
    return {
      slug: topicSlug(name),
      name,
      description: blurbFor(name),
      url: site
        ? new URL(`?topic=${encodeURIComponent(name)}`, site).href
        : `/?topic=${encodeURIComponent(name)}`,
      guideCount: guideSlugs.length,
      guideSlugs
    }
  })

  const byType = Object.create(null) as Record<string, number>
  const byDifficulty = Object.create(null) as Record<string, number>
  const byProgramStatus = Object.create(null) as Record<string, number>
  for (const guide of guides) {
    byType[guide.type] = (byType[guide.type] ?? 0) + 1
    if (guide.difficulty)
      byDifficulty[guide.difficulty] = (byDifficulty[guide.difficulty] ?? 0) + 1
  }
  for (const program of programs)
    byProgramStatus[program.status] = (byProgramStatus[program.status] ?? 0) + 1

  return {
    apiVersion: API_VERSION,
    generatedAt: new Date(now).toISOString(),
    stats: {
      guideCount: guides.length,
      programCount: programs.length,
      topicCount: topics.length,
      linkCount: guides.filter(guide => guide.external !== null).length,
      unverifiedGuideCount: guides.filter(guide => guide.unverified).length,
      outdatedGuideCount: guides.filter(guide => guide.outdated).length,
      byType,
      byDifficulty,
      byProgramStatus
    },
    guides,
    programs,
    topics
  }
}

export function getApiStats(site?: SiteUrl) {
  return getApiCatalog(site).then(({ apiVersion, generatedAt, stats }) => ({
    apiVersion,
    generatedAt,
    ...stats
  }))
}

export function getApiSearchIndex(site?: SiteUrl) {
  return getApiCatalog(site).then(({ apiVersion, generatedAt, guides }) => ({
    apiVersion,
    generatedAt,
    count: guides.length,
    guides: guides.map(
      ({
        slug,
        title,
        description,
        url,
        external,
        topics,
        languages,
        tags,
        difficulty,
        time,
        minutes,
        ysws,
        program
      }) => ({
        slug,
        title,
        description,
        url,
        external,
        topics,
        languages,
        tags,
        difficulty,
        time,
        minutes,
        ysws,
        program: program ? { slug: program.slug, name: program.name } : null
      })
    )
  }))
}

export function getApiGuide(slug: string, site?: SiteUrl) {
  return getApiCatalog(site).then(catalog =>
    catalog.guides.find(guide => guide.slug === `guides/${slug}`)
  )
}

export function getApiProgram(slug: string, site?: SiteUrl) {
  return getApiCatalog(site).then(catalog =>
    catalog.programs.find(program => program.slug === slug)
  )
}

export function getApiTopic(slug: string, site?: SiteUrl) {
  return getApiCatalog(site).then(catalog =>
    catalog.topics.find(topic => topic.slug === slug)
  )
}

export const PROGRAM_STATUSES = ['running', 'upcoming', 'ended'] as const

export async function getApiProgramsByStatus(status: string, site?: SiteUrl) {
  const { apiVersion, generatedAt, programs } = await getApiCatalog(site)
  const matching = programs.filter(program => program.status === status)
  return { apiVersion, generatedAt, count: matching.length, programs: matching }
}

export async function getApiGuidesByProgram(slug: string, site?: SiteUrl) {
  const { apiVersion, generatedAt, programs, guides } =
    await getApiCatalog(site)
  const program = programs.find(item => item.slug === slug)
  if (!program) return undefined
  const list = guides.filter(guide => program.guideSlugs.includes(guide.slug))
  return { apiVersion, generatedAt, count: list.length, guides: list }
}

export async function getApiGuidesByTopic(slug: string, site?: SiteUrl) {
  const { apiVersion, generatedAt, topics, guides } = await getApiCatalog(site)
  const topic = topics.find(item => item.slug === slug)
  if (!topic) return undefined
  const list = guides.filter(guide => topic.guideSlugs.includes(guide.slug))
  return { apiVersion, generatedAt, count: list.length, guides: list }
}
