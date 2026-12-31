'use client'
// The site's one search, in the header. Typing lists the guides and programs whose name, topic, language or tags match
// (instantly, best match first), then the guides that mention the words inside their text (Pagefind, an index that
// scripts/build-search.mjs makes after each build). With nothing typed it offers the quickest ways in: beginner
// guides and each topic. The list of guides and the index load when someone first opens it, so they cost a reader
// who doesn't search nothing.
//
// Ctrl K (Cmd K on a Mac) or "/" from anywhere puts you in it, arrows move, Enter opens, Escape clears and closes.
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode
} from 'react'
import { flushSync } from 'react-dom'
import { Search as Glass, X } from 'kubai-icons/line'
import {
  loadLibrary,
  wordsOf,
  type Card,
  type CardProgram,
  type Library
} from '../lib/library'
import { colorFor, sortTopics, topicLabel } from '../lib/topics'
import { Icon } from './Icon'

type Row = {
  href: string
  kind: string
  mark: ReactNode
  name: string
  where: ReactNode
  quote?: boolean
  elsewhere?: boolean
}
type Found = { url: string; excerpt: string; meta?: { title?: string } }
type Pagefind = {
  options: (o: object) => Promise<void>
  debouncedSearch: (
    q: string,
    o: object,
    ms: number
  ) => Promise<{ results: { data: () => Promise<Found> }[] } | null>
}

const status = {
  running: 'Running now',
  upcoming: 'Coming soon',
  ended: 'Ended'
} as const
const Dot = ({ c }: { c: string }) => (
  <span className="dot" style={{ '--c': c } as React.CSSProperties} />
)
const pathOf = (url: string) =>
  new URL(url, 'https://x').pathname.replace(/\/$/, '')

/** Each guide's words, read once: its title, then its topics, languages, tags and program, then its description. */
function readWords({ guides, programs }: Library) {
  const programName = new Map(programs.map(p => [p.slug, p.name]))
  return {
    programName,
    guides: guides.map(g => ({
      g,
      title: wordsOf(g.title),
      meta: wordsOf(
        [
          ...g.topics,
          ...g.topics.map(topicLabel),
          ...g.languages,
          ...g.tags,
          programName.get(g.ysws ?? '') ?? ''
        ].join(' ')
      ),
      desc: wordsOf(g.description)
    })),
    programs: programs
      .filter(p => p.guides > 0 || p.status !== 'ended')
      .map(p => ({ p, words: wordsOf(p.name) })),
    topics: sortTopics([...new Set(guides.flatMap(g => g.topics))]).map(t => ({
      t,
      n: guides.filter(g => g.topics.includes(t)).length
    }))
  }
}
type Words = ReturnType<typeof readWords>

/** How well one typed word matches a guide, lower is better, or -1 for none: the title first, then a topic, language, tag or program, then the description. */
function rank(x: Words['guides'][number], w: string) {
  if (x.title.includes(w)) return 0
  if (x.title.some(t => t.startsWith(w))) return 1
  if (x.meta.includes(w)) return 2
  if (x.meta.some(t => t.startsWith(w))) return 3
  if (x.desc.includes(w)) return 5
  if (x.desc.some(t => t.startsWith(w))) return 6
  return -1
}

let pagefind: Promise<Pagefind | null> | undefined
/** The full-text index. It is made after the build, so it isn't there in `bun run dev`; the name search still works. */
const loadPagefind = () =>
  (pagefind ??= (
    import(
      /* turbopackIgnore: true */ /* webpackIgnore: true */ `${'/pagefind/pagefind.js'}`
    ) as Promise<Pagefind>
  )
    .then(async pf => {
      await pf.options({ excerptLength: 14 })
      return pf
    })
    .catch(() => null))

