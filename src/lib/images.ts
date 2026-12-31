// Pictures, sized for the reader's screen. A guide's pictures sit on cdn.hackclub.com at the size someone's phone or
// screenshot tool made them, often several megabytes. Next.js makes smaller copies on demand and the browser picks
// the one that fits. The original stays one click away in the picture viewer (data-full).
//
// Left alone: animations and drawings (a .gif or .svg can't be resized this way) and pictures on other sites, which
// scripts/upload-images.mjs moves to the CDN sooner or later. next.config.ts allows only the CDN for the same reason.
import { getImageProps } from 'next/image'

export const canResize = (src: string) =>
  /^https:\/\/cdn\.hackclub\.com\/(?!rescue)[^?#]+\.(png|jpe?g|webp|avif)$/i.test(
    src
  )

/**
 * src, srcset and sizes for a picture shown up to `width` CSS pixels wide, or just its src when it can't be resized.
 * `own` is how wide the picture itself is, when that is known.
 */
export function sized(
  src: string,
  width: number,
  sizes: string,
  own = Infinity
): { src: string; srcSet?: string; sizes?: string } {
  if (!canResize(src)) return { src }
  const { props } = getImageProps({ src, alt: '', width, height: width, sizes })
  // Stop at the first copy that holds the whole picture. Next.js never enlarges one, so wider copies would be the same file.
  const copies = props.srcSet
    ?.split(', ')
    .filter(
      (copy, i, all) =>
        i === 0 || Number(/ (\d+)w$/.exec(all[i - 1])?.[1] ?? 0) < own
    )
  const last = copies?.at(-1)
  return {
    src:
      last && copies!.length < props.srcSet!.split(', ').length
        ? last.replace(/ \d+w$/, '')
        : props.src,
    srcSet: copies?.join(', '),
    sizes
  }
}
