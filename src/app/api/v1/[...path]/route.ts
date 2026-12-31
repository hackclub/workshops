// The JSON API, version 1 (docs: /docs/api/). Every answer is a file made when the site is built, so there is nothing to
// run and nothing to overload. The records themselves are made in src/lib/api.ts.
import {
  API_VERSION,
  apiJson,
  apiTemplateUrl,
  apiUrl,
  getApiCatalog,
  getApiGuide,
  getApiGuidesByProgram,
  getApiGuidesByTopic,
  getApiProgram,
  getApiProgramsByStatus,
  getApiSearchIndex,
  getApiStats,
  getApiTopic,
  PROGRAM_STATUSES
} from '../../../../lib/api'
import { openApiDocument } from '../../../../lib/openapi'
import { SITE } from '../../../../lib/site'

const list = async (name: 'guides' | 'programs' | 'topics') => {
  const { apiVersion, generatedAt, [name]: items } = await getApiCatalog(SITE)
  return { apiVersion, generatedAt, count: items.length, [name]: items }
}

/** Files with one name each: /api/v1/<name>.json */
const single: Record<string, () => object | Promise<object>> = {
  index: () => {
    const url = (path: string) => apiUrl(SITE, `api/${path}.json`)
    const each = (path: string) => apiTemplateUrl(SITE, `api/v1/${path}.json`)
    return {
      apiVersion: API_VERSION,
      description: 'Static, read-only catalog API for Hack Club Workshops.',
      openapi: url('v1/openapi'),
      endpoints: {
        catalog: url('v1/catalog'),
        guides: url('v1/guides'),
        guide: each('guides/{slug}'),
        programs: url('v1/programs'),
        program: each('programs/{slug}'),
        topics: url('v1/topics'),
        topic: each('topics/{slug}'),
        programsByStatus: each('programs/status/{status}'),
        guidesByProgram: each('guides/by-program/{slug}'),
        guidesByTopic: each('guides/by-topic/{slug}'),
        searchIndex: url('v1/search-index'),
        stats: url('v1/stats')
      },
      legacy: {
        guides: url('guides'),
        programs: url('programs'),
        topics: url('topics')
      }
    }
  },
  openapi: () => openApiDocument(SITE),
  catalog: () => getApiCatalog(SITE),
  guides: () => list('guides'),
  programs: () => list('programs'),
  topics: () => list('topics'),
  'search-index': () => getApiSearchIndex(SITE),
  stats: () => getApiStats(SITE)
}

/** Files with one per guide, program, topic or status: /api/v1/<folder>/<slug>.json */
const folders: Record<string, (slug: string) => Promise<object | undefined>> = {
  guides: slug => getApiGuide(slug, SITE),
  programs: slug => getApiProgram(slug, SITE),
  topics: slug => getApiTopic(slug, SITE),
  'guides/by-program': slug => getApiGuidesByProgram(slug, SITE),
  'guides/by-topic': slug => getApiGuidesByTopic(slug, SITE),
  'programs/status': status => getApiProgramsByStatus(status, SITE)
}

export const dynamic = 'force-static'
export const dynamicParams = false // any other address is the 404 page

export async function generateStaticParams() {
  const { guides, programs, topics } = await getApiCatalog(SITE)
  const slugs = {
    guides: guides.map(g => g.slug.replace(/^guides\//, '')),
    programs: programs.map(p => p.slug),
    topics: topics.map(t => t.slug)
  }
  const files = [
    ...Object.keys(single),
    ...(['guides', 'programs', 'topics'] as const).flatMap(k =>
      slugs[k].map(s => `${k}/${s}`)
    ),
    ...slugs.programs.map(s => `guides/by-program/${s}`),
    ...slugs.topics.map(s => `guides/by-topic/${s}`),
    ...PROGRAM_STATUSES.map(s => `programs/status/${s}`)
  ]
  return files.map(f => ({ path: `${f}.json`.split('/') }))
}

export async function GET(
  _: Request,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const parts = (await params).path
    .join('/')
    .replace(/\.json$/, '')
    .split('/')
  const slug = parts.pop()!
  const data = parts.length
    ? await folders[parts.join('/')](slug)
    : await single[slug]()
  return data ? apiJson(data) : apiJson({ error: 'Not found' }, { status: 404 })
}
