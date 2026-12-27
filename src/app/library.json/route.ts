// The guides as the home page's list and the header's search read them (src/lib/library.ts).
import { getGuides, getPrograms, getSections } from '../../lib/guides'
import { toCard, toCardProgram, type Library } from '../../lib/library'

export const dynamic = 'force-static'

export async function GET() {
  const body: Library = {
    guides: (await getGuides()).map(toCard),
    programs: (await getPrograms()).map(toCardProgram),
    sections: await getSections()
  }
  return Response.json(body)
}
