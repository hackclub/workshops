// /guides/: every guide as a plain list of links, by topic. The home page shows a few guides per topic and fetches the rest
// when you filter, which a search engine doesn't do, so this page is how it finds them all. It also works with Ctrl F.
import type { Metadata } from 'next'
import Link from 'next/link'
import { PageFrame } from '../../../components/Shell'
import { getGuides, type GuideCard } from '../../../lib/guides'
import { abs, NAME } from '../../../lib/site'
import { sortTopics, topicLabel } from '../../../lib/topics'

const title = 'All Hack Club guides'

export async function generateMetadata(): Promise<Metadata> {
  const { length } = await getGuides()
  const description = `All ${length} Hack Club guides on one page, by topic: web, games, hardware, PCBs, CAD, bots, AI and more. Free, with no account.`
  const images = [
    {
      url: abs('/og/index.jpg'),
      width: 1200,
      height: 630,
      type: 'image/jpeg',
      alt: NAME
    }
  ]
  return {
    title,
    description,
    alternates: { canonical: abs('/guides/') },
    openGraph: {
      title,
      description,
      type: 'website',
      url: abs('/guides/'),
      locale: 'en',
      siteName: NAME,
      images
    },
    twitter: { card: 'summary_large_image', images }
  }
}

export default async function AllGuides() {
  const guides = await getGuides()
  // Each guide once, under its main topic. One without a topic (some links to other sites) goes last.
  const byTopic = Map.groupBy(guides, g => g.sectionTopic)
  const topics = [
    ...sortTopics([...byTopic.keys()].filter(Boolean).sort()),
    ''
  ].filter(t => byTopic.has(t))
  return (
    <PageFrame
      title={
        <div className="hero not-content">
          <h1 id="_top">{title}</h1>
          <p className="lede">
            All {guides.length} guides on one page, by topic. To filter them by
            level, time or language, use <Link href="/">the home page</Link>.
          </p>
        </div>
      }
    >
      <div className="page-body">
        <div className="all-list not-content">
          {topics.map(t => (
            <section key={t}>
              <h2>{t ? topicLabel(t) : 'Other'}</h2>
              <ul>
                {byTopic.get(t)!.map(g => (
                  <Row key={g.slug} g={g} />
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </PageFrame>
  )
}

const Row = ({ g }: { g: GuideCard }) => (
  <li>
    {g.href ? (
      <a href={g.href}>{g.title}</a>
    ) : (
      <Link href={`/${g.slug}/`} prefetch={false}>
        {g.title}
      </Link>
    )}
    {g.difficulty && <span>{g.difficulty}</span>}
  </li>
)
