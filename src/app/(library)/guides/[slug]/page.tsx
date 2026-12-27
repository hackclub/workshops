import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Article, renderEntry } from '../../../../components/Article'
import {
  GuideEnd,
  GuideMedia,
  withPartLinks
} from '../../../../components/GuideEnd'
import { JsonLd } from '../../../../components/JsonLd'
import { GuideHead } from '../../../../components/PageHead'
import { PageFrame } from '../../../../components/Shell'
import { Toc } from '../../../../components/Toc'
import { getCollection, getPage } from '../../../../lib/content'
import { metadataFor } from '../../../../lib/head'
import { redirectedGuides } from '../../../../lib/redirects.mjs'
import { toToc } from '../../../../lib/toc'

// Every guide is made into a page once, when the site is built. Any other address is the 404 page.
export const dynamicParams = false
type Props = { params: Promise<{ slug: string }> }
const entryOf = async ({ params }: Props) =>
  getPage(`guides/${(await params).slug}`)

export const generateStaticParams = async () =>
  (await getCollection())
    .filter(e => e.id.startsWith('guides/') && !redirectedGuides.has(e.id))
    .map(e => ({ slug: e.id.slice(7) }))

export async function generateMetadata(props: Props): Promise<Metadata> {
  const entry = await entryOf(props)
  return entry ? metadataFor(entry) : {}
}

export default async function Guide(props: Props) {
  const entry = await entryOf(props)
  if (!entry) notFound()
  const { html, headings } = await renderEntry(entry)
  const real = entry.data.type !== 'link' // a link to a guide on another site has no credits or next steps here
  return (
    <PageFrame
      entry={entry}
      indexed={entry.data.pagefind !== false}
      toc={
        entry.data.tableOfContents !== false && <Toc items={toToc(headings)} />
      }
      title={<GuideHead entry={entry} />}
    >
      {real && <GuideMedia entry={entry} headings={headings} />}
      <Article id={entry.id} html={withPartLinks(html, entry.data.parts)} />
      {real && <GuideEnd entry={entry} />}
      <JsonLd entry={entry} />
    </PageFrame>
  )
}
