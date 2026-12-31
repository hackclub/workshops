'use client'
// The home page's list of guides, and the same list on a program's page.
//
// The page arrives with the cards it shows at first. The other guides (/library.json) are fetched right after, so
// a filter finds them ready. Filters live in the address, so a filtered list can be shared as a link, and a link from
// the sidebar or a breadcrumb changes the list without loading the page again.
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  ViewTransition
} from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bot,
  ChevronDown,
  CircuitBoard,
  Code,
  Cpu,
  Cube,
  FlagTriangleRight,
  Gamepad,
  Globe,
  Hourglass,
  Live,
  Search,
  Sparkles,
  SquareTerminal,
  Toolbox,
  Users
} from 'kubai-icons/line'
import { sized } from '../../lib/images'
import {
  loadLibrary,
  type Card,
  type CardProgram,
  type Library
} from '../../lib/library'
import { lockScroll, PHONE } from '../../lib/sheet'
import { colorFor, topicLabel } from '../../lib/topics'
import { Icon } from '../Icon'
import { Dropdown, type Option } from './Dropdown'
import {
  choose,
  fromUrl,
  isFiltering,
  languageOptions,
  lengthOptions,
  levelName,
  levelOptions,
  NONE,
  programOptions,
  sectionOptions,
  settle,
  sortOptions,
  toUrl,
  type Filters
} from './filters'
import { usePhone } from './usePhone'

// One icon per topic, for the tabs. A topic not listed here gets the book.
const topicIcons = new Map(
  Object.entries({
    web: Globe,
    games: Gamepad,
    hardware: Cpu,
    cad: Cube,
    bots: Bot,
    terminal: SquareTerminal,
    ai: Sparkles,
    clubs: Users,
    software: Code,
    pcb: CircuitBoard,
    tools: Toolbox
  })
)
// On air while a program runs, a finish flag once it ends, an hourglass before it starts.
const statusOf = {
  running: { icon: Live, text: 'Running now' },
  upcoming: { icon: Hourglass, text: 'Coming soon' },
  ended: { icon: FlagTriangleRight, text: 'Ended' }
} as const

export type Row = { topic: string; count: number; items: Card[] }
type Props = {
  programs: CardProgram[]
  /** The home page: a few beginner guides, then a row of guides per topic. */
  starters?: Card[]
  rows?: Row[]
  total?: number
  sections?: Library['sections']
  /** A program's page: all of its guides, and nothing to fetch. */
  guides?: Card[]
  ysws?: string
}

