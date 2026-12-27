// Every guide, program page and docs page as plain Markdown, at its own address plus ".md" (/guides/blink.md next to
// /guides/blink/; next.config.ts sends those addresses here). Built for people and programs that want the text without
// the page around it. Pages link to theirs (src/lib/head.ts), and /llms.txt lists them.
import { getCollection, getPage } from '../../../lib/content'
import { markdownOf } from '../../../lib/markdown-source'
import { redirects } from '../../../lib/redirects.mjs'
import { abs } from '../../../lib/site'

export const dynamic = 'force-static'
export const dynamicParams = false
export const generateStaticParams = async () =>
  (await getCollection()).map(e => ({ path: `${e.id}.md`.split('/') }))

export async function GET(
  _: Request,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const asked = (await params).path.join('/').replace(/\.md$/, '')
  // A guide that moved answers with the text of the guide its address leads to now.
  const now = (redirects as Record<string, string>)[`/${asked}`]?.replace(
    /^\/|\/$/g,
    ''
  )
  const entry = ((now && (await getPage(now))) || (await getPage(asked)))!
  const { id, data: d } = entry
  const lines = [`# ${d.title}`, '']
  if (d.description) lines.push(`> ${d.description}`, '')
  lines.push(`Page: ${abs(id === 'index' ? '/' : `/${id}/`)}`)
  if (d.topics.length) lines.push(`Topics: ${d.topics.join(', ')}`)
  if (d.languages.length) lines.push(`Languages: ${d.languages.join(', ')}`)
  if (d.difficulty) lines.push(`Level: ${d.difficulty}`)
  if (d.time) lines.push(`Time: ${d.time}`)
  if (d.ysws) lines.push(`Program: ${d.ysws}`)
  if (d.type === 'link' && d.url) lines.push(`Opens: ${d.url}`)
  lines.push('', markdownOf(entry), '')
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' }
  })
}
