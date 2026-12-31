import type { Metadata } from 'next'
import { JsonLd } from '../../components/JsonLd'
import { GuideLibrary, type Row } from '../../components/library/GuideLibrary'
import { HomeHead } from '../../components/PageHead'
import { Questions } from '../../components/Questions'
import { PageFrame } from '../../components/Shell'
import { getPage } from '../../lib/content'
import { getGuides, getPrograms, getSections } from '../../lib/guides'
import { metadataFor, questionData } from '../../lib/head'
import { toCard, toCardProgram } from '../../lib/library'
import { getQuestions } from '../../lib/questions'
import { sortTopics } from '../../lib/topics'

const PER_TOPIC = 6

export async function generateMetadata(): Promise<Metadata> {
  const entry = (await getPage('index'))!
  return { ...metadataFor(entry), title: { absolute: entry.data.title } }
}

export default async function Home() {
  const entry = (await getPage('index'))!
  const guides = await getGuides()
  // Beginner guides with a picture first, the shortest ones.
  const starters = guides
    .filter(g => g.difficulty === 'beginner' && !g.href)
    .sort(
      (a, b) =>
        Number(!!b.thumbnail) - Number(!!a.thumbnail) || a.minutes - b.minutes
    )
    .slice(0, 3)
  // The same topics as the sidebar: every topic that is some guide's main topic. A topic that is only ever second (like
  // APIs) is still searchable, but gets no tab of its own, just as it has no sidebar group.
  const rows = sortTopics(
    [...new Set(guides.map(g => g.sectionTopic).filter(Boolean))].sort()
  ).map((topic): Row => {
    const list = guides.filter(g => g.topics.includes(topic))
    return {
      topic,
      count: list.length,
      items: list.slice(0, PER_TOPIC).map(toCard)
    }
  })
  return (
    <PageFrame entry={entry} title={<HomeHead />}>
      <div className="page-body">
        <div className="sl-markdown-content">
          <GuideLibrary
            starters={starters.map(toCard)}
            rows={rows}
            total={guides.length}
            programs={(await getPrograms()).map(toCardProgram)}
            sections={await getSections()}
          />
        </div>
        <Questions />
      </div>
      <JsonLd entry={entry} more={[questionData(await getQuestions())]} />
    </PageFrame>
  )
}
