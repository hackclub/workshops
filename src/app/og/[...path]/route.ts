// The share picture of every page, as /og/<page>.jpg (the home page's is /og/index.jpg). The drawing is in src/lib/og.ts,
// the meta tags that point here in src/lib/head.ts.
import { getCollection, getPage } from '../../../lib/content'
import { ogImage } from '../../../lib/og'
import { ogLabel, ogSlug } from '../../../lib/og-slug'

export const dynamic = 'force-static'
export const dynamicParams = false
export const generateStaticParams = async () =>
  (await getCollection()).map(e => ({ path: `${ogSlug(e.id)}.jpg`.split('/') }))

export async function GET(
  _: Request,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { id, data: d } = (await getPage(
    (await params).path.join('/').replace(/\.jpg$/, '')
  ))!
  const guide = id.startsWith('guides/')
  const image = await ogImage({
    id,
    title: d.title,
    topic: guide ? (d.topics[0] ?? '') : '',
    label: ogLabel(id, d.topics),
    thumbnail: guide ? d.thumbnail : undefined
  })
  return new Response(new Uint8Array(image), {
    headers: { 'Content-Type': 'image/jpeg' }
  })
}
