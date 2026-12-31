'use client'
// The sidebar, used only to move around: the logo on wide screens, then the lists (src/lib/sidebar.ts). It stays put
// while you go from page to page: the lists you opened stay open, and the page you're on is marked.
// On a phone it is a menu that covers the page.
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type { NavGroup, NavItem, NavLink } from '../lib/sidebar'

const SHORT = 5 // the same number as in src/lib/sidebar.ts
const isGroup = (i: NavItem): i is NavGroup => 'items' in i
const linksIn = (items: NavItem[]): string[] =>
  items.flatMap(i =>
    isGroup(i)
      ? [...linksIn(i.items), ...(i.rest ? [i.rest.href] : [])]
      : [i.href]
  )

/** The link to mark: the page you're on, or on the home page the link whose filters are all set. */
function currentLink(links: string[], path: string, search: string) {
  const here = new URLSearchParams(search)
  const parsed = links
    .map(href => ({ href, url: new URL(href, 'https://x') }))
    .filter(l => l.url.pathname === path)
  const filters = (l: (typeof parsed)[number]) => [...l.url.searchParams]
  return parsed
    .filter(l => filters(l).every(([k, v]) => here.get(k) === v))
    .sort((a, b) => filters(b).length - filters(a).length)[0]?.href
}

export function Sidebar({
  items,
  brand,
  footer,
  docs
}: {
  items: NavItem[]
  brand: ReactNode
  footer: ReactNode
  docs?: boolean
}) {
  const pathname = usePathname()
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`
  const [search, setSearch] = useState('')
  const pane = useRef<HTMLDivElement>(null)
  const links = useMemo(() => linksIn(items), [items])
  const current = currentLink(links, path, search)

  // The home page's filters live in the address (src/components/library/GuideLibrary.tsx says when they change).
  useEffect(() => {
    const read = () => setSearch(location.search)
    read()
    window.addEventListener('guides:urlchange', read)
    window.addEventListener('popstate', read)
    return () => {
      window.removeEventListener('guides:urlchange', read)
      window.removeEventListener('popstate', read)
    }
  }, [path])

  // On a phone the pane is a popover. Following a link closes it, and while it is open the page behind it can't be
  // reached with the keyboard.
  useEffect(() => {
    const el = pane.current!
    const wide = matchMedia('(min-width: 50em)')
    const set = () => {
      el.popover = wide.matches ? null : 'auto'
    }
    const trap = (e: Event) => {
      if (e.target !== el) return // a list inside it was opened or closed
      const open = (e as ToggleEvent).newState === 'open'
      document
        .querySelectorAll('.main-frame, .sl-skip-link')
        .forEach(x => x.toggleAttribute('inert', open))
    }
    set()
    wide.addEventListener('change', set)
    el.addEventListener('toggle', trap)
    return () => {
      wide.removeEventListener('change', set)
      el.removeEventListener('toggle', trap)
    }
  }, [])
  const close = (e: React.MouseEvent) => {
    if (
      (e.target as Element).closest('a') &&
      pane.current?.matches(':popover-open')
    )
      pane.current.hidePopover()
  }

  return (
    <nav className="sidebar print:hidden" aria-label="Main">
      <button
        type="button"
        popoverTarget="starlight__sidebar"
        className="sl-menu-button sl-flex md:sl-hidden print:hidden"
      >
        <svg
          className="sl-icon open-menu"
          viewBox="0 0 24 24"
          width="16"
          height="16"
          aria-hidden="true"
        />
        <svg
          className="sl-icon close-menu"
          viewBox="0 0 24 24"
          width="16"
          height="16"
          aria-hidden="true"
        />
        <span className="sr-only">Menu</span>
      </button>
      <div
        className="sidebar-pane"
        id="starlight__sidebar"
        ref={pane}
        popover="auto"
        onClick={close}
      >
        <div className="sidebar-content sl-flex">
          <div className="panel-brand">{brand}</div>
          <div data-sidebar-list data-docs={docs ? '' : undefined}>
            <List items={items} current={current} top />
          </div>
          {docs && (
            <Link className="docs-back" href="/">
              Back to the guides
            </Link>
          )}
          <div className="md:sl-hidden">{footer}</div>
        </div>
      </div>
    </nav>
  )
}

function List({
  items,
  current,
  top,
  rest
}: {
  items: NavItem[]
  current?: string
  top?: boolean
  rest?: NavGroup['rest']
}) {
  return (
    <ul className={top ? 'top-level' : undefined}>
      {items.map((item, i) =>
        isGroup(item) ? (
          <li key={item.label}>
            <Group group={item} current={current} />
          </li>
        ) : rest && i >= SHORT && item.href !== current ? null : (
          <li key={item.href}>
            <Item link={item} current={item.href === current} top={top} />
          </li>
        )
      )}
      {rest && (
        <li className="show-all">
          <Link
            href={rest.href}
            prefetch={false}
            aria-current={rest.href === current ? 'page' : undefined}
          >
            {rest.label}
          </Link>
        </li>
      )}
    </ul>
  )
}

function Item({
  link,
  current,
  top
}: {
  link: NavLink
  current: boolean
  top?: boolean
}) {
  return (
    <Link
      href={link.href}
      prefetch={false} // hundreds of links: the page is fetched when one is hovered, not all at once
      aria-current={current ? 'page' : undefined}
      className={
        [top && 'large', link.className].filter(Boolean).join(' ') || undefined
      }
      title={link.title}
      data-icon={link.icon ? '' : undefined}
      style={
        link.icon
          ? ({
              '--icon': `url("${link.icon}")`,
              '--plate': link.plate
            } as React.CSSProperties)
          : undefined
      }
      data-program={link.program}
      data-status={link.status}
    >
      <span>{link.label}</span>
    </Link>
  )
}

function Group({ group, current }: { group: NavGroup; current?: string }) {
  const holdsCurrent = useMemo(
    () => !!current && linksIn(group.items).includes(current),
    [group, current]
  )
  const [open, setOpen] = useState(!!group.open || holdsCurrent)
  // Arriving on a page opens the lists around it. Closing one afterwards stays your choice.
  const [seen, setSeen] = useState(current)
  // A list's links are made when it first opens: a page starts with the few lists you see, not hundreds of links.
  const [made, setMade] = useState(open)
  if (open && !made) setMade(true)
  const box = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    if (box.current?.open) setOpen(true)
  }, []) // opened before the page was ready
  if (seen !== current) {
    setSeen(current)
    if (holdsCurrent) setOpen(true)
  }

  const toggled = (e: React.ToggleEvent<HTMLDetailsElement>) => {
    const el = e.currentTarget
    if (e.target !== el) return
    setOpen(el.open)
    // In the phone menu, opening a topic folds the one that was open, so the menu stays one screen or so long
    // instead of growing with every topic you look in. Wider screens keep as many open as you like.
    if (el.open && group.tiles && matchMedia('(max-width: 49.99rem)').matches)
      el.parentElement?.parentElement
        ?.querySelectorAll<HTMLDetailsElement>(':scope > li > details[open]')
        .forEach(d => {
          if (d !== el) d.open = false
        })
  }

  return (
    <details ref={box} open={open} onToggle={toggled}>
      <summary>
        <span className="group-label">
          <span className="large">{group.label}</span>
        </span>
        {group.tiles && (
          <Link
            className="grid-link"
            href={group.tiles.href}
            title={group.tiles.title}
            aria-label={group.tiles.title}
            prefetch={false}
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
              <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
              <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
              <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
            </svg>
          </Link>
        )}
        <svg
          className="sl-icon caret"
          style={{ '--sl-icon-size': '1.25rem' } as React.CSSProperties}
          viewBox="0 0 24 24"
          aria-hidden="true"
        />
      </summary>
      {(made || open) && (
        <List items={group.items} current={current} rest={group.rest} />
      )}
    </details>
  )
}
