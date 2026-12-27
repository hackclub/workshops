'use client'
// The small things that belong to the whole site and start once: the easter eggs, the phone's "Back to top" button,
// links to the JSON API opening in a new tab, and following the system's light or dark setting.
import { useEffect } from 'react'
import { hideEggs } from '../scripts/eggs'
import { backToTop } from '../scripts/phone'
import { followSystem } from '../scripts/theme-transition'

export function SiteScripts() {
  useEffect(() => {
    hideEggs()
    if (!document.querySelector('.to-top')) backToTop()
    const stop = followSystem()
    const api = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      )
        return
      const a = (e.target as Element).closest?.<HTMLAnchorElement>(
        '.page-body a[href^="/api/"]'
      )
      if (!a) return
      e.preventDefault()
      window.open(a.href, '_blank', 'noopener')
    }
    document.addEventListener('click', api)
    return () => {
      stop()
      document.removeEventListener('click', api)
    }
  }, [])
  return null
}
