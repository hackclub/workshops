// Every plain page in src/content/pages (the policies, the newsletters, the retired workshops), and the lists of issues.
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Article } from '../../../components/Article'
import { Languages } from '../../../components/Languages'
import { PageFrame } from '../../../components/Shell'
import { Toc } from '../../../components/Toc'
import { renderMarkdown } from '../../../lib/markdown'
import {
  getPages,
  issuesOf,
  languageName,
  listOf,
  LISTS,
  longDate,
  type Page
} from '../../../lib/pages'
import { toToc } from '../../../lib/toc'

export const dynamicParams = false
type Props = { params: Promise<{ path: string[] }> }
const idOf = async ({ params }: Props) => (await params).path.join('/')

export const generateStaticParams = () =>
  [...getPages().map(p => p.id), ...Object.keys(LISTS)].map(id => ({
    path: id.split('/')
  }))

export async function generateMetadata(props: Props): Promise<Metadata> {
  const id = await idOf(props)
  const page = getPages().find(p => p.id === id)
  const { title, description } = page?.data ?? LISTS[id]
  const list = listOf(id)
  return {
    title:
      page?.data.date && !/\b20\d\d\b/.test(title)
        ? `${title}, ${longDate(page.data.date)}`
        : title,
    description:
      description ??
      (list
        ? `An issue of Hack Club's ${LISTS[list].title.replace(/^[NL]/, c => c.toLowerCase())}.`
        : undefined),
    alternates: { canonical: page?.data.home ?? `/${id}/` }
  }
}

const conduct = () => getPages().filter(p => /^conduct(\/|$)/.test(p.id))

export default async function PlainPage(props: Props) {
  const id = await idOf(props)
  if (Object.hasOwn(LISTS, id)) return <Issues list={id} />
  const page = getPages().find(p => p.id === id)
  if (!page) notFound()
  const { html, headings } = await renderMarkdown(page.body)
  const list = listOf(id)
  return (
    <PageFrame
      indexed={!list && page.data.lang === 'en'}
      toc={headings.length > 1 && <Toc items={toToc(headings)} />}
      title={
        <div className="guide-head plain-head not-content">
          {list && (
            <nav className="trail" aria-label="Breadcrumb">
              <ol>
                <li>
                  <Link href={`/${list}/`} prefetch={false}>
                    {LISTS[list].title}
                  </Link>
                </li>
              </ol>
            </nav>
          )}
          <h1 id="_top" lang={page.data.lang}>
            {page.data.title}
          </h1>
          {page.data.date && (
            <p className="lede">
              <time dateTime={page.data.date}>{longDate(page.data.date)}</time>
            </p>
          )}
          {page.data.description && (
            <p className="lede">{page.data.description}</p>
          )}
          {id.startsWith('conduct') && (
            <Languages
              here={`/${id}/`}
              items={conduct().map(p => ({
                href: `/${p.id}/`,
                lang: p.data.lang
              }))}
            />
          )}
        </div>
      }
    >
      <Article id={id} html={html} lang={page.data.lang} />
      {list && <Neighbours list={list} id={id} />}
    </PageFrame>
  )
}

function Issues({ list }: { list: string }) {
  const { title, description, repo } = LISTS[list]
  const groups = Map.groupBy(
    issuesOf(list),
    p => p.data.date?.slice(0, 4) ?? ''
  )
  // Issues with no date (the later VIP ones) come first, under no year.
  return (
    <PageFrame
      indexed
      title={
        <div className="guide-head plain-head not-content">
          <h1 id="_top">{title}</h1>
          <p className="lede">{description}</p>
        </div>
      }
    >
      <div className="page-body">
        <div className="sl-markdown-content">
          <div className="issues not-content">
            {[...groups].map(([year, issues]) => (
              <section key={year}>
                {year && <h2 id={`y${year}`}>{year}</h2>}
                <ul>
                  {issues.map(p => (
                    <li key={p.id}>
                      <Link href={`/${p.id}/`} prefetch={false}>
                        <span className="name">{p.data.title}</span>
                        {p.data.date && list !== 'newsletter' && (
                          <time dateTime={p.data.date}>
                            {longDate(p.data.date).replace(/, \d{4}$/, '')}
                          </time>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          <p>
            These issues are kept as they were sent, so some links in them no
            longer work. <a href={repo}>The originals are on GitHub</a>.
          </p>
        </div>
      </div>
    </PageFrame>
  )
}

function Neighbours({ list, id }: { list: string; id: string }) {
  const all = issuesOf(list)
  const at = all.findIndex(p => p.id === id)
  const [newer, older] = [all[at - 1], all[at + 1]]
  return (
    <nav className="neighbours not-content" aria-label="More issues">
      {older && (
        <Link href={`/${older.id}/`} prefetch={false}>
          <span>Older</span>
          {label(older)}
        </Link>
      )}
      {newer && (
        <Link className="newer" href={`/${newer.id}/`} prefetch={false}>
          <span>Newer</span>
          {label(newer)}
        </Link>
      )}
    </nav>
  )
}
const label = (p: Page) =>
  p.id.startsWith('leader-') && p.data.date
    ? longDate(p.data.date)
    : p.data.title
