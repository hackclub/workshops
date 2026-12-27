'use client'
// "On this page", beside the text on a wide screen and in a bar under the header on a narrow one. The heading you're
// reading is marked. Works out which one that is the way Starlight does (https://starlight.astro.build, MIT).
import { useEffect, useRef, useState } from 'react'
import type { TocItem } from '../lib/toc'

const HEADING = 'h1#_top, :where(h2, h3)[id]'

/** The heading an element sits under: the nearest one before it, or the page's title. */
function headingOf(el: Element | null): Element | null {
  while (el) {
    if (el.matches('.sl-markdown-content, main > *'))
      return document.getElementById('_top')
    if (el.matches(HEADING)) return el
    const inside = el.querySelector(HEADING)
    if (inside) return inside
    let before = el.previousElementSibling
    while (before?.lastElementChild) before = before.lastElementChild
    el = before ?? el.parentElement
  }
  return null
}

function useCurrent(items: TocItem[]) {
  const [current, setCurrent] = useState('')
  useEffect(() => {
    const slugs = new Set(
      items.flatMap(i => [i.slug, ...i.children.map(c => c.slug)])
    )
    const seen = (entries: IntersectionObserverEntry[]) => {
      for (const { isIntersecting, target } of entries) {
        const id = isIntersecting ? headingOf(target)?.id : undefined
        if (id && slugs.has(id)) return setCurrent(id)
      }
    }
    const watched = document.querySelectorAll(
      [
        `main :where(${HEADING})`,
        `main :where(${HEADING}, .sl-heading-wrapper) ~ *:not(:has(${HEADING}))`,
        `main .sl-markdown-content > *:not(:has(${HEADING}))`,
        `main > *:not(:has(${HEADING}))`
      ].join()
    )
    let observer: IntersectionObserver | undefined
    let timer = 0
    const observe = () => {
      // A thin line just under the header (and the bar under it, on a narrow screen).
      const height = (s: string) =>
        document.querySelector(s)?.getBoundingClientRect().height ?? 0
      const top = height('header') + height('.mobile-toc summary') + 32
      observer = new IntersectionObserver(seen, {
        rootMargin: `-${top}px 0% ${top + 53 - document.documentElement.clientHeight}px`
      })
      watched.forEach(el => observer!.observe(el))
    }
    const again = () => {
      observer?.disconnect()
      clearTimeout(timer)
      timer = window.setTimeout(observe, 200)
    }
    observe()
    window.addEventListener('resize', again)
    return () => {
      observer?.disconnect()
      clearTimeout(timer)
      window.removeEventListener('resize', again)
    }
  }, [items])
  return current
}

export function Toc({ items }: { items: TocItem[] }) {
  const current = useCurrent(items)
  const details = useRef<HTMLDetailsElement>(null)
  const text = items
    .flatMap(i => [i, ...i.children])
    .find(i => i.slug === current)?.text

  // The narrow screen's list closes on a tap outside it and on Escape.
  useEffect(() => {
    const close = () => {
      if (details.current) details.current.open = false
    }
    const onClick = (e: MouseEvent) => {
      if (!details.current?.contains(e.target as Node)) close()
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || !details.current?.open) return
      const inside = details.current.contains(document.activeElement)
      close()
      if (inside) details.current.querySelector('summary')?.focus()
    }
    window.addEventListener('click', onClick)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('click', onClick)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <aside className="right-sidebar-container print:hidden">
      <div className="right-sidebar">
        <div className="lg:sl-hidden">
          <div className="mobile-toc">
            <nav aria-labelledby="on-this-page--mobile">
              <details ref={details}>
                <summary id="on-this-page--mobile" className="sl-flex">
                  <span className="toggle sl-flex">
                    On this page
                    <svg
                      className="sl-icon caret"
                      style={
                        { '--sl-icon-size': '1rem' } as React.CSSProperties
                      }
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="m14.83 11.29-4.24-4.24a1 1 0 1 0-1.42 1.41L12.71 12l-3.54 3.54a1 1 0 0 0 0 1.41 1 1 0 0 0 .71.29 1 1 0 0 0 .71-.29l4.24-4.24a1 1 0 0 0 0-1.42Z" />
                    </svg>
                  </span>
                  <span className="display-current">{text}</span>
                </summary>
                <div
                  className="dropdown"
                  onClick={() => {
                    details.current!.open = false
                  }}
                >
                  <List items={items} current={current} mobile />
                </div>
              </details>
            </nav>
          </div>
        </div>
        <div className="right-sidebar-panel sl-hidden lg:sl-block">
          <div className="sl-container">
            <div className="toc">
              <nav aria-labelledby="on-this-page">
                <h2 id="on-this-page">On this page</h2>
                <List items={items} current={current} />
              </nav>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}

function List({
  items,
  current,
  mobile,
  depth = 0
}: {
  items: TocItem[]
  current: string
  mobile?: boolean
  depth?: number
}) {
  return (
    <ul
      className={mobile ? 'isMobile' : undefined}
      style={{ '--depth': depth } as React.CSSProperties}
    >
      {items.map((i, n) => (
        <li key={`${i.slug}-${n}`}>
          <a
            href={`#${i.slug}`}
            aria-current={i.slug === current ? 'true' : undefined}
          >
            <span>{i.text}</span>
          </a>
          {i.children.length > 0 && (
            <List
              items={i.children}
              current={current}
              mobile={mobile}
              depth={depth + 1}
            />
          )}
        </li>
      ))}
    </ul>
  )
}
