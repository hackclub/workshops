// The top of a page.
// Home: the name and one plain sentence about what's here, with the counts worked into it.
// A guide: a breadcrumb (Workshops / topic / program), the title, one line about it and who wrote it. Then its picture,
// with the facts that decide whether to start (level, time, languages) resting on its lower edge.
// A program: its logo on its own colour, what it is, whether it runs, and its site.
import Link from 'next/link'
import { Fragment, ViewTransition } from 'react'
import {
  Braces,
  Clock,
  ClockAlert,
  ExternalLink,
  FlagTriangleRight,
  Gauge,
  Hourglass,
  Live,
  MessageCircleQuestion,
  Pencil
} from 'kubai-icons/line'
import flag from '../assets/flag-standalone.svg'
import type { Entry } from '../lib/content'
import { authorsOf, getGuides, getPrograms } from '../lib/guides'
import { sized } from '../lib/images'
import { translationsOf, type Translation } from '../lib/pages'
import { editUrl, historyUrl, NAME, reportUrl } from '../lib/site'
import { sortTopics, topicLabel } from '../lib/topics'
import { Avatar } from './Avatar'
import { Icon } from './Icon'
import { Languages } from './Languages'

const picture = (u?: string) =>
  u && /^(https:\/\/|\/[^/])/.test(u) ? u : undefined

export async function HomeHead() {
  const guides = await getGuides()
  const topics = sortTopics([...new Set(guides.flatMap(g => g.topics))])
  const some = topics
    .slice(0, 3)
    .map(t => topicLabel(t).toLowerCase())
    .join(', ')
  return (
    <div className="hero not-content">
      <h1 id="_top">{NAME}</h1>
      <p className="lede">
        Build real things, one step at a time.{' '}
        <Link href="/guides/">{guides.length} guides</Link>
        {some && ` on ${some}${topics.length > 3 ? ' and more' : ''}`}, written
        by Hack Clubbers for Hack Clubbers. Made something worth teaching?{' '}
        <Link href="/docs/write/">Write a guide</Link>.
      </p>
    </div>
  )
}

/** `translation` puts the guide's title, summary, translators and edit link in another language; the facts stay. */
export async function GuideHead({
  entry,
  translation
}: {
  entry: Entry
  translation?: Translation
}) {
  const d = entry.data
  const words = translation?.data ?? d
  const translations = translationsOf(entry)
  // The guide as the library and sidebar see it: its topic, its section there and its languages, spelled the same way
  // the filters spell them (so "JS" and "JavaScript" show once, as JavaScript).
  const card = (await getGuides()).find(g => g.slug === entry.id)!
  const program = card.program
  const ended = (await getPrograms()).some(
    p => p.slug === program?.slug && p.status === 'ended'
  )
  const topic = card.sectionTopic
  const query = `/?topic=${encodeURIComponent(topic)}`
  const crumbs = [
    { label: 'Workshops', href: '/' },
    ...(topic ? [{ label: topicLabel(topic), href: `${query}#guides` }] : []),
    ...(topic && card.section
      ? [
          {
            label: card.section,
            href: `${query}&section=${encodeURIComponent(card.section)}#guides`
          }
        ]
      : []),
    ...(program
      ? [{ label: program.name, href: `/ysws/${program.slug}/` }]
      : [])
  ]
  const authors = authorsOf(
    translation?.data.authors.length ? { authors: translation.data.authors } : d
  )
  // Some guides' summary only repeats the title ("Making 3D Worlds in HTML" twice); a phone hides that line.
  const plain = (s?: string) =>
    (s ?? '')
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, ' ')
      .trim()
  const level = d.difficulty
    ? ['beginner', 'intermediate', 'advanced'].indexOf(d.difficulty)
    : -1
  const languages = card.languages.slice(0, 3).join(', ')
  const stats = [
    d.difficulty && {
      icon: Gauge,
      label: 'Level',
      value: d.difficulty[0].toUpperCase() + d.difficulty.slice(1),
      pips: level
    },
    d.time && { icon: Clock, label: 'Time', value: d.time },
    languages && {
      icon: Braces,
      label: card.languages.length > 1 ? 'Languages' : 'Language',
      value: languages
    }
  ].filter(s => !!s) as {
    icon: typeof Gauge
    label: string
    value: string
    pips?: number
  }[]

  const checked = d.last_checked
  const stale =
    !!checked && Date.now() - checked.getTime() > 365 * 24 * 60 * 60 * 1000
  const month = checked?.toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC'
  })
  const report = reportUrl(entry.id)

  return (
    <div className="guide-head not-content">
      <nav className="trail not-content" aria-label="Breadcrumb">
        <ol>
          {crumbs.map((c, i) => (
            <li key={c.href}>
              {i > 0 && (
                <span className="sep" aria-hidden="true">
                  /
                </span>
              )}
              <Link href={c.href} prefetch={false}>
                {c.label}
              </Link>
            </li>
          ))}
        </ol>
      </nav>
      <h1 id="_top" lang={translation?.data.lang}>
        {words.title}
      </h1>
      {words.description && (
        <p
          className={`lede${plain(words.description) === plain(words.title) ? ' same' : ''}`}
          lang={translation?.data.lang}
        >
          {words.description}
        </p>
      )}
      <div className="byline guide-by" data-pagefind-ignore="">
        <span className="faces">
          {authors.map(a => {
            const initial = a.name.trim()[0]?.toUpperCase()
            if (a.github)
              return <Avatar key={a.name} github={a.github} initial={initial} />
            if (a.name === 'Hack Club')
              return (
                <img
                  key={a.name}
                  className="avatar flag"
                  src={flag.src}
                  alt=""
                  width="28"
                  height="16"
                />
              )
            return (
              <span
                key={a.name}
                className="avatar initial"
                data-initial={initial}
                aria-hidden="true"
              />
            )
          })}
        </span>
        <ul className="facts">
          <li className="who-line">
            by{' '}
            {authors.map((a, i) => (
              <Fragment key={a.name}>
                {i > 0 && (i === authors.length - 1 ? ' and ' : ', ')}
                {a.github ? (
                  <a className="who" href={`https://github.com/${a.github}`}>
                    {a.name}
                  </a>
                ) : (
                  <strong>{a.name}</strong>
                )}
              </Fragment>
            ))}
          </li>
        </ul>
        <a
          className="edit"
          href={editUrl((translation ?? entry).filePath)}
          title="Fix or update this guide on GitHub. See /docs/write/update/ for the format."
        >
          <Icon icon={Pencil} size={16} />
          Edit
        </a>
        <a className="edit report" href={report}>
          <Icon icon={MessageCircleQuestion} size={16} />
          Report a problem
        </a>
      </div>
      {(d.changed || program) && (
        <p className="origin" data-pagefind-ignore="">
          {program && (
            <>
              {ended ? 'First made for' : 'Made for'}{' '}
              <Link href={`/ysws/${program.slug}/`}>{program.name}</Link>.{' '}
            </>
          )}
          {d.changed && (
            <>
              {d.changed === 'rewritten'
                ? 'This guide was rewritten for this site.'
                : 'This guide was improved for this site.'}{' '}
              <a href={d.source ?? historyUrl(entry.filePath)}>
                {d.source ? 'See the original' : 'See what changed'}
              </a>
              .
            </>
          )}
        </p>
      )}
      {translations.length > 0 && (
        <Languages
          here={translation?.href ?? `/${entry.id}/`}
          items={[
            { href: `/${entry.id}/`, lang: 'en' },
            ...translations.map(t => ({ href: t.href, lang: t.data.lang }))
          ]}
        />
      )}
      <div className={`banner${card.thumbnail ? '' : ' drawn'}`}>
        {/* The biggest picture on the page and the first one seen, so it loads before the others. */}
        {/* The picture of the card you clicked flies here (src/components/library/GuideLibrary.tsx has the same name). */}
        <ViewTransition
          name={`cover-${card.slug}`}
          share="cover"
          default="none"
        >
          <img
            className="cover"
            {...sized(card.cover, 736, '(max-width: 48rem) 100vw, 48rem')}
            alt=""
            fetchPriority="high"
          />
        </ViewTransition>
      </div>
      {stats.length > 0 && (
        <ul
          className="stats"
          style={{ '--n': stats.length } as React.CSSProperties}
        >
          {stats.map(s => (
            <li key={s.label}>
              <span className="ic">
                <Icon icon={s.icon} size={20} strokeWidth={1.9} />
              </span>
              <span className="k">{s.label}</span>
              <span className="v">
                {s.value}
                {s.pips !== undefined && (
                  <span className="pips" aria-hidden="true">
                    {[0, 1, 2].map(i => (
                      <i key={i} className={i <= s.pips! ? 'on' : ''} />
                    ))}
                  </span>
                )}
              </span>
            </li>
          ))}
        </ul>
      )}
      <div className="go">
        {checked && stale && (
          <p className="stale">
            <Icon icon={ClockAlert} size={16} />
            <span>
              Last checked {month}, so a step may have changed.{' '}
              <a href={report}>Tell us</a> if one doesn't work.
            </span>
          </p>
        )}
        {checked && !stale && <p className="checked">Last checked {month}</p>}
      </div>
    </div>
  )
}

