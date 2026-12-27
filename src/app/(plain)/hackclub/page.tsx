import type { Metadata } from 'next'
import Link from 'next/link'
import { StandalonePage } from '../../../components/StandalonePage'
import { getGuides, getPrograms } from '../../../lib/guides'

export const metadata: Metadata = {
  title: 'Hack Club',
  description: 'A few facts about Hack Club, taken from the guides.',
  alternates: { canonical: '/hackclub/' }
}

export default async function HackClub() {
  const facts = [
    [(await getGuides()).length, 'guides on this site'],
    [(await getPrograms()).length, 'YSWS programs listed']
  ] as const
  return (
    <StandalonePage>
      <h1 id="_top">Hack Club, in short.</h1>
      <dl className="facts">
        {facts.map(([n, label]) => (
          <div key={label}>
            <dt>{n}</dt>
            <dd>{label}</dd>
          </div>
        ))}
      </dl>
      <p className="lede">
        Hack Club's mascot is Orpheus, a dinosaur. The community lives in the{' '}
        <a
          href="https://hackclub.com/slack"
          rel="noopener noreferrer"
          target="_blank"
        >
          Hack Club Slack
        </a>
        .
      </p>
      <ul className="actions">
        <li>
          <Link className="pill main" href="/">
            Back to the guides
          </Link>
        </li>
        <li>
          <Link className="pill" href="/orpheus/">
            Meet Orpheus
          </Link>
        </li>
      </ul>
    </StandalonePage>
  )
}
