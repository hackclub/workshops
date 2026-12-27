// What comes around a guide's text: its slides and video above (src/components/Presenter.tsx), and below it the credits (who wrote it, who else helped,
// where it first lived, the program it was made for), a card that asks people to share what they built (with
// the form workshops always had), and where to go next.
import { existsSync } from 'node:fs'
import Link from 'next/link'
import { Fragment, type ReactNode } from 'react'
import {
  Award,
  Certificate,
  GitBranch,
  Globe,
  HandHeart,
  PartyPopper,
  Presentation,
  Users,
  type KubaiIconData
} from 'kubai-icons'
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Fullscreen,
  Image,
  Notebook,
  Pencil,
  X
} from 'kubai-icons/line'
import type { Entry, Lesson as LessonData, PageData } from '../lib/content'
import { slidesFrame } from '../lib/embeds'
import {
  authorsOf,
  getGuides,
  getPrograms,
  whatNext,
  type GuideCard,
  type Program
} from '../lib/guides'
import { sized } from '../lib/images'
import type { Heading } from '../lib/markdown'
import { editUrl, historyUrl } from '../lib/site'
import { Icon } from './Icon'
import { Presenter, type Lesson } from './Presenter'
import { ShareForm } from './ShareForm'

/** A workshop's old address on this site leads to its page here now, so its source is the original file on GitHub. */
const workshopName = (source?: string) =>
  source?.match(/^https:\/\/workshops\.hackclub\.com\/([^/]+)/)?.[1]
const host = (u: string) => new URL(u).hostname.replace(/^www\./, '')
/** Where the full text of a guide's licence is: Creative Commons, or the copy of the source repo's own licence in public/licenses. */
function licenseText(license: string, source?: string) {
  if (license === 'CC BY-SA 4.0')
    return 'https://creativecommons.org/licenses/by-sa/4.0/'
  const repo = source?.match(/^https:\/\/github\.com\/[^/]+\/([\w.-]+)/)?.[1]
  const file = `/licenses/${repo}-${license}.txt`
  return repo && existsSync(`public${file}`) ? file : undefined
}
const iconOk = (u?: string) => !!u && /^(https:\/\/|\/[^/])/.test(u)
const youtubeId = (u?: string) =>
  u?.match(
    /(?:youtu\.be\/|youtube\.com\/(?:embed\/|watch\?v=))([\w-]{6,})/
  )?.[1]

const deckSites: Record<string, string> = {
  'figma.com': 'Figma',
  'docs.google.com': 'Google Slides',
  'canva.com': 'Canva',
  'pitch.com': 'Pitch'
}
const siteName = (u: string) =>
  deckSites[host(u)] ??
  (/sharepoint|onedrive/.test(host(u)) ? 'PowerPoint' : host(u))

async function lessonOf(
  part: number,
  title: string,
  d: LessonData
): Promise<Lesson | undefined> {
  const youtube = youtubeId(d.video)
  const file =
    !youtube && d.video && /\.(mp4|webm|mov)$/i.test(d.video.split('?')[0])
      ? d.video
      : undefined
  const lesson: Lesson = {
    part,
    title,
    deck: d.slides && (await slidesFrame(d.slides)),
    pdf: d.slides_pdf,
    video: youtube
      ? {
          frame: `https://www.youtube-nocookie.com/embed/${youtube}?autoplay=1&rel=0`
        }
      : file
        ? { file }
        : undefined,
    links: []
  }
  const add = (
    icon: Lesson['links'][number]['icon'],
    label: string,
    href?: string,
    download = false
  ) =>
    href &&
    lesson.links.push({ icon, label, href, ...(download && { download }) })
  add('open', `Open in ${d.slides && siteName(d.slides)}`, d.slides)
  if (!lesson.video) add('open', 'Watch the recording', d.video) // on a site the player doesn't know
  add('copy', 'Edit your own copy', d.slides_source)
  add('pdf', 'Download as PDF', d.slides_pdf, true)
  add('notes', 'Speaker notes', d.notes)
  add('poster', 'Poster to print', d.poster)
  return lesson.deck || lesson.pdf || lesson.video || lesson.links.length
    ? lesson
    : undefined
}

