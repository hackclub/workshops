'use client'
// Folds the sidebar away on wide screens and brings it back. The choice is kept, and a small script in <head>
// (src/app/layout.tsx) puts it back before the page paints, so the sidebar never flashes open.
import { useEffect, useState } from 'react'
import { Sidebar } from 'kubai-icons/line'
import { Icon } from './Icon'

export function SidebarToggle() {
  const [hidden, setHidden] = useState(false)
  useEffect(
    () => setHidden(document.documentElement.dataset.sidebar === 'hidden'),
    []
  )
  const toggle = () => {
    const hide = !hidden
    setHidden(hide)
    if (hide) document.documentElement.dataset.sidebar = 'hidden'
    else delete document.documentElement.dataset.sidebar
    try {
      localStorage.setItem('guides:sidebar', hide ? 'hidden' : 'shown')
    } catch {
      // Private mode: the choice lasts for this visit only.
    }
  }
  const label = hidden ? 'Show the sidebar' : 'Hide the sidebar'
  return (
    <button
      type="button"
      className="fold"
      aria-controls="starlight__sidebar"
      aria-expanded={!hidden}
      title={label}
      onClick={toggle}
    >
      <Icon icon={Sidebar} size={22} strokeWidth={1.8} />
      <span className="sr-only">{label}</span>
    </button>
  )
}