export function Search() {
  const pathname = usePathname()
  const root = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const glow = useRef<HTMLSpanElement>(null)
  const [open, setOpen] = useState(false)
  const [mac, setMac] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const [words, setWords] = useState<Words>()
  const [inside, setInside] = useState<{ q: string; found: Found[] }>()

  const start = () => {
    setOpen(true)
    loadLibrary().then(
      l => setWords(now => now ?? readWords(l)),
      () => {}
    )
    void loadPagefind()
  }
  const close = () => {
    setOpen(false)
    input.current?.blur()
  }
  const clear = () => {
    setQuery('')
    setActive(0)
    close()
  }

  // Going to a page closes the search.
  const [page, setPage] = useState(pathname)
  if (page !== pathname) {
    setPage(pathname)
    setOpen(false)
  }

  useEffect(() => {
    document.documentElement.toggleAttribute('data-find-open', open)
  }, [open])

  useEffect(() => {
    setMac(/(Mac|iPhone|iPod|iPad)/i.test(navigator.platform))
    const outside = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    // Ctrl K or Cmd K anywhere, and "/" when you aren't typing somewhere else, jump into the bar.
    const jump = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      const typing =
        /INPUT|TEXTAREA|SELECT/.test(t.tagName) || t.isContentEditable
      const k = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k'
      if (!k && (e.key !== '/' || typing)) return
      e.preventDefault()
      if (k && document.activeElement === input.current) {
        setOpen(false)
        return input.current?.blur()
      }
      input.current?.focus()
      input.current?.select()
    }
    document.addEventListener('pointerdown', outside)
    window.addEventListener('keydown', jump)
    return () => {
      document.removeEventListener('pointerdown', outside)
      window.removeEventListener('keydown', jump)
    }
  }, [])

  /* ---------- What to list ---------- */

  const q = useDeferredValue(query.trim())
  const typed = wordsOf(q).length > 0

  // The guides that mention the words in their text.
  useEffect(() => {
    if (!open || !typed) return
    let stale = false
    ;(async () => {
      const pf = await loadPagefind()
      const result = pf ? await pf.debouncedSearch(q, {}, 120) : { results: [] }
      if (stale || !result) return
      const found = await Promise.all(
        result.results.slice(0, 8).map(r => r.data())
      )
      if (!stale) setInside({ q, found })
    })().catch(() => {
      if (!stale) setInside({ q, found: [] })
    })
    return () => {
      stale = true
    }
  }, [open, typed, q])

  const byName = useMemo(() => {
    if (!words || !typed) return { top: [], total: 0, programs: [] }
    const query = wordsOf(q)
    const hits = words.guides
      .map(x => ({ g: x.g, r: query.map(w => rank(x, w)) }))
      .filter(h => h.r.every(r => r >= 0))
      .map(h => ({ g: h.g, s: h.r.reduce<number>((a, b) => a + b, 0) }))
      .sort((a, b) => a.s - b.s || a.g.title.localeCompare(b.g.title))
    return {
      total: hits.length,
      top: hits.slice(0, 7).map(h => guideRow(h.g, words.programName)),
      programs: words.programs
        .filter(x => query.every(w => x.words.some(t => t.startsWith(w))))
        .slice(0, 3)
        .map(x => programRow(x.p))
    }
  }, [words, typed, q])

  const searching = inside?.q !== q
  const listed = new Set(byName.top.map(r => pathOf(r.href)))
  const deep: Row[] = searching
    ? []
    : inside!.found
        .filter(d => !listed.has(pathOf(d.url)))
        .slice(0, 5)
        .map(d => ({
          href: d.url,
          kind: 'text',
          mark: <span className="ring" />,
          name: d.meta?.title ?? d.url,
          quote: true,
          // Pagefind's excerpt is our own page text with the matched words in <mark>, already escaped.
          where: (
            <span
              className="where quote"
              dangerouslySetInnerHTML={{ __html: d.excerpt }}
            />
          )
        }))
  const ways: Row[] = [
    {
      href: '/?level=beginner',
      kind: 'start',
      mark: <Dot c="var(--hc-red)" />,
      name: 'Beginner guides',
      where: 'Never built anything? Start here'
    },
    {
      href: '/#guides',
      kind: 'start',
      mark: <Dot c="var(--g-muted)" />,
      name: words ? `All ${words.guides.length} guides` : 'All guides',
      where: 'Filter by topic, program, level and time'
    }
  ]
  const rows = typed ? [...byName.top, ...byName.programs, ...deep] : ways
  const at = Math.min(active, Math.max(0, rows.length - 1))

  /* ---------- Moving through it ---------- */

  // The highlight slides to its row instead of jumping, and keeps to it while the panel grows.
  useEffect(() => {
    const box = list.current!
    const place = () => {
      if (!glow.current) return // the page changed and took the bar with it
      const row = box.querySelector<HTMLElement>('a.row[data-active]')
      const { style } = glow.current
      style.opacity = row ? '1' : '0'
      if (!row) return
      style.translate = `0 ${box.offsetTop + row.offsetTop}px`
      style.height = `${row.offsetHeight}px`
    }
    place()
    const ro = new ResizeObserver(place)
    ro.observe(box)
    return () => ro.disconnect()
  })

  const move = (dir: number) => {
    const next = Math.max(0, Math.min(at + dir, rows.length - 1))
    setActive(next)
    document
      .getElementById(`find-row-${next}`)
      ?.scrollIntoView({ block: 'nearest' })
  }
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      move(e.key === 'ArrowDown' ? 1 : -1)
    } else if (e.key === 'Enter' && rows[at]) {
      e.preventDefault()
      document.getElementById(`find-row-${at}`)?.click()
    } else if (e.key === 'Escape') {
      e.preventDefault()
      clear()
    }
  }

  let n = -1
  const section = (label: string, items: Row[], extra = '') =>
    items.length > 0 && (
      <>
        <p className="label">{label}</p>
        {items.map(r => {
          const i = ++n
          const props = {
            role: 'option',
            id: `find-row-${i}`,
            className: `row${extra}`,
            'data-kind': r.kind,
            'data-active': i === at ? '' : undefined,
            'aria-selected': i === at,
            style: { '--i': i } as React.CSSProperties,
            onPointerMove: () => {
              if (i !== at) setActive(i)
            }
          }
          const inside = (
            <>
              {r.mark}
              <span className="txt">
                <span className="name">{r.name}</span>
                {r.quote ? r.where : <span className="where">{r.where}</span>}
              </span>
              {r.elsewhere && <span className="tag">Other site</span>}
            </>
          )
          return r.elsewhere ? (
            <a key={r.href} href={r.href} rel="noopener" {...props}>
              {inside}
            </a>
          ) : (
            <Link
              key={r.href}
              href={r.href}
              prefetch={false}
              onClick={close}
              {...props}
            >
              {inside}
            </Link>
          )
        })}
      </>
    )

  return (
    <div className="find" ref={root} data-state={open ? 'open' : 'closed'}>
      <div className="shell">
        <div className="bar">
          <button
            type="button"
            className="opener"
            aria-label="Search guides"
            onClick={() => {
              // On a phone the input isn't shown until the bar is open, so it has to open before it can take focus.
              flushSync(start)
              input.current?.focus()
            }}
          >
            <Icon icon={Glass} size={18} strokeWidth={2} />
          </button>
          <input
            ref={input}
            type="search"
            placeholder="Search guides"
            aria-label="Search guides"
            aria-keyshortcuts={mac ? 'Meta+K /' : 'Control+K /'}
            aria-controls="find-panel"
            aria-expanded={open}
            aria-autocomplete="list"
            role="combobox"
            autoComplete="off"
            spellCheck={false}
            aria-activedescendant={
              open && rows.length ? `find-row-${at}` : undefined
            }
            value={query}
            onChange={e => {
              setQuery(e.target.value)
              setActive(0)
              if (!open) start()
            }}
            onFocus={start}
            onKeyDown={onKeyDown}
          />
          <span className="keys" aria-hidden="true">
            <kbd>{mac ? '⌘' : 'Ctrl'}</kbd>
            <kbd>K</kbd>
          </span>
          <button
            type="button"
            className="close"
            aria-label="Close search"
            onClick={clear}
          >
            <Icon icon={X} size={18} strokeWidth={2} />
          </button>
        </div>
        <div className="panel" id="find-panel">
          <div className="inner">
            <div className="scroll">
              <span className="glow" aria-hidden="true" ref={glow} />
              <div role="listbox" aria-label="Search results" ref={list}>
                {!open && !query ? null : !typed ? (
                  <>
                    {section('Start here', ways)}
                    {words && (
                      <>
                        <p className="label">Topics</p>
                        <div
                          className="chips"
                          style={{ '--i': 2 } as React.CSSProperties}
                        >
                          {words.topics.map(({ t, n }) => (
                            <Link
                              key={t}
                              className="chip"
                              href={`/?topic=${encodeURIComponent(t)}#guides`}
                              prefetch={false}
                              onClick={close}
                              style={
                                { '--c': colorFor(t) } as React.CSSProperties
                              }
                            >
                              {topicLabel(t)} <span>{n}</span>
                            </Link>
                          ))}
                        </div>
                      </>
                    )}
                  </>
                ) : (
                  <>
                    {section(
                      byName.total === 1 ? '1 guide' : `${byName.total} guides`,
                      byName.top
                    )}
                    {byName.total > byName.top.length && (
                      <Link
                        className="more"
                        href={`/?q=${encodeURIComponent(q)}#guides`}
                        prefetch={false}
                        onClick={close}
                      >
                        See all {byName.total} matching guides
                      </Link>
                    )}
                    {section('Programs', byName.programs)}
                    {searching ? (
                      <p className="label wait">
                        Inside guides
                        <span className="dots">
                          <i />
                          <i />
                          <i />
                        </span>
                      </p>
                    ) : (
                      section('Inside guides', deep, ' deep')
                    )}
                    {!searching && words && !rows.length && (
                      <p className="none">
                        No guides match “{q}”. Try fewer words or another
                        spelling.
                      </p>
                    )}
                  </>
                )}
              </div>
            </div>
            <p className="foot" aria-hidden="true">
              <span>
                <kbd>↑</kbd>
                <kbd>↓</kbd> move
              </span>
              <span>
                <kbd>↵</kbd> open
              </span>
              <span>
                <kbd>esc</kbd> close
              </span>
            </p>
          </div>
        </div>
      </div>
      <div className="scrim" aria-hidden="true" onClick={close} />
    </div>
  )
}

const guideRow = (g: Card, programName: Map<string, string>): Row => ({
  href: g.href ?? `/${g.slug}/`,
  elsewhere: !!g.href,
  kind: 'guide',
  mark: <Dot c={colorFor(g.topics[0] ?? '')} />,
  name: g.title,
  where: [g.topics[0] && topicLabel(g.topics[0]), programName.get(g.ysws ?? '')]
    .filter(Boolean)
    .join(' · ')
})
const programRow = (p: CardProgram): Row => ({
  href: `/ysws/${p.slug}/`,
  kind: 'program',
  mark: p.icon ? (
    <span className="ic" style={{ '--plate': p.color } as React.CSSProperties}>
      <img src={p.icon} alt="" />
    </span>
  ) : (
    <Dot c={p.color} />
  ),
  name: p.name,
  where: `YSWS program · ${status[p.status]}`
})
