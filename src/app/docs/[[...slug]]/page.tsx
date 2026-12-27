import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Article, renderEntry } from '../../../components/Article'
import { PageFrame } from '../../../components/Shell'
import { Toc } from '../../../components/Toc'
import { getCollection, getPage } from '../../../lib/content'
import { metadataFor } from '../../../lib/head'
import { toToc } from '../../../lib/toc'

export const dynamicParams = false
type Props = { params: Promise<{ slug?: string[] }> }
const entryOf = async ({ params }: Props) =>
  getPage(['docs', ...((await params).slug ?? [])].join('/'))

export const generateStaticParams = async () =>
  (await getCollection())
    .filter(e => e.id === 'docs' || e.id.startsWith('docs/'))
    .map(e => ({ slug: e.id.split('/').slice(1) }))

export async function generateMetadata(props: Props): Promise<Metadata> {
  const entry = await entryOf(props)
  return entry ? metadataFor(entry) : {}
}

export default async function Docs(props: Props) {
  const entry = await entryOf(props)
  if (!entry) notFound()
  const { html, headings } = await renderEntry(entry)
  return (
    <PageFrame
      entry={entry}
      indexed={entry.data.pagefind !== false}
      toc={
        entry.data.tableOfContents !== false && <Toc items={toToc(headings)} />
      }
      title={<h1 id="_top">{entry.data.title}</h1>}
    >
      <Article id={entry.id} html={html} />
    </PageFrame>
  )
}
