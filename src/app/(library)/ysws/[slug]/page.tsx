import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArticleScripts } from '../../../../components/ArticleScripts'
import { renderEntry } from '../../../../components/Article'
import { JsonLd } from '../../../../components/JsonLd'
import { GuideLibrary } from '../../../../components/library/GuideLibrary'
import { ProgramHead } from '../../../../components/PageHead'
import { PageFrame } from '../../../../components/Shell'
import { Toc } from '../../../../components/Toc'
import { getCollection, getPage } from '../../../../lib/content'
import { getGuides, getPrograms } from '../../../../lib/guides'
import { metadataFor } from '../../../../lib/head'
import { toCard, toCardProgram } from '../../../../lib/library'
import { toToc } from '../../../../lib/toc'

export const dynamicParams = false
type Props = { params: Promise<{ slug: string }> }
const entryOf = async ({ params }: Props) =>
  getPage(`ysws/${(await params).slug}`)

export const generateStaticParams = async () =>
  (await getCollection())
    .filter(e => e.id.startsWith('ysws/'))
    .map(e => ({ slug: e.id.slice(5) }))

export async function generateMetadata(props: Props): Promise<Metadata> {
  const entry = await entryOf(props)
  return entry ? metadataFor(entry) : {}
}

export default async function Program(props: Props) {
  const entry = await entryOf(props)
  if (!entry) notFound()
  const slug = entry.id.slice(5)
  const { html, headings } = await renderEntry(entry)
  // <Library ysws="..." /> in the page's text asks for the program's guides (src/lib/markdown.ts leaves the tag out).
  const guides = /^<Library\b/m.test(entry.body)
    ? (await getGuides()).filter(g => g.ysws === slug)
    : undefined
  return (
    <PageFrame
      entry={entry}
      indexed={entry.data.pagefind !== false}
      toc={
        entry.data.tableOfContents !== false && <Toc items={toToc(headings)} />
      }
      title={<ProgramHead entry={entry} />}
    >
      <div className="page-body">
        <div className="sl-markdown-content">
          <div
            style={{ display: 'contents' }}
            dangerouslySetInnerHTML={{ __html: html }}
          />
          {guides && (
            <GuideLibrary
              guides={guides.map(toCard)}
              programs={(await getPrograms())
                .filter(p => p.slug === slug)
                .map(toCardProgram)}
              ysws={slug}
            />
          )}
        </div>
        <ArticleScripts id={entry.id} />
      </div>
      <JsonLd entry={entry} />
    </PageFrame>
  )
}
