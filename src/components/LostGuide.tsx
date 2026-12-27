'use client'
// The 404 page's two finds: the page you may have meant (the address you typed, matched against the real ones by
// spelling), and a random guide. The address is only known in the browser, so both show up there.
import Link from 'next/link'
import { useEffect, useState, type ReactNode } from 'react'
import { loadLibrary } from '../lib/library'

type Page = { title: string; slug: string; href: string }

/** Plain edit distance, enough for a few typos. */
function distance(a: string, b: string) {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0]
    row[0] = i
    for (let j = 1; j <= b.length; j++) {
      const now = row[j]
      row[j] = Math.min(
        row[j] + 1,
        row[j - 1] + 1,
        prev + (a[i - 1] === b[j - 1] ? 0 : 1)
      )
      prev = now
    }
  }
  return row[b.length]
}

/** Compares with the whole slug and with each word in it, so "snak" finds "javascript-snake". */
function closest(asked: string, pages: Page[]) {
  const typed = asked
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  if (!typed) return
  const score = ({ slug }: Page) => {
    const words = [slug, ...slug.split('-')]
    return typed.length >= 3 && words.some(w => w.startsWith(typed))
      ? 0
      : Math.min(...words.map(w => distance(typed, w)))
  }
  const best = pages.map(p => ({ p, s: score(p) })).sort((a, b) => a.s - b.s)[0]
  // Short paths only match a near-exact spelling, so "nope" does not suggest "note".
  return best && best.s <= (typed.length >= 7 ? 2 : typed.length >= 5 ? 1 : 0)
    ? best.p
    : undefined
}

// A title that ends in an emoji keeps it on the same line as the word before it.
const together = (t: string) =>
  t.replace(
    /\s+(\p{Extended_Pictographic}[\p{Extended_Pictographic}\uFE0F\u200D]*)\s*$/u,
    '\u00a0$1'
  )

export function LostGuide({ children }: { children: ReactNode }) {
  const [asked, setAsked] = useState('')
  const [maybe, setMaybe] = useState<Page>()
  const [lost, setLost] = useState<Page>()
  useEffect(() => {
    const parts = location.pathname.split('/').filter(Boolean)
    let last = parts[parts.length - 1] ?? ''
    try {
      last = decodeURIComponent(last)
    } catch {
      /* a broken escape such as %E0%A4%A: keep the raw text */
    }
    setAsked(last)
    loadLibrary().then(
      ({ guides, programs }) => {
        const guidePages = guides.map(g => ({
          title: g.title,
          slug: g.slug.replace(/^guides\//, ''),
          href: `/${g.slug}/`
        }))
        const programPages = programs.map(p => ({
          title: p.name,
          slug: p.slug,
          href: `/ysws/${p.slug}/`
        }))
        // /ysws/<name> looks among the programs. A bare section such as /ysws/ has no close spelling worth offering.
        if (
          parts.length > 1 ||
          !['ysws', 'guides', 'docs'].includes(last.toLowerCase())
        )
          setMaybe(
            closest(last, parts[0] === 'ysws' ? programPages : guidePages)
          )
        setLost(guidePages[Math.floor(Math.random() * guidePages.length)])
      },
      () => {}
    )
  }, [])

  return (
    <>
      <p className="term" aria-live="polite">
        <span className="prompt">$</span> open{' '}
        <span className="asked">{asked ? `/${asked}` : 'this page'}</span>
      </p>
      <p className="lede">
        No guide lives here. Every guide is still where you left it.
      </p>
      {maybe && (
        <div className="maybe">
          <p className="maybe-label">Did you mean</p>
          <Link className="maybe-link" href={maybe.href}>
            {together(maybe.title)}
          </Link>
        </div>
      )}
      {children}
      {lost && (
        <aside className="lost">
          <p className="lost-label">A lost guide, found instead</p>
          <Link className="lost-link" href={lost.href}>
            {together(lost.title)}
          </Link>
        </aside>
      )}
    </>
  )
}
