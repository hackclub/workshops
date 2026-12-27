// The pictures inside a page's text, finished once, at build time. (src/lib/images.ts also runs in the browser; this
// file reads from the disk, so it doesn't.)
import { existsSync, readFileSync } from 'node:fs'
import { canResize, sized } from './images'

/** How big each picture on the CDN is, noted by scripts/measure-images.mjs. */
const SIZES = 'src/content/picture-sizes.json'
let sizes: Record<string, [width: number, height: number]> | undefined
const sizeOf = (src: string) =>
  (sizes ??= existsSync(SIZES) ? JSON.parse(readFileSync(SIZES, 'utf8')) : {})![
    src.replace('https://cdn.hackclub.com/', '')
  ]

const unesc = (s: string) =>
  s.replace(/&#x26;|&#38;|&amp;/g, '&').replace(/&#x22;|&quot;/g, '"')
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;')

const COLUMN = 736 // the width of a guide's text
const SMALL = 560

/** Finishes every picture in a page's HTML: smaller copies, its size so the text around it never jumps, and no loading before you scroll near it. */
export const responsiveImages = (html: string) =>
  html.replace(/<img\b[^>]*>/g, tag => {
    const raw = tag.match(/\ssrc="([^"]*)"/)?.[1]
    if (!raw) return tag
    const src = unesc(raw)
    let out = tag
    const add = (name: string, value: string | number) => {
      if (!new RegExp(`\\s${name}=`, 'i').test(out))
        out = out.replace(/^<img/, () => `<img ${name}="${value}"`)
    }
    const size = sizeOf(src)
    let shown = COLUMN
    if (size) {
      const [w, h] = size
      const asked =
        Number(/\swidth="(\d+)(?:px)?"/i.exec(tag)?.[1]) || undefined
      const tall =
        Number(/\sheight="(\d+)(?:px)?"/i.exec(tag)?.[1]) || undefined
      const width = asked ?? (tall ? Math.round((tall * w) / h) : w)
      shown = Math.min(width, COLUMN)
      if (!/\s(width|height)="[^"]*%"/i.test(tag)) {
        add('height', tall ?? Math.round((width * h) / w))
        add('width', width)
        // A picture much narrower than the text stays as big as it is, instead of being stretched until it blurs.
        if (!asked && !tall && w < SMALL)
          add('style', `max-width:min(100%,${w}px)`)
        else if (!asked && !tall) shown = COLUMN
      } else if (!/\sheight=/i.test(tag))
        add('style', `aspect-ratio:${w}/${h};height:auto`) // width="50%": keep its shape
    }
    if (!/\ssrcset=/i.test(tag) && canResize(src)) {
      const s = sized(
        src,
        shown,
        `(max-width: ${shown}px) 100vw, ${shown}px`,
        size?.[0]
      )
      if (s.srcSet)
        out = out.replace(
          /\ssrc="[^"]*"/,
          () =>
            ` src="${esc(s.src)}" srcset="${esc(s.srcSet!)}" sizes="${s.sizes}" data-full="${raw}"`
        )
    }
    add('decoding', 'async')
    add('loading', 'lazy')
    return out
  })
