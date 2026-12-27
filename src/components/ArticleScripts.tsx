'use client'
// Makes the parts of an article work that its HTML (src/lib/markdown.ts) can't do alone: the picture viewer, clips,
// videos, PDFs and 3D models, task lists you can tick, and tables that show they scroll. It also lets a link inside
// the text open like every other link on the site, without loading the whole page again.
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { setUpChecklist } from '../scripts/checklist'
import { setUpMedia } from '../scripts/media'
import { foldTopNotes, scrollHints } from '../scripts/phone'

export function ArticleScripts({ id }: { id: string }) {
  const router = useRouter()
  useEffect(() => {
    const body = document.querySelector<HTMLElement>('.sl-markdown-content')
    if (!body) return
    foldTopNotes()
    setUpChecklist()
    const stopHints = scrollHints()
    const stopMedia = setUpMedia(body)
    const follow = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      )
        return
      const a = (e.target as Element).closest('a')
      // Only pages of this site: not a file, not the API, not a # link on this page.
      if (
        !a ||
        a.target ||
        a.hasAttribute('download') ||
        a.origin !== location.origin ||
        !/^\/((guides|ysws|docs)\/.*)?$/.test(a.pathname)
      )
        return
      if (
        /\.\w+$/.test(a.pathname) ||
        (a.pathname === location.pathname && a.hash)
      )
        return
      e.preventDefault()
      router.push(a.pathname + a.search + a.hash)
    }
    body.addEventListener('click', follow)
    return () => {
      body.removeEventListener('click', follow)
      stopHints()
      stopMedia()
    }
  }, [id, router])
  return null
}
