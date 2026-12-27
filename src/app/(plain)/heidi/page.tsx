import type { Metadata } from 'next'
import Link from 'next/link'
import { StandalonePage } from '../../../components/StandalonePage'

export const metadata: Metadata = {
  title: 'Heidi',
  description: 'Heidi the raccoon and the guides she turns up in.',
  alternates: { canonical: '/heidi/' }
}

// Every line here comes from the guides themselves: make-a-game-in-gamemaker.md ("the Legend of Heidi", a top-down
// game) and tribute.md ("Heidi the raccoon").
export default function Heidi() {
  return (
    <StandalonePage>
      <h1 id="_top">You found Heidi.</h1>
      <p className="lede">
        Heidi is a raccoon. She's the hero of the Legend of Heidi, the top-down
        game you build in the GameMaker guide, and her picture shows up in the
        Tribute guide.
      </p>
      <ul className="actions">
        <li>
          <Link className="pill main" href="/guides/make-a-game-in-gamemaker/">
            The Legend of Heidi
          </Link>
        </li>
        <li>
          <Link className="pill" href="/guides/tribute/">
            Tribute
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
