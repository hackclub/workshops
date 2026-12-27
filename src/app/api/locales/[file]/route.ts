// Which languages a workshop is in, by its name on workshops.hackclub.com: /api/locales?slug=muse there, and here also /api/locales/muse.json.
import { apiJson } from '../../../../lib/api'
import { localesOf, workshops } from '../../../../lib/workshops'

export const dynamic = 'force-static'
export const dynamicParams = false
export const generateStaticParams = async () =>
  [...(await workshops()).keys()].map(slug => ({ file: `${slug}.json` }))

export const GET = async (
  _: Request,
  { params }: { params: Promise<{ file: string }> }
) =>
  apiJson({
    locales: localesOf(
      (await workshops()).get((await params).file.replace(/\.json$/, ''))!
    )
  })
