// The first version of the JSON API: /api/guides.json, /api/programs.json and /api/topics.json. Bots, Slack tools and
// program sites read it, so its shape stays as it is. The newer one is in src/app/api/v1.
import { apiJson } from '../../../lib/api'
import { getGuides, getPrograms } from '../../../lib/guides'
import { abs } from '../../../lib/site'
import { sortTopics } from '../../../lib/topics'
import { conductLanguages } from '../../../lib/workshops'

const files: Record<string, () => Promise<object>> = {
  // Every guide.
  'guides.json': async () => {
    const guides = await getGuides()
    return {
      count: guides.length,
      guides: guides.map(g => ({
        slug: g.slug,
        title: g.title,
        description: g.description,
        url: abs(`/${g.slug}/`),
        external: g.href ?? null, // a link guide opens another site; its own page is only a stub
        topics: g.topics,
        languages: g.languages,
        difficulty: g.difficulty ?? null,
        time: g.time ?? null,
        minutes: g.minutes < 9999 ? g.minutes : null, // 9999 only sorts a guide with no usable time last
        ysws: g.ysws ?? null, // the program's slug, and its display name
        program: g.yswsName ?? null,
        tags: g.tags,
        lastChecked: g.lastChecked ?? null,
        unverified: g.unverified,
        outdated: g.outdated,
        thumbnail: g.thumbnail
          ? g.thumbnail.startsWith('/')
            ? abs(g.thumbnail)
            : g.thumbnail
          : null
      }))
    }
  },
  // Every YSWS program with how many guides it has, counted the same way as the home page.
  'programs.json': async () => {
    const programs = await getPrograms()
    return {
      count: programs.length,
      programs: programs.map(p => ({
        slug: p.slug,
        name: p.name,
        description: p.description,
        status: p.status,
        guides: p.guides,
        url: abs(`/ysws/${p.slug}/`),
        site: p.site ?? null
      }))
    }
  },
  // Every topic with how many guides it has, counted the same way as the home page's tabs.
  'topics.json': async () => {
    const guides = await getGuides()
    const topics = sortTopics([...new Set(guides.flatMap(g => g.topics))]).map(
      name => ({
        name,
        guides: guides.filter(g => g.topics.includes(name)).length
      })
    )
    return { count: topics.length, topics }
  },
  // The languages of the code of conduct, as workshops.hackclub.com named them: /conduct/<language>/.
  'conduct-languages.json': async () => ({ languages: conductLanguages() })
}

export const dynamic = 'force-static'
export const dynamicParams = false
export const generateStaticParams = () =>
  Object.keys(files).map(file => ({ file }))

export const GET = async (
  _: Request,
  { params }: { params: Promise<{ file: string }> }
) => apiJson(await files[(await params).file]())
