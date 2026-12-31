'use client'
// A styled dropdown in place of the browser's own <select>, which can't be styled. Keyboard: arrows, Home and End
// move, Enter or Space picks, Escape or Tab closes. A long list (more than 8 choices) gets a search box at the top,
// which filters the choices as you type. On a phone it is a bottom sheet across the whole width.
import { useEffect, useId, useRef, useState } from 'react'
import { ChevronDown } from 'kubai-icons/line'
import { lockScroll } from '../../lib/sheet'
import { Icon } from '../Icon'
import { usePhone } from './usePhone'

export type Option = { value: string; label: string; group?: string }

type Props = {
  value: string
  onChange: (value: string) => void
  options: Option[]
  label: string
}

// The full name shows on hover only when the shown text is cut off, so short names get no tooltip.
const tip = (e: React.PointerEvent<HTMLElement>) => {
  const el =
    e.currentTarget.querySelector<HTMLElement>('.dd-name, .dd-cur') ??
    e.currentTarget
  el.title =
    el.scrollWidth > el.clientWidth ? (el.textContent?.trim() ?? '') : ''
}

export function Dropdown({ value, onChange, options, label }: Props) {
  const id = useId()
  const phone = usePhone()
  const canSearch = options.length > 8
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [marked, setMarked] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const find = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLUListElement>(null)

  const chosen = Math.max(
    0,
    options.findIndex(o => o.value === value)
  )
  const text = query.trim().toLowerCase()
  const visible = options
    .map((opt, i) => ({ opt, i }))
    .filter(r => !text || r.opt.label.toLowerCase().includes(text))
  // The highlight stays on a choice that is still shown after the search text changes.
  const active = visible.some(r => r.i === marked)
    ? marked
    : (visible[0]?.i ?? 0)

  const show = (on: boolean) => {
    setOpen(on)
    setQuery('')
    if (on) setMarked(chosen)
  }
  const close = () => {
    show(false)
    button.current?.focus()
  }
  const pick = (i: number) => {
    onChange(options[i].value)
    close()
  }
  // Move the highlight through the choices on show, wrapping at the ends.
  const step = (dir: number) => {
    if (!visible.length) return
    const at = visible.findIndex(r => r.i === active)
    setMarked(visible[(at + dir + visible.length) % visible.length].i)
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!open) {
      if (!['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) return
      e.preventDefault()
      return show(true)
    }
    if (e.key === 'Tab') return show(false)
    // While typing in the search box, letters, spaces and Home/End belong to the box, not the menu.
    if (
      e.target === find.current &&
      !['ArrowDown', 'ArrowUp', 'Enter', 'Escape'].includes(e.key)
    )
      return
    e.preventDefault()
    if (e.key === 'ArrowDown') step(1)
    else if (e.key === 'ArrowUp') step(-1)
    else if (e.key === 'Home' && visible.length) setMarked(visible[0].i)
    else if (e.key === 'End' && visible.length)
      setMarked(visible[visible.length - 1].i)
    else if ((e.key === 'Enter' || e.key === ' ') && visible.length)
      pick(active)
    else if (e.key === 'Escape') {
      e.nativeEvent.stopImmediatePropagation() // only this menu closes, not the filter sheet it may sit in
      close()
    }
  }

  useEffect(() => {
    if (!open) return
    // On a phone the search box waits for a tap, so the keyboard doesn't cover the sheet as it opens.
    if (canSearch && !phone) find.current?.focus()
    else list.current?.focus({ preventScroll: true })
    const outside = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', outside)
    const unlock = phone ? lockScroll() : undefined
    return () => {
      document.removeEventListener('pointerdown', outside)
      unlock?.()
    }
  }, [open, phone, canSearch])

  useEffect(() => {
    if (open)
      document
        .getElementById(`${id}-${active}`)
        ?.scrollIntoView({ block: 'nearest' })
  }, [open, active, id])

  const name = label.toLowerCase()
  return (
    <div className="dd" ref={root} onKeyDown={onKeyDown}>
      <button
        ref={button}
        type="button"
        className="dd-btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${label}: ${options[chosen]?.label ?? ''}`}
        onPointerEnter={tip}
        onClick={() => show(!open)}
      >
        <span className="dd-cur">{options[chosen]?.label ?? ''}</span>
        <Icon icon={ChevronDown} size={16} strokeWidth={2.2} />
      </button>
      {open && (
        <>
          {phone && <div className="dd-scrim" onClick={close} />}
          <div className={`dd-list${phone ? ' dd-sheet' : ''}`}>
            {phone && (
              <div className="dd-sheet-head">
                <span className="dd-handle" aria-hidden="true" />
                <span className="dd-sheet-title">{label}</span>
                <button
                  type="button"
                  className="dd-sheet-close"
                  aria-label={`Close ${name}`}
                  onClick={close}
                >
                  ✕
                </button>
              </div>
            )}
            {canSearch && (
              <input
                ref={find}
                value={query}
                onChange={e => setQuery(e.target.value)}
                className="dd-find"
                type="search"
                autoComplete="off"
                placeholder={`Search ${name}`}
                aria-label={`Search ${name}`}
                aria-controls={`${id}-list`}
              />
            )}
            <ul
              className="dd-opts"
              ref={list}
              id={`${id}-list`}
              role="listbox"
              aria-label={label}
              tabIndex={-1}
              aria-activedescendant={`${id}-${active}`}
            >
              {visible.map(({ opt, i }, n) => (
                <Choice
                  key={opt.value}
                  head={
                    !text &&
                    opt.group &&
                    opt.group !== visible[n - 1]?.opt.group
                      ? opt.group
                      : undefined
                  }
                >
                  <li
                    role="option"
                    id={`${id}-${i}`}
                    aria-selected={opt.value === value}
                    className={
                      [opt.value === value && 'on', i === active && 'act']
                        .filter(Boolean)
                        .join(' ') || undefined
                    }
                    onPointerEnter={tip}
                    onPointerMove={() => setMarked(i)}
                    onClick={() => pick(i)}
                  >
                    <span className="dd-name">{opt.label}</span>
                    {opt.value === value && (
                      <span className="dd-tick" aria-hidden="true">
                        ✓
                      </span>
                    )}
                  </li>
                </Choice>
              ))}
              {!visible.length && (
                <li role="presentation" className="dd-grp nomatch">
                  No match
                </li>
              )}
            </ul>
          </div>
        </>
      )}
    </div>
  )
}

/** One choice, with a heading before the first of each group (the program list has three). */
const Choice = ({
  head,
  children
}: {
  head?: string
  children: React.ReactNode
}) => (
  <>
    {head && (
      <li role="presentation" className="dd-grp">
        {head}
      </li>
    )}
    {children}
  </>
)