/** Workshops came with slides, a PDF of them, notes, a poster or a recording, for each part when they had parts. */
export async function GuideMedia({
  entry,
  headings
}: {
  entry: Entry
  headings: Heading[]
}) {
  const d = entry.data
  // A part is named after its own heading: "Part 2: Turn your blueprint into a board" is "Turn your blueprint into a board".
  const partTitle = (n: number) =>
    headings
      .map(h => h.text.match(/^part (\d+)[:.]?\s*(.*)$/i))
      .find(m => Number(m?.[1]) === n)?.[2] || `Part ${n}`
  const lessons = (
    await Promise.all([
      lessonOf(0, d.title, d),
      ...(d.parts ?? []).map(p => lessonOf(p.part, partTitle(p.part), p))
    ])
  ).filter(l => !!l)
  if (!lessons.length) return null
  const playable = lessons.filter(l => l.deck || l.pdf || l.video)
  const card = (await getGuides()).find(g => g.slug === entry.id)
  const icons = {
    present: <Icon icon={Fullscreen} size={18} />,
    close: <Icon icon={X} size={22} />,
    prev: <Icon icon={ChevronLeft} size={22} />,
    next: <Icon icon={ChevronRight} size={22} />,
    open: <Icon icon={ExternalLink} size={18} />,
    copy: <Icon icon={Pencil} size={18} />,
    pdf: <Icon icon={Download} size={18} />,
    notes: <Icon icon={Notebook} size={18} />,
    poster: <Icon icon={Image} size={18} />
  }
  if (!playable.length)
    return (
      <p className="media-line not-content" data-pagefind-ignore="">
        <Icon icon={Presentation} size={22} />
        <span>
          This guide was first run as a live workshop.{' '}
          {lessons[0].links.map(l => (
            <a key={l.label} href={l.href} rel="noopener">
              {l.label}
            </a>
          ))}
        </span>
      </p>
    )
  return (
    <Presenter
      lessons={playable}
      title={d.title}
      icons={icons}
      cover={
        card && (
          <img
            {...sized(card.cover, 736, '(max-width: 46rem) 100vw, 46rem')}
            alt=""
            loading="lazy"
          />
        )
      }
    />
  )
}

/** Puts a "Slides for part 2" link under each part's heading, which opens that part in the player above. */
export const withPartLinks = (html: string, parts: PageData['parts']) =>
  (parts ?? [])
    .filter(p => p.slides || p.slides_pdf)
    .reduce(
      (page, { part }) =>
        page.replace(
          new RegExp(
            `<div class="sl-heading-wrapper level-h[12]"><h[12] id="part-${part}[-"][\\s\\S]*?</a></div>`
          ),
          heading =>
            `${heading}<p class="part-slides not-content" data-pagefind-ignore=""><a href="#slides-${part}">Slides for part ${part}</a></p>`
        ),
      html
    )

export async function GuideEnd({ entry }: { entry: Entry }) {
  const d = entry.data
  const program = d.ysws
    ? (await getPrograms()).find(p => p.slug === d.ysws)
    : undefined
  return (
    <>
      <Credits entry={entry} program={program} />
      {d.finish !== false && <Finish entry={entry} program={program} />}
      <Neighbours slug={entry.id} />
      <WhatNext guides={await whatNext(entry.id, d.build_next)} />
    </>
  )
}

const Credit = ({
  icon,
  name,
  children
}: {
  icon: KubaiIconData
  name: string
  children: ReactNode
}) => (
  <div>
    <dt>
      <Icon icon={icon} size={22} />
      {name}
    </dt>
    <dd>{children}</dd>
  </div>
)

function Credits({ entry, program }: { entry: Entry; program?: Program }) {
  const d = entry.data
  const authors = authorsOf(d)
  return (
    <section
      className="credits not-content"
      aria-labelledby="credits-title"
      data-pagefind-ignore=""
    >
      <h2 id="credits-title">Credits</h2>
      <dl>
        <Credit icon={Users} name="Written by">
          {authors.map((a, i) => (
            <Fragment key={a.name}>
              {i > 0 && (i === authors.length - 1 ? ' and ' : ', ')}
              {a.github ? (
                <a className="person" href={`https://github.com/${a.github}`}>
                  <img
                    src={`https://github.com/${a.github}.png?size=48`}
                    alt=""
                    width="24"
                    height="24"
                    loading="lazy"
                  />
                  {a.name}
                </a>
              ) : (
                <span className="person">{a.name}</span>
              )}
            </Fragment>
          ))}
        </Credit>
        {d.credits.length > 0 && (
          <Credit icon={HandHeart} name="Thanks to">
            <ul>
              {d.credits.map(c => (
                <li key={`${c.name} ${c.for}`}>
                  {c.url ? (
                    <a href={c.url}>{c.name}</a>
                  ) : (
                    <strong>{c.name}</strong>
                  )}
                  , for {c.for}
                </li>
              ))}
            </ul>
          </Credit>
        )}
        {d.source && (
          <Credit icon={Globe} name="First published on">
            <a
              href={
                workshopName(d.source)
                  ? `https://github.com/hackclub/hackclub/tree/main/workshops/${workshopName(d.source)}`
                  : d.source
              }
            >
              {host(d.source)}
            </a>
          </Credit>
        )}
        {d.license && (
          <Credit icon={Certificate} name="Licence">
            {d.license === 'none' ? (
              <>
                None. The original has no open licence, so this copy stays its
                authors' work. It is here, with small changes for this site
                (layout, links and pictures), so you can read it alongside the
                other guides
                {d.source && (
                  <>
                    ; the original is on <a href={d.source}>{host(d.source)}</a>
                  </>
                )}
                .
              </>
            ) : (
              <>
                {licenseText(d.license, d.source) ? (
                  <a href={licenseText(d.license, d.source)}>{d.license}</a>
                ) : (
                  d.license
                )}
                {d.source &&
                  ', moved here from the original with small changes for this site (layout, links and pictures)'}
                . This page is shared under the same licence.
              </>
            )}
          </Credit>
        )}
        {program && (
          <Credit icon={Award} name="Made for">
            <Link className="person" href={`/ysws/${program.slug}/`}>
              {iconOk(program.icon) && (
                <img
                  className="square"
                  src={program.icon}
                  alt=""
                  width="24"
                  height="24"
                  style={{ background: program.color }}
                />
              )}
              {program.name}
            </Link>
          </Credit>
        )}
        <Credit icon={GitBranch} name="Everyone who changed it">
          <a href={historyUrl(entry.filePath)}>See every edit on GitHub</a>
        </Credit>
      </dl>
    </section>
  )
}

