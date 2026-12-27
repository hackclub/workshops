// Light, dark or system (the theme menu in the header, src/components/ThemeMenu.tsx).
// Where the browser has view transitions, the new theme spreads out in a circle from the menu. Elsewhere
// the colours cross-fade for a moment. Nothing moves for anyone who asks their system for less motion.
//
// The choice is kept in localStorage ("starlight-theme": "light", "dark", or empty for the system's setting; the name
// is from when the site ran on Starlight, so nobody's choice was lost). A small script in <head> (src/app/layout.tsx)
// puts it back before the page paints.

export type Theme = 'light' | 'dark'
export type Choice = Theme | 'auto'
const KEY = 'starlight-theme'
const matches = (query: string) => matchMedia(query).matches

export const currentTheme = (): Theme =>
  document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
export const currentChoice = (): Choice => {
  try {
    const saved = localStorage.getItem(KEY)
    return saved === 'light' || saved === 'dark' ? saved : 'auto'
  } catch {
    return 'auto'
  }
}
const resolve = (choice: Choice): Theme =>
  choice === 'auto'
    ? matches('(prefers-color-scheme: light)')
      ? 'light'
      : 'dark'
    : choice

const apply = (choice: Choice) => {
  document.documentElement.dataset.theme = resolve(choice)
  try {
    localStorage.setItem(KEY, choice === 'auto' ? '' : choice)
  } catch {
    // Private mode: the choice lasts for this visit only.
  }
  window.dispatchEvent(new Event('guides:theme'))
}

let switches = 0

export function setTheme(choice: Choice, from: Element) {
  const root = document.documentElement
  // Same colours (say, picking System while the system is dark and the site is dark): just save the choice.
  if (
    resolve(choice) === currentTheme() ||
    matches('(prefers-reduced-motion: reduce)')
  )
    return apply(choice)
  if (!('startViewTransition' in document)) {
    root.classList.add('theme-fade')
    apply(choice)
    setTimeout(() => root.classList.remove('theme-fade'), 400)
    return
  }
  const box = from.getBoundingClientRect()
  const x = box.left + box.width / 2
  const y = box.top + box.height / 2
  root.style.setProperty('--theme-x', `${x}px`)
  root.style.setProperty('--theme-y', `${y}px`)
  root.style.setProperty(
    '--theme-r',
    `${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px`
  )
  root.dataset.themeSwitching = ''
  const mine = ++switches
  const t = document.startViewTransition(() => apply(choice))
  // finished also settles when the browser skips the transition, so the flag always comes off, but only
  // once the latest switch is over: a quick second press keeps its reveal.
  const done = () => {
    if (mine === switches) delete root.dataset.themeSwitching
  }
  t.finished.then(done, done)
}

/** With System chosen, the site follows the system, also when the system changes while a page is open. */
export function followSystem() {
  const light = matchMedia('(prefers-color-scheme: light)')
  const follow = () => {
    if (currentChoice() === 'auto') apply('auto')
  }
  light.addEventListener('change', follow)
  return () => light.removeEventListener('change', follow)
}
