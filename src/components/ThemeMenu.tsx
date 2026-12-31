'use client'
// The theme menu. Closed, it is one round button showing the theme you're in. Open, it unfolds into a small menu:
// Light, Dark and System, each with its icon, a tick on your choice and a highlight that slides between rows.
// Picking one spreads the new theme out in a circle from the button (src/scripts/theme-transition.ts).
// Arrows move, Enter picks, Escape closes.
import { useEffect, useRef, useState } from 'react'
import { Check, Laptop, Moon, Sun } from 'kubai-icons/line'
import {
  currentChoice,
  setTheme,
  type Choice
} from '../scripts/theme-transition'
import { Icon } from './Icon'

const choices = [
  { value: 'light', name: 'Light', icon: Sun },
  { value: 'dark', name: 'Dark', icon: Moon },
  { value: 'auto', name: 'System', icon: Laptop }
] as const

export function ThemeMenu() {
  const [choice, setChoice] = useState<Choice>() // unknown on the server; the CSS then goes by the page's theme
  const [open, setOpen] = useState(false)
  const [up, setUp] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const glow = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const sync = () => setChoice(currentChoice())
    sync()
    window.addEventListener('guides:theme', sync) // the other menu (header or phone menu) or the system changed it
    const outside = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', outside)
    return () => {
      window.removeEventListener('guides:theme', sync)
      document.removeEventListener('pointerdown', outside)
    }
  }, [])

  const items = () => [
    ...root.current!.querySelectorAll<HTMLButtonElement>('[data-choice]')
  ]
  // The highlight slides to a row instead of jumping.
  const light = (row: HTMLElement) =>
    Object.assign(glow.current!.style, {
      opacity: '1',
      translate: `0 ${row.offsetTop}px`,
      height: `${row.offsetHeight}px`
    })
  const show = (focus: boolean) => {
    // Open upwards when there isn't room below (the theme menu also sits at the foot of the phone menu).
    setUp(trigger.current!.getBoundingClientRect().bottom + 190 > innerHeight)
    setOpen(true)
    requestAnimationFrame(() => {
      const on = items().find(x => x.dataset.choice === choice) ?? items()[0]
      light(on)
      if (focus) on.focus()
    })
  }
  const hide = (refocus = true) => {
    setOpen(false)
    glow.current!.style.opacity = '0'
    if (refocus) trigger.current?.focus()
  }
  const onKeyDown = (e: React.KeyboardEvent) => {
    const down = e.key === 'ArrowDown'
    if (down || e.key === 'ArrowUp') {
      e.preventDefault()
      if (!open || document.activeElement === trigger.current) return show(true)
      const all = items()
      const i = all.indexOf(document.activeElement as HTMLButtonElement)
      all[(i + (down ? 1 : all.length - 1)) % all.length].focus()
    } else if (e.key === 'Escape' && open) {
      e.preventDefault()
      hide()
    } else if (e.key === 'Tab' && open) hide(false)
  }

  const label = `Theme${choice ? `: ${choices.find(c => c.value === choice)!.name}` : ''}`
  return (
    <div
      className="tm"
      ref={root}
      data-open={open}
      data-up={up}
      data-choice={choice}
      onKeyDown={onKeyDown}
    >
      <button
        type="button"
        className="trigger"
        ref={trigger}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={label}
        title={label}
        onClick={() => (open ? hide() : show(false))}
      >
        {choices.map(c => (
          <span
            key={c.value}
            className="face"
            data-face={c.value}
            aria-hidden="true"
          >
            <Icon icon={c.icon} size={18} strokeWidth={2} />
          </span>
        ))}
      </button>
      <div className="menu" role="menu" aria-label="Theme">
        <span className="glow" aria-hidden="true" ref={glow} />
        {choices.map(c => (
          <button
            key={c.value}
            type="button"
            role="menuitemradio"
            className="item"
            data-choice={c.value}
            aria-checked={choice === c.value}
            onPointerMove={e => light(e.currentTarget)}
            onFocus={e => light(e.currentTarget)}
            onClick={() => {
              setTheme(c.value, trigger.current!)
              setTimeout(hide, 140)
            }}
          >
            <Icon icon={c.icon} size={17} strokeWidth={2} />
            <span>{c.name}</span>
            <span className="tick" aria-hidden="true">
              <Icon icon={Check} size={15} strokeWidth={2.4} />
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
