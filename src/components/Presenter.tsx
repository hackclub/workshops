'use client'
// The slides, PDF and video of a workshop, in one player above the guide. Someone running it for their club picks the
// part they are on, presses Present, and has the whole screen. Nothing from Figma, Google or YouTube loads until a
// button is pressed, so the page stays quick for everyone who only came to read.
//
// The links under the player are plain links, so they work before (and without) this script.
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import type { PDFDocumentProxy } from 'pdfjs-dist'
import { loadPdfJs } from '../scripts/media'

export type Lesson = {
  /** 0 is the workshop as a whole. */
  part: number
  title: string
  /** The address that shows the deck in a frame. Missing when its site doesn't allow that. */
  deck?: string
  pdf?: string
  video?: { frame: string } | { file: string }
  links: {
    label: string
    href: string
    icon: 'open' | 'copy' | 'pdf' | 'notes' | 'poster'
    download?: boolean
  }[]
}
type Kind = 'deck' | 'pdf' | 'video'

const NAMES: Record<Kind, string> = {
  deck: 'Slides',
  pdf: 'PDF',
  video: 'Video'
}
const START: Record<Kind, string> = {
  deck: 'Show the slides',
  pdf: 'Show the slides',
  video: 'Play the video'
}
const kindsOf = (l: Lesson) =>
  (['video', 'deck', 'pdf'] as Kind[]).filter(k => l[k])

type Props = {
  lessons: Lesson[]
  title: string
  cover: ReactNode
  icons: Record<
    Lesson['links'][number]['icon'] | 'present' | 'close' | 'prev' | 'next',
    ReactNode
  >
}

