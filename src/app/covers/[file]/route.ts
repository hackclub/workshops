// Each guide's drawn cover, as /covers/<guide>.svg. The drawing is in src/lib/covers.ts.
import { getCollection, getPage } from '../../../lib/content'
import { coverSvg } from '../../../lib/covers'

export const dynamic = 'force-static'
export const dynamicParams = false
export const generateStaticParams = async () =>
  (await getCollection())
    .filter(e => e.id.startsWith('guides/'))
    .map(e => ({ file: `${e.id.slice(7)}.svg` }))

export async function GET(
  _: Request,
  { params }: { params: Promise<{ file: string }> }
) {
  const entry = (await getPage(
    `guides/${(await params).file.replace(/\.svg$/, '')}`
  ))!
  return new Response(coverSvg(entry.id, entry.data.topics[0] ?? ''), {
    headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' }
  })
}
