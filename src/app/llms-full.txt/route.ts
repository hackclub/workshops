// The docs for writing guides, the website and the API, in one text file, so a program can read how the site
// works in a single request. Guides are not included: there are hundreds, and each has its own .md address.
import { getCollection } from '../../lib/content'
import { abs, REPO } from '../../lib/site'

export const dynamic = 'force-static'

export async function GET() {
  const docs = (await getCollection())
    .filter(e => e.id.startsWith('docs/'))
    .sort((a, b) => a.id.localeCompare(b.id))
  const parts = [
    '# Hack Club Workshops: docs',
    '',
    `> How to write a guide, how the website is built and how to use the JSON API. Source: ${REPO}`,
    ''
  ]
  for (const e of docs) {
    parts.push(
      '---',
      '',
      `# ${e.data.title}`,
      '',
      `Page: ${abs(`/${e.id}/`)}`,
      '',
      e.body.trim(),
      ''
    )
  }
  return new Response(parts.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  })
}
