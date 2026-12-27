import type { Metadata } from 'next'
import Link from 'next/link'
import { StandalonePage } from '../../../components/StandalonePage'

export const metadata: Metadata = {
  title: 'Orpheus',
  description:
    "Orpheus the dinosaur, Hack Club's mascot, and the guides she turns up in.",
  alternates: { canonical: '/orpheus/' }
}

// Every line here comes from the guides themselves.
export default function Orpheus() {
  return (
    <StandalonePage>
      <h1 id="_top">You found Orpheus.</h1>
      <p className="lede">
        Orpheus is Hack Club's mascot, a dinosaur who is always getting into
        adventures, from stealing food to going to the moon. She turns up all
        over these guides: she gets mysterious fan mail in the programming
        language guide, learns to talk in the AI companion jam, and dodges
        asteroids in Dodge.
      </p>
      <ul className="actions">
        <li>
          <Link className="pill main" href="/?q=orpheus#guides">
            Guides with Orpheus
          </Link>
        </li>
        <li>
          <Link className="pill" href="/">
            All guides
          </Link>
        </li>
      </ul>
    </StandalonePage>
  )
}
