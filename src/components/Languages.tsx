// "Read this in": the same page in other languages, each named in its own.
import Link from 'next/link'
import { languageName } from '../lib/pages'

export const Languages = ({
  here,
  items
}: {
  here: string
  items: { href: string; lang: string }[]
}) => (
  <nav
    className="languages not-content"
    aria-label="Languages"
    data-pagefind-ignore=""
  >
    <ul>
      {items.map(({ href, lang }) => (
        <li key={href}>
          <Link
            href={href}
            lang={lang}
            hrefLang={lang}
            prefetch={false}
            aria-current={href === here ? 'page' : undefined}
          >
            {languageName(lang)}
          </Link>
        </li>
      ))}
    </ul>
  </nav>
)
