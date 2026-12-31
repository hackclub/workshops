// Passes what someone made to Hack Club's Airtable, from the form at the end of a workshop (src/components/ShareForm.tsx).
import { z } from 'zod'

const AIRTABLE =
  'https://airtable-forms-proxy.hackclub.dev/api/appYdkBrT3PrwcbJB/Workshops/'
const project = z.object({
  URL: z.url({ protocol: /^https?$/ }).max(2000),
  Workshop: z.string().min(1).max(200)
})

export async function POST(request: Request) {
  const sent = project.safeParse(await request.json().catch(() => undefined))
  if (!sent.success)
    return Response.json(
      { error: 'Send a URL and a Workshop.' },
      { status: 400 }
    )
  const saved = await fetch(AIRTABLE, {
    method: 'POST',
    body: JSON.stringify(sent.data),
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(10_000)
  }).catch(error => console.error('Sharing a project:', error))
  if (saved?.ok) return Response.json({ ok: true })
  if (saved)
    console.error('Sharing a project:', saved.status, await saved.text())
  return Response.json(
    { error: 'The project could not be saved.' },
    { status: 502 }
  )
}
