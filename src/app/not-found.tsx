import type { Metadata } from 'next'
import Link from 'next/link'
import { LostGuide } from '../components/LostGuide'
import { Shell } from '../components/Shell'
import { StandalonePage } from '../components/StandalonePage'

export const metadata: Metadata = { title: 'Page not found' }

// The "0" is an easter egg: five quick clicks (src/scripts/eggs.ts).
export default function NotFound() {
  return (
    <Shell>
      <StandalonePage>
        <h1 id="_top">
          <span className="code" aria-hidden="true">
            <span className="digit">4</span>
            <span className="digit zero" data-zero="">
              0
            </span>
            <span className="digit">4</span>
          </span>
          <span className="sr-only">404. </span>
          <span className="line">
            Sorry, you can't find Heidi or Orpheus here.
          </span>
        </h1>
        <LostGuide>
          <ul className="actions">
            <li>
              <Link className="pill main" href="/">
                Back to the guides
              </Link>
            </li>
            <li>
              <Link className="pill" href="/orpheus/">
                Meet Orpheus, Hack Club's dinosaur
              </Link>
            </li>
            <li>
              <Link className="pill" href="/heidi/">
                Meet Heidi the raccoon
              </Link>
            </li>
          </ul>
        </LostGuide>
      </StandalonePage>
    </Shell>
  )
}