function Finish({ entry, program }: { entry: Entry; program?: Program }) {
  // A running program with a submit page gets its own button; ended programs don't.
  const submit = program?.status === 'running' ? program.submit : undefined
  return (
    <aside
      className="finish not-content"
      aria-label="You finished the guide"
      data-pagefind-ignore=""
    >
      <Icon icon={PartyPopper} size={48} className="cheer" />
      <div className="say">
        <p className="big">You built it!</p>
        <p>
          {submit
            ? `Submit it to ${program!.name} on its site, then share it in #ship on the Hack Club Slack.`
            : 'Share what you made in the #ship channel on the Hack Club Slack.'}{' '}
          People there love seeing new projects.
        </p>
      </div>
      <div className="actions">
        {submit && (
          <a className="btn primary" href={submit}>
            {iconOk(program!.icon) && (
              <img
                className="plate"
                src={program!.icon}
                alt=""
                width="20"
                height="20"
                style={{ background: program!.color }}
              />
            )}
            Submit to {program!.name}
          </a>
        )}
        <a
          className={`btn${submit ? '' : ' primary'}`}
          href="https://hackclub.slack.com/messages/ship"
        >
          Share in #ship
        </a>
        <a className="btn" href={editUrl(entry.filePath)}>
          <Icon icon={Pencil} size={17} />
          Improve this guide
        </a>
      </div>
      {workshopName(entry.data.source) && (
        <ShareForm workshop={entry.data.title} />
      )}
    </aside>
  )
}

/** The guide before and after this one, in its YSWS program when it has one, else its topic: easiest first, then A to Z. */
async function Neighbours({ slug }: { slug: string }) {
  const levels = ['beginner', 'intermediate', 'advanced']
  const rank = (g: GuideCard) =>
    levels.includes(g.difficulty ?? '')
      ? levels.indexOf(g.difficulty ?? '')
      : levels.length
  const all = await getGuides()
  const here = all.find(g => g.slug === slug)
  if (!here) return null
  const list = all
    .filter(
      g =>
        (here.ysws ? g.ysws === here.ysws : g.topics[0] === here.topics[0]) &&
        g.type !== 'link'
    )
    .sort((a, b) => rank(a) - rank(b) || a.title.localeCompare(b.title))
  const i = list.indexOf(here)
  const [prev, next] = [list[i - 1], i < 0 ? undefined : list[i + 1]]
  const label = here.yswsName ?? here.topics[0] ?? ''
  if (!prev && !next) return null
  return (
    <nav
      className="pn not-content"
      aria-label={`Previous and next guides in ${label}`}
    >
      {prev && (
        <Link className="prev" href={`/${prev.slug}/`} rel="prev">
          <span className="k">Previous in {label}</span>
          <span className="t">{prev.title}</span>
        </Link>
      )}
      {next && (
        <Link className="next" href={`/${next.slug}/`} rel="next">
          <span className="k">Next in {label}</span>
          <span className="t">{next.title}</span>
        </Link>
      )}
    </nav>
  )
}

function WhatNext({ guides }: { guides: GuideCard[] }) {
  if (!guides.length) return null
  const level = (l?: string) => (l ? l[0].toUpperCase() + l.slice(1) : '')
  return (
    <section
      className="next not-content"
      aria-labelledby="next-title"
      data-pagefind-ignore=""
    >
      <h2 id="next-title">What to build next</h2>
      <ul>
        {guides.map(g => (
          <li key={g.slug}>
            <Link href={`/${g.slug}/`}>
              <span className="pic">
                <img
                  {...sized(g.cover, 384, '(max-width: 40rem) 40vw, 15rem')}
                  alt=""
                  loading="lazy"
                />
              </span>
              <span className="t">{g.title}</span>
              <span className="m">
                {[level(g.difficulty), g.time].filter(Boolean).join(' · ')}
                {g.program?.icon && (
                  <img
                    className="plate"
                    src={g.program.icon}
                    alt={g.program.name}
                    title={`A ${g.program.name} guide`}
                    style={{ background: g.program.color }}
                    loading="lazy"
                  />
                )}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