const statusOf = {
  running: { icon: Live, text: 'Running now' },
  upcoming: { icon: Hourglass, text: 'Coming soon' },
  ended: { icon: FlagTriangleRight, text: 'Ended' }
} as const

export async function ProgramHead({ entry }: { entry: Entry }) {
  const program = (await getPrograms()).find(
    p => `ysws/${p.slug}` === entry.id
  )!
  const status = statusOf[program.status]
  const logo = picture(program.logo)
  const icon = picture(program.icon)
  return (
    <div className="program-head not-content">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Workshops</Link>
        <span aria-hidden="true">/</span>
        <span>YSWS programs</span>
      </nav>
      <div
        className="stage"
        style={
          {
            '--plate': program.color,
            '--bg': program.background ? `url("${program.background}")` : 'none'
          } as React.CSSProperties
        }
      >
        {logo ? (
          <img className="logo" src={logo} alt="" />
        ) : (
          <span className="word big">
            {icon && <img src={icon} alt="" />}
            {program.name}
          </span>
        )}
      </div>
      <h1 id="_top">{program.name}</h1>
      {program.description && <p className="lede">{program.description}</p>}
      <div className="byline">
        <ul className="facts">
          <li className={`status ${program.status}`}>
            <Icon icon={status.icon} size={17} strokeWidth={2.2} />
            {status.text}
          </li>
          {program.guides > 0 && (
            <li>
              <Link
                className="count"
                href={`/?ysws=${encodeURIComponent(program.slug)}#all-guides`}
                prefetch={false}
              >
                {program.guides} {program.guides === 1 ? 'guide' : 'guides'}
              </Link>
            </li>
          )}
        </ul>
        {program.site && (
          <a className="edit" href={program.site}>
            Program site
            <Icon icon={ExternalLink} size={17} />
          </a>
        )}
      </div>
      {program.guides === 0 && (
        <p className="no-guides">
          {program.name} has no guides yet. Make one with{' '}
          <code>bun run new-guide</code>, or read the{' '}
          <Link href="/docs/write/">Write a guide</Link> pages.
        </p>
      )}
      {program.art && <p className="art">{program.art}</p>}
    </div>
  )
}
