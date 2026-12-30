// A short map of the site for programs and assistants (the llms.txt convention: a title, a summary, then links).
// Everything here is built from the same content as the site, so it never goes out of date.
import { getApiCatalog } from '../../lib/api'
import { getQuestions } from '../../lib/questions'
import { abs, NAME, OLD_NAME, REPO, SITE } from '../../lib/site'

export const dynamic = 'force-static'

export async function GET() {
  const { guides, programs, topics, stats } = await getApiCatalog(SITE)
  const md = (slug: string) => abs(`/${slug}.md`)

  const lines = [
    `# ${NAME}`,
    '',
    `> ${stats.guideCount} free, beginner-friendly guides and workshops from the Hack Club community (hackclub.com), for building projects with code, hardware and CAD. Guides are grouped by topic and by YSWS ("You Ship, We Ship") program. Everything is free to read, and there is a free JSON API with no key. It was called ${OLD_NAME} before.`,
    '',
    'Every page has a plain Markdown version at its address with `.md` added (for example `/guides/blink.md` next to `/guides/blink/`).',
    '',
    '## Start here',
    '',
    `- [All guides on one page](${abs('/guides/')}), sorted by topic`,
    `- [All guides, as JSON](${abs('/api/v1/guides.json')}): every guide with its topics, languages, difficulty and time`,
    `- [Search index, as JSON](${abs('/api/v1/search-index.json')}): a smaller list built for search`,
    `- [API overview](${abs('/api/v1/index.json')}) and [OpenAPI document](${abs('/api/v1/openapi.json')})`,
    `- [How to use the API](${abs('/docs/api/')})`,
    `- [How to write a guide](${abs('/docs/write/')})`,
    `- [Full docs text in one file](${abs('/llms-full.txt')})`,
    '',
    '## Questions',
    '',
    ...(await getQuestions()).flatMap(({ q, a, link }) => [
      `**${q}** ${a}${link ? ` [${link.label}](${abs(link.href)}).` : ''}`,
      ''
    ]),
    '## Topics',
    '',
    ...topics.map(t => {
      const count = `${t.guideCount} ${t.guideCount === 1 ? 'guide' : 'guides'}`
      const about =
        !t.description || /^\d+ guides?$/.test(t.description)
          ? ''
          : `${t.description} `
      return `- [${t.name}](${abs(`/api/v1/guides/by-topic/${t.slug}.json`)}):${about ? ' ' + about : ' '}(${count})`
    }),
    '',
    '## YSWS programs',
    '',
    ...programs.map(
      p =>
        `- [${p.name}](${md(`ysws/${p.slug}`)}) (${p.status}, ${p.guideCount} ${p.guideCount === 1 ? 'guide' : 'guides'}): ${p.description}`
    ),
    '',
    '## Guides',
    '',
    ...guides
      .filter(g => g.type !== 'link')
      .map(g => `- [${g.title}](${md(g.slug)}): ${g.description}`.trimEnd()),
    '',
    '## Optional',
    '',
    `- [Sitemap](${abs('/sitemap.xml')})`,
    `- [Source on GitHub](${REPO})`,
    ''
  ]
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  })
}
