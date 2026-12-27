// A drawn picture for a workshop, by its name on workshops.hackclub.com. The same drawing is at /covers/<guide>.svg.
import { coverSvg } from '../../../../lib/covers'
import { workshops } from '../../../../lib/workshops'

export const dynamic = 'force-static'
export const dynamicParams = false
export const generateStaticParams = async () =>
  [...(await workshops()).keys()].map(slug => ({ file: `${slug}.svg` }))

export async function GET(
  _: Request,
  { params }: { params: Promise<{ file: string }> }
) {
  const guide = (await workshops()).get(
    (await params).file.replace(/\.svg$/, '')
  )!
  return new Response(coverSvg(guide.id, guide.data.topics[0] ?? ''), {
    headers: {
      'Content-Type': 'image/svg+xml; charset=utf-8',
      'Access-Control-Allow-Origin': '*'
    }
  })
}