export function Presenter({ lessons, title, cover, icons }: Props) {
  const [at, setAt] = useState(0)
  const lesson = lessons[at]
  const kinds = kindsOf(lesson)
  const [picked, setPicked] = useState<Kind>(kinds[0])
  const kind = kinds.includes(picked) ? picked : kinds[0]
  const [open, setOpen] = useState(false)
  const [full, setFull] = useState(false)
  const stage = useRef<HTMLDivElement>(null)
  const section = useRef<HTMLElement>(null)
  const inParts = lessons.length > 1

  // "Slides for part 3" beside a heading in the text is a link to #slides-3.
  useEffect(() => {
    const go = () => {
      const part = /^#slides-(\d+)$/.exec(location.hash)?.[1]
      const i = part ? lessons.findIndex(l => l.part === Number(part)) : -1
      if (i < 0) return
      setAt(i)
      setPicked(lessons[i].deck ? 'deck' : 'pdf')
      section.current?.scrollIntoView({ block: 'start' })
    }
    go()
    window.addEventListener('hashchange', go)
    return () => window.removeEventListener('hashchange', go)
  }, [lessons])

  // Leaving full screen with Escape or the browser's own button.
  useEffect(() => {
    const sync = () => {
      if (!document.fullscreenElement) setFull(false)
    }
    document.addEventListener('fullscreenchange', sync)
    return () => document.removeEventListener('fullscreenchange', sync)
  }, [])

  const leave = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
    setFull(false)
  }, [])

  // iPhones can't give a page the whole screen, so there the player covers the page instead.
  useEffect(() => {
    if (!full) return
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') leave()
    }
    document.addEventListener('keydown', key)
    document.documentElement.classList.add('presenting')
    return () => {
      document.removeEventListener('keydown', key)
      document.documentElement.classList.remove('presenting')
    }
  }, [full, leave])

  const present = () => {
    setPicked(kind)
    setOpen(true)
    setFull(true)
    stage.current?.requestFullscreen?.().catch(() => {})
    stage.current?.focus()
  }

  const choose = (i: number) => {
    setAt(i)
    // So the same "Slides for part 3" link works again after looking at another part.
    if (/^#slides-/.test(location.hash))
      history.replaceState(null, '', location.pathname + location.search)
  }

  const name = inParts
    ? `${lesson.part ? `Part ${lesson.part}: ` : ''}${lesson.title}`
    : title
  return (
    <section
      className="presenter not-content"
      aria-label="Slides and video"
      id="slides"
      ref={section}
      data-pagefind-ignore=""
    >
      {inParts &&
        lessons.map(l => (
          <span key={l.part} id={`slides-${l.part}`} className="mark" />
        ))}
      {inParts && (
        <div className="parts" role="group" aria-label="Part of the workshop">
          {lessons.map((l, i) => (
            <button
              key={l.part}
              type="button"
              aria-pressed={i === at}
              onClick={() => choose(i)}
              title={l.title}
              aria-label={l.part ? `Part ${l.part}: ${l.title}` : 'Overview'}
            >
              {l.part ? (
                <>
                  <span className="word">Part </span>
                  {l.part}
                </>
              ) : (
                'Overview'
              )}
            </button>
          ))}
        </div>
      )}
      <div
        className={`stage${full ? ' full' : ''}${open ? ' open' : ''}`}
        ref={stage}
        tabIndex={-1}
      >
        {!open && (
          <button type="button" className="show" onClick={() => setOpen(true)}>
            <span className="art" aria-hidden="true">
              {cover}
            </span>
            <span className="call">
              <span className="play" aria-hidden="true" />
              {START[kind]}
              <span className="sr-only">: {name}</span>
            </span>
          </button>
        )}
        {open && kind === 'deck' && (
          <iframe
            key={lesson.deck}
            src={lesson.deck}
            title={`Slides: ${name}`}
            allow="fullscreen; clipboard-write"
            allowFullScreen
          />
        )}
        {open && kind === 'pdf' && (
          <PdfDeck
            key={lesson.pdf}
            url={lesson.pdf!}
            name={name}
            keys={full}
            icons={icons}
          />
        )}
        {open &&
          kind === 'video' &&
          ('file' in lesson.video! ? (
            <video
              key={lesson.video.file}
              src={lesson.video.file}
              controls
              autoPlay
              playsInline
            />
          ) : (
            <iframe
              key={lesson.video!.frame}
              src={lesson.video!.frame}
              title={`Video: ${name}`}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ))}
        {full && (
          <button type="button" className="leave" onClick={leave}>
            {icons.close}
            <span className="sr-only">Stop presenting</span>
          </button>
        )}
      </div>
      <div className="bar">
        {inParts && <p className="now">{name}</p>}
        {kinds.length > 1 && (
          <div className="kinds" role="group" aria-label="What to show">
            {kinds.map(k => (
              <button
                key={k}
                type="button"
                aria-pressed={k === kind}
                onClick={() => {
                  setPicked(k)
                  setOpen(true)
                }}
              >
                {NAMES[k]}
              </button>
            ))}
          </div>
        )}
        <button type="button" className="btn primary" onClick={present}>
          {icons.present}
          {kind === 'video' ? 'Full screen' : 'Present'}
        </button>
      </div>
      {lesson.links.length > 0 && (
        <ul className="links">
          {lesson.links.map(l => (
            <li key={l.label}>
              <a
                href={l.href}
                {...(l.download
                  ? { download: '' }
                  : { target: '_blank', rel: 'noopener' })}
              >
                {icons[l.icon]}
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

/** A PDF one page at a time, with a page count, buttons, the arrow keys and a swipe. */
function PdfDeck({
  url,
  name,
  keys,
  icons
}: {
  url: string
  name: string
  keys: boolean
  icons: Props['icons']
}) {
  const [doc, setDoc] = useState<PDFDocumentProxy>()
  const [failed, setFailed] = useState(false)
  const [page, setPage] = useState(1)
  const box = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const x0 = useRef<number>(undefined)
  const count = doc?.numPages ?? 0
  const turn = useCallback(
    (by: number) => setPage(p => Math.min(Math.max(p + by, 1), count || 1)),
    [count]
  )

  useEffect(() => {
    let gone = false
    let loaded: PDFDocumentProxy | undefined
    loadPdfJs()
      .then(pdfjs => pdfjs.getDocument({ url }).promise)
      .then(d => {
        loaded = d
        if (gone) d.loadingTask.destroy()
        else setDoc(d)
      })
      .catch(() => {
        if (!gone) setFailed(true)
      })
    return () => {
      gone = true
      loaded?.loadingTask.destroy()
    }
  }, [url])

  useEffect(() => {
    if (!doc || !box.current) return
    let task: { cancel(): void; promise: Promise<void> } | undefined
    let gone = false
    const draw = async () => {
      const p = await doc.getPage(page)
      const el = canvas.current,
        room = box.current
      if (gone || !el || !room?.clientWidth) return
      const base = p.getViewport({ scale: 1 })
      const fit = Math.min(
        room.clientWidth / base.width,
        room.clientHeight / base.height
      )
      const view = p.getViewport({
        scale: fit * Math.min(window.devicePixelRatio || 1, 2.5)
      })
      task?.cancel()
      el.width = Math.floor(view.width)
      el.height = Math.floor(view.height)
      el.style.width = `${base.width * fit}px`
      task = p.render({
        canvas: el,
        canvasContext: el.getContext('2d')!,
        viewport: view
      })
      await task.promise.catch(() => {}) // cancelled by the next page
    }
    const watch = new ResizeObserver(() => void draw().catch(() => {}))
    watch.observe(box.current)
    return () => {
      gone = true
      watch.disconnect()
      task?.cancel()
    }
  }, [doc, page])

  const key = useCallback(
    (e: KeyboardEvent | React.KeyboardEvent) => {
      const by = {
        ArrowRight: 1,
        PageDown: 1,
        ' ': 1,
        ArrowLeft: -1,
        PageUp: -1
      }[e.key]
      if (!by || (e.key === ' ' && e.target instanceof HTMLButtonElement))
        return
      e.preventDefault()
      turn(by)
    },
    [turn]
  )
  // While presenting, the keys (and a clicker, which sends Page Up and Page Down) work wherever the focus is.
  useEffect(() => {
    if (!keys) return
    document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
  }, [keys, key])

  if (failed)
    return (
      <p className="wait">
        The PDF didn't load.{' '}
        <a href={url} target="_blank" rel="noopener">
          Open it in a new tab
        </a>
        .
      </p>
    )
  return (
    <div
      className="pdf-deck"
      tabIndex={0}
      role="group"
      aria-label={`Slides: ${name}. Use the arrow keys to change the page.`}
      onKeyDown={keys ? undefined : key}
      onTouchStart={e => {
        x0.current = e.touches.length === 1 ? e.touches[0].clientX : undefined
      }}
      onTouchEnd={e => {
        const dx =
          x0.current === undefined
            ? 0
            : e.changedTouches[0].clientX - x0.current
        if (Math.abs(dx) > 50) turn(dx < 0 ? 1 : -1)
      }}
    >
      <div className="sheet" ref={box}>
        {doc ? (
          <canvas
            ref={canvas}
            role="img"
            aria-label={`Slide ${page} of ${count}`}
          />
        ) : (
          <p className="wait">Loading the PDF…</p>
        )}
      </div>
      {count > 0 && (
        <div className="turn">
          <button
            type="button"
            onClick={() => turn(-1)}
            disabled={page === 1}
            aria-label="Previous slide"
          >
            {icons.prev}
          </button>
          <span aria-live="polite">
            {page} / {count}
          </span>
          <button
            type="button"
            onClick={() => turn(1)}
            disabled={page === count}
            aria-label="Next slide"
          >
            {icons.next}
          </button>
        </div>
      )}
    </div>
  )
}