const PAGE = 24 // a long list shows a page at a time
let lastOpened = '' // which card, as "row slug": a guide can be on the page twice, and only one picture can fly
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export function GuideLibrary({
  programs,
  starters = [],
  rows = [],
  total = 0,
  sections = {},
  guides: own,
  ysws: fixed = ''
}: Props) {
  const phone = usePhone()
  const none = useMemo<Filters>(() => ({ ...NONE, ysws: fixed }), [fixed])
  const [filters, setFilters] = useState(none)
  const [guides, setGuides] = useState(own)
  const [failed, setFailed] = useState(false)
  const [limit, setLimit] = useState(PAGE)
  // The card opened last. Its picture flies into the guide, and back into the same card when a link brings you home.
  const [opened, setOpened] = useState(lastOpened)
  const open = (place: string) => setOpened((lastOpened = place))
  const [sheet, setSheet] = useState(false) // on phones the filters fold away behind one button
  const filtersButton = useRef<HTMLButtonElement>(null)
  const toolbar = useRef<HTMLDivElement>(null)

  const topics = useMemo(() => rows.map(r => r.topic), [rows])
  const known = useMemo(
    () => ({ topics, guides, programs, sections }),
    [topics, guides, programs, sections]
  )
  const f = settle(filters, known)
  const set = (change: Partial<Filters>) => {
    const next = settle({ ...f, ...change }, known)
    setFilters(next)
    setLimit(PAGE)
    writeAddress(toUrl(next, fixed))
  }
  const filtering = isFiltering(f, fixed)
  const shown = useMemo(
    () => (guides && (filtering || own) ? choose(guides, programs, f) : []),
    [guides, programs, f, filtering, own]
  )
  const programOf = useMemo(
    () => new Map(programs.map(p => [p.slug, p])),
    [programs]
  )
  const languages = useMemo<Option[]>(
    () => languageOptions(guides ?? [], f.topic),
    [guides, f.topic]
  )
  const parts = sectionOptions(sections, f.topic)

  const load = useCallback(() => {
    setFailed(false)
    loadLibrary().then(
      l => setGuides(l.guides),
      () => setFailed(true)
    )
  }, [])
  useEffect(() => {
    if (!own) load()
  }, [own, load])

  /* ---------- The address ---------- */

  const read = useCallback((search: string) => {
    // A change of our own comes back here too, and a quick typist is already ahead of it: only the newest address counts.
    if (
      new URLSearchParams(search).toString() !==
      new URLSearchParams(location.search).toString()
    )
      return
    setFilters(now => {
      const asked = fromUrl(search, known, fixed)
      return toUrl(asked, fixed) === toUrl(now, fixed) ? now : asked
    })
    setLimit(PAGE)
    window.dispatchEvent(new Event('guides:urlchange'))
    // A filtered link on a phone opens at the list it asked for rather than at the intro above it.
    if (search && !fixed && !location.hash && matchMedia(PHONE).matches)
      requestAnimationFrame(() => toList('instant'))
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the address decides, not a list that arrives later
  }, [])

  /* ---------- Moving around ---------- */

  const pickTopic = (topic: string) => {
    set({ topic })
    // Picking a topic from the sticky strip, far down the list, starts the new list from its top.
    if (phone) requestAnimationFrame(() => toList('smooth'))
  }
  const closeSheet = () => {
    setSheet(false)
    if (phone) filtersButton.current?.focus({ preventScroll: true })
  }
  const showResults = () => {
    closeSheet()
    requestAnimationFrame(() => toList('smooth'))
  }

  // The phone's filter sheet stops the page scrolling behind it, closes on Escape, and hands focus back to its button.
  const sheetOpen = phone && sheet
  useEffect(() => {
    if (!sheetOpen) return
    const unlock = lockScroll()
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setSheet(false)
      filtersButton.current?.focus({ preventScroll: true })
    }
    window.addEventListener('keydown', onKey)
    toolbar.current?.focus({ preventScroll: true })
    return () => {
      unlock()
      window.removeEventListener('keydown', onKey)
    }
  }, [sheetOpen])

  // How many of the folded filters are set, shown on the phone's Filters button so one isn't forgotten.
  const active = [
    f.section,
    !fixed && f.ysws,
    f.language,
    f.level,
    f.length,
    f.sort !== 'az'
  ].filter(Boolean).length
  const count = (n: number) => (n === 1 ? '1 guide' : `${n} guides`)
  const picked = fixed ? undefined : programOf.get(f.ysws)
  const cards = (list: Card[], row = '') =>
    list.map(g => {
      const place = `${row} ${g.slug}`
      return (
        <li key={g.slug}>
          <GuideCardLink
            g={g}
            program={fixed ? undefined : programOf.get(g.ysws ?? '')}
            flies={opened === place}
            onOpen={() => open(place)}
          />
        </li>
      )
    })
  const waiting = !guides && filtering

  return (
    <div
      className={`library not-content${fixed ? ' program' : ''}`}
      id="guides"
    >
      <Suspense fallback={null}>
        <Address onChange={read} />
      </Suspense>

      {/* On the home page the header's search (Ctrl K) does this job, so the box shows only on a program's page. */}
      {fixed && (
        <label className="search">
          <span className="sr-only">Search guides</span>
          <Icon icon={Search} size={19} />
          <input
            type="search"
            placeholder="Search these guides"
            value={f.q}
            onChange={e => set({ q: e.target.value })}
          />
        </label>
      )}

      {!filtering && !fixed && starters.length > 0 && (
        <section aria-labelledby="start-here">
          <h2 id="start-here">Never built anything? Start here</h2>
          <ul className="starters">
            {starters.map(g => (
              <li key={g.slug}>
                <Link
                  className="starter"
                  href={`/${g.slug}/`}
                  prefetch={false}
                  onClick={() => open(`start ${g.slug}`)}
                >
                  <Picture g={g} eager flies={opened === `start ${g.slug}`} />
                  <span className="title">{g.title}</span>
                  <span className="desc">{g.description}</span>
                  <Facts g={g} program={programOf.get(g.ysws ?? '')} />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="all" aria-labelledby="all-guides">
        <div className="all-head">
          <h2 id="all-guides">
            {waiting
              ? 'Finding guides'
              : filtering
                ? `${count(shown.length)} found`
                : fixed
                  ? count(shown.length)
                  : 'All guides'}
          </h2>
          {filtering && (
            <button type="button" className="reset" onClick={() => set(none)}>
              Clear filters
            </button>
          )}
        </div>

        {/* On a phone this strip sticks under the header: the topic tabs and one Filters button, so a filter is one
            tap away anywhere in the list. On wider screens it adds no box of its own. */}
        <div className={`strip${fixed || rows.length <= 1 ? ' solo' : ''}`}>
          {!fixed && rows.length > 1 && (
            <Tabs
              rows={rows}
              total={total}
              topic={f.topic}
              onPick={pickTopic}
            />
          )}
          <button
            type="button"
            className="filters-toggle"
            ref={filtersButton}
            aria-expanded={sheet}
            aria-controls="guide-filters"
            onClick={() => setSheet(!sheet)}
          >
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
              <circle cx="16" cy="7" r="2" />
              <circle cx="10" cy="17" r="2" />
            </svg>
            Filters
            {active > 0 && (
              <span className="nf">
                <span className="sr-only">, </span>
                {active}
                <span className="sr-only"> set</span>
              </span>
            )}
          </button>
        </div>

        {sheetOpen && <div className="sheet-scrim" onClick={closeSheet} />}
        <div
          className={`toolbar${sheet ? ' open' : ''}`}
          id="guide-filters"
          ref={toolbar}
          role={phone ? 'dialog' : undefined}
          aria-modal={sheetOpen || undefined}
          aria-labelledby={phone ? 'filters-title' : undefined}
          tabIndex={phone ? -1 : undefined}
        >
          {phone && (
            <div className="sheet-head">
              <span className="handle" aria-hidden="true" />
              <h3 id="filters-title">Filters</h3>
              <button
                type="button"
                className="sheet-close"
                aria-label="Close filters"
                onClick={closeSheet}
              >
                ✕
              </button>
            </div>
          )}
          {!fixed && parts.length > 0 && (
            <Field
              label="Section"
              wide
              phone={phone}
              options={parts}
              value={f.section}
              onChange={section => set({ section })}
            />
          )}
          {!fixed && (
            <Field
              label="Program"
              wide
              phone={phone}
              options={programOptions(programs)}
              value={f.ysws}
              onChange={ysws => set({ ysws })}
            />
          )}
          {(languages.length > 1 || !guides) && (
            <Field
              label="Language"
              phone={phone}
              options={languages}
              value={f.language}
              onChange={language => set({ language })}
            />
          )}
          <Field
            label="Level"
            phone={phone}
            options={levelOptions}
            value={f.level}
            onChange={level => set({ level })}
          />
          <Field
            label="Time"
            phone={phone}
            options={lengthOptions}
            value={f.length}
            onChange={length => set({ length })}
          />
          <Field
            label="Sort"
            phone={phone}
            options={sortOptions}
            value={f.sort}
            start="az"
            onChange={sort => set({ sort })}
          />
          {phone && (
            <div className="sheet-foot">
              <button
                type="button"
                className="sheet-clear"
                disabled={!active}
                onClick={() => set({ ...none, q: f.q, topic: f.topic })}
              >
                Clear
              </button>
              <button type="button" className="sheet-go" onClick={showResults}>
                Show {count(filtering || fixed ? shown.length : total)}
              </button>
            </div>
          )}
        </div>

        {picked && <ProgramLink p={picked} />}

        {!filtering && !fixed ? (
          rows.map(r => (
            <div
              className="topic-row"
              key={r.topic}
              style={{ '--c': colorFor(r.topic) } as React.CSSProperties}
            >
              <div className="topic-head">
                <h3>
                  {topicLabel(r.topic)} <span className="n">{r.count}</span>
                </h3>
                <button
                  type="button"
                  className="see-all"
                  onClick={() => pickTopic(r.topic)}
                >
                  See all {r.count}{' '}
                  <Icon icon={ArrowRight} size={15} strokeWidth={2.2} />
                </button>
              </div>
              <ul className="cards">
                {cards(r.items, r.topic)}
                {phone && r.count > r.items.length && (
                  <li className="rest">
                    <button
                      type="button"
                      className="see-tile"
                      onClick={() => pickTopic(r.topic)}
                    >
                      See all {r.count}
                      <Icon icon={ArrowRight} size={18} strokeWidth={2.2} />
                    </button>
                  </li>
                )}
              </ul>
            </div>
          ))
        ) : shown.length ? (
          <>
            <ul className="cards">{cards(shown.slice(0, limit))}</ul>
            {shown.length > limit && (
              <button
                type="button"
                className="more"
                onClick={() => setLimit(limit + PAGE)}
              >
                Show {Math.min(PAGE, shown.length - limit)} more{' '}
                <span className="n">{shown.length - limit} left</span>
                <Icon icon={ChevronDown} size={17} strokeWidth={2.2} />
              </button>
            )}
          </>
        ) : waiting ? (
          failed && (
            <div className="empty">
              <p>
                The list of guides didn’t load.{' '}
                <button type="button" className="reset" onClick={load}>
                  Try again
                </button>
              </p>
            </div>
          )
        ) : (
          <div className="empty">
            <p>No guide matches these filters yet.</p>
            <p>
              <Link href="/docs/write/">Write the first one</Link> or{' '}
              <button type="button" className="reset" onClick={() => set(none)}>
                clear the filters
              </button>
              .
            </p>
          </div>
        )}
      </section>
    </div>
  )
}

/** Tells the list when the address changes. On its own, because only this part has to wait for the browser. */
function Address({ onChange }: { onChange: (search: string) => void }) {
  const search = useSearchParams().toString()
  useEffect(() => onChange(search), [search, onChange])
  return null
}

/** Puts the filters in the address, and tells the sidebar, which marks the link that matches (src/components/Sidebar.tsx). */
function writeAddress(query: string) {
  try {
    history.replaceState(null, '', query ? `?${query}` : location.pathname)
  } catch {
    /* Safari allows 100 changes in 10 seconds: the next one catches up */
  }
  window.dispatchEvent(new Event('guides:urlchange'))
}

/** Bring the list's heading to the top, just under the fixed header, when it has scrolled away. */
function toList(behavior: ScrollBehavior) {
  const top = document.getElementById('all-guides')?.getBoundingClientRect().top
  if (top === undefined) return
  const nav =
    document.querySelector('header.header')?.getBoundingClientRect().height ??
    60
  if (top < 0 || behavior === 'instant')
    scrollTo({
      top: scrollY + top - nav - 12,
      behavior: calm() ? 'instant' : behavior
    })
}

/** The topic tabs stay on one line. Arrows scroll them, and each works only when there is more to scroll to. */
function Tabs({
  rows,
  total,
  topic,
  onPick
}: {
  rows: Row[]
  total: number
  topic: string
  onPick: (topic: string) => void
}) {
  const box = useRef<HTMLDivElement>(null)
  const [more, setMore] = useState({ back: false, forward: false })
  const sync = useCallback(() => {
    const el = box.current
    if (!el) return
    const next = {
      back: el.scrollLeft > 2,
      forward: el.scrollLeft + el.clientWidth < el.scrollWidth - 2
    }
    setMore(now =>
      now.back === next.back && now.forward === next.forward ? now : next
    )
  }, [])
  useEffect(() => {
    sync()
    const ro = new ResizeObserver(sync)
    ro.observe(box.current!)
    return () => ro.disconnect()
  }, [sync])

  // The topic you're on stays in view, also when a link opens on a topic far along the row. A tab already in full view
  // stays put, so the row doesn't jump under your finger.
  useEffect(() => {
    const el = box.current!
    const on = el.querySelector('button.on')?.getBoundingClientRect()
    const r = el.getBoundingClientRect()
    if (!on || (on.left >= r.left && on.right <= r.right)) return
    el.scrollTo({
      left: Math.max(
        0,
        el.scrollLeft + (on.left - r.left) - (r.width - on.width) / 2
      ),
      behavior: calm() ? 'auto' : 'smooth'
    })
  }, [topic])

  const scroll = (dir: number) =>
    box.current?.scrollBy({
      left: dir * 240,
      behavior: calm() ? 'auto' : 'smooth'
    })
  return (
    <div className="tabs-row">
      <button
        type="button"
        className="arrow"
        disabled={!more.back}
        aria-label="Scroll topics left"
        onClick={() => scroll(-1)}
      >
        ‹
      </button>
      <div
        className="tabs"
        role="group"
        aria-label="Topic"
        ref={box}
        onScroll={sync}
        style={
          {
            '--tab-c': topic ? colorFor(topic) : 'var(--g-ink)'
          } as React.CSSProperties
        }
        data-back={more.back || undefined}
        data-forward={more.forward || undefined}
      >
        <button
          type="button"
          className={topic ? undefined : 'on'}
          aria-pressed={!topic}
          onClick={() => onPick('')}
        >
          All <span className="n">{total}</span>
        </button>
        {rows.map(r => (
          <button
            key={r.topic}
            type="button"
            className={topic === r.topic ? 'on' : undefined}
            aria-pressed={topic === r.topic}
            style={{ '--c': colorFor(r.topic) } as React.CSSProperties}
            onClick={() => onPick(topic === r.topic ? '' : r.topic)}
          >
            <span className="ti" aria-hidden="true">
              <Icon
                icon={topicIcons.get(r.topic.toLowerCase()) ?? BookOpen}
                size={17}
                strokeWidth={2}
              />
            </span>
            {topicLabel(r.topic)} <span className="n">{r.count}</span>
          </button>
        ))}
      </div>
      <button
        type="button"
        className="arrow"
        disabled={!more.forward}
        aria-label="Scroll topics right"
        onClick={() => scroll(1)}
      >
        ›
      </button>
    </div>
  )
}

function Field({
  label,
  wide,
  phone,
  options,
  value,
  start = '',
  onChange
}: {
  label: string
  wide?: boolean
  phone: boolean
  options: Option[]
  value: string
  start?: string
  onChange: (v: string) => void
}) {
  const on = value !== start && (wide || phone)
  return (
    <div className={`field${wide ? ' program-pick' : ''}${on ? ' set' : ''}`}>
      {phone && <span className="fl">{label}</span>}
      <Dropdown
        label={label}
        options={options}
        value={value}
        onChange={onChange}
      />
    </div>
  )
}

function ProgramLink({ p }: { p: CardProgram }) {
  const status = statusOf[p.status]
  return (
    <Link
      className="picked"
      href={`/ysws/${p.slug}/`}
      data-status={p.status}
      prefetch={false}
    >
      {p.icon && <Plate p={p} />}
      <span className="pn">{p.name}</span>
      <span className="state">
        <Icon icon={status.icon} size={15} strokeWidth={2.2} />
        {status.text}
      </span>
      <span className="go">
        Program page <Icon icon={ArrowRight} size={15} strokeWidth={2.2} />
      </span>
    </Link>
  )
}

const Plate = ({ p }: { p: CardProgram }) => (
  <span className="ic" style={{ '--plate': p.color } as React.CSSProperties}>
    <img src={p.icon} alt="" loading="lazy" />
  </span>
)

/** A guide with no picture of its own shows a drawn cover in its topic's color. */
const Picture = ({
  g,
  eager,
  flies
}: {
  g: Card
  eager?: boolean
  flies?: boolean
}) => {
  const img = (
    <img
      className={`pic${g.drawn ? ' drawn' : ''}`}
      {...sized(g.cover, 384, '(max-width: 40rem) 72vw, 24rem')}
      alt=""
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
  return flies ? (
    <ViewTransition name={`cover-${g.slug}`} share="cover" default="none">
      {img}
    </ViewTransition>
  ) : (
    img
  )
}

/** One quiet line under a guide: level, time and the program it was made for. */
const Facts = ({ g, program }: { g: Card; program?: CardProgram }) => (
  <span className="sub">
    {[levelName(g.difficulty), g.time].filter(Boolean).map(x => (
      <span key={x}>{x}</span>
    ))}
    {program && (
      <span className="mark" title={`A ${program.name} guide`}>
        {program.icon && <Plate p={program} />}
        {program.name}
      </span>
    )}
  </span>
)

function GuideCardLink({
  g,
  program,
  flies,
  onOpen
}: {
  g: Card
  program?: CardProgram
  flies: boolean
  onOpen: () => void
}) {
  const inside = (
    <>
      <Picture g={g} flies={flies} />
      <span className="title">
        {g.title}
        {g.href && (
          <>
            <span className="ext" aria-hidden="true">
              <Icon icon={ArrowUpRight} size={15} strokeWidth={2.2} />
            </span>
            <span className="sr-only"> (opens another site)</span>
          </>
        )}
      </span>
      <span className="desc">{g.description}</span>
      <Facts g={g} program={program} />
    </>
  )
  return g.href ? (
    <a className="card" href={g.href} rel="noopener">
      {inside}
    </a>
  ) : (
    <Link
      className="card"
      href={`/${g.slug}/`}
      prefetch={false}
      onClick={onOpen}
    >
      {inside}
    </Link>
  )
}
