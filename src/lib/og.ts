// The picture a chat app or social site shows when someone shares a page: 1200 x 630, the page's
// title in Phantom Sans on its topic's colour, the guide's drawn cover beside it, and Hack Club's flag.
// The title is set with the site's own font file (not a system font), so every build looks the same.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import path from 'node:path'
import sharp from 'sharp'
import { coverSvg, lookFor } from './covers'
import { publicFetch } from './public-fetch.mjs'

// One picture at a time and no cache: hundreds are made in a row during the build, so keep memory flat.
sharp.cache(false)
sharp.concurrency(1)

const W = 1200
const H = 630
const PAD = 72
const TEXT_W = 620
const FONTS = path.join(
  process.cwd(),
  'node_modules/@hackclub/css-base/dist/fonts'
)
// Phantom Sans only ships as .woff2, and the font library inside sharp's prebuilt package can't read .woff2
// on every system: on GitHub's Ubuntu builder it quietly fell back to a plain font, while a Fedora PC
// rendered it fine. So each font is unpacked to a plain .ttf once (with wawoff2) and cached.
const FONT_CACHE = path.join(process.cwd(), 'node_modules/.cache/og-fonts')
async function ttf(name: string) {
  const out = path.join(FONT_CACHE, `${name}.ttf`)
  try {
    await readFile(out)
    return out
  } catch {
    /* not unpacked yet */
  }
  const { default: wawoff2 } = await import('wawoff2')
  const font = await wawoff2.decompress(
    await readFile(path.join(FONTS, `${name}.woff2`))
  )
  await mkdir(FONT_CACHE, { recursive: true })
  await writeFile(out, font)
  return out
}
const BOLD = ttf('phantom-sans-700')
const MEDIUM = ttf('phantom-sans-500')
const FLAG = path.join(process.cwd(), 'src/assets/flag-standalone.svg')
const CACHE = path.join(process.cwd(), 'node_modules/.cache/og-thumbnails')

// A guide's own picture, cropped to the card (800 x 450) and kept as a data address for the SVG.
// Downloads are cached between builds. If the picture can't be read, the card falls back to the drawing.
async function thumbnailCard(url?: string) {
  if (!url || !/^(https:\/\/|\/[^/])/.test(url)) return null
  const key = path.join(
    CACHE,
    createHash('sha1').update(url).digest('hex') + '.png'
  )
  try {
    return `data:image/png;base64,${(await readFile(key)).toString('base64')}`
  } catch {
    /* not cached yet */
  }
  try {
    const input = url.startsWith('/')
      ? await readFile(path.join(process.cwd(), 'public', url))
      : Buffer.from(
          await (
            await publicFetch(url, {
              signal: AbortSignal.timeout(20_000)
            }).then(r => {
              if (!r.ok) throw new Error(`${r.status}`)
              return r
            })
          ).arrayBuffer()
        )
    const png = await sharp(input, { animated: false })
      .resize(800, 450, { fit: 'cover', position: 'attention' })
      .png()
      .toBuffer()
    await mkdir(CACHE, { recursive: true })
    await writeFile(key, png)
    return `data:image/png;base64,${png.toString('base64')}`
  } catch (e) {
    console.warn(
      `  share picture: couldn't read the thumbnail ${url} (${(e as Error).message}), using the drawing`
    )
    return null
  }
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Text as a transparent PNG, wrapped to a width. Returns the picture and its size.
async function text(
  markup: string,
  font: string,
  fontfilePromise: Promise<string>,
  width: number
) {
  const fontfile = await fontfilePromise
  const { data, info } = await sharp({
    text: {
      text: markup,
      font,
      fontfile,
      width,
      rgba: true,
      wrap: 'word',
      spacing: 0
    }
  })
    .png()
    .toBuffer({ resolveWithObject: true })
  return { data, width: info.width, height: info.height }
}

// The largest title size (64 down to 40) that fits in four lines and the space above the footer.
async function title(t: string) {
  for (const size of [64, 58, 52, 46, 40]) {
    const img = await text(
      `<span foreground="#ffffff">${esc(t)}</span>`,
      `Phantom Sans 0.8 Bold ${size}`,
      BOLD,
      TEXT_W
    )
    if (img.height <= Math.min(size * 1.3 * 4, 300)) return img
  }
  return text(
    `<span foreground="#ffffff">${esc(t.slice(0, 90))}...</span>`,
    'Phantom Sans 0.8 Bold 40',
    BOLD,
    TEXT_W
  )
}

export async function ogImage({
  id,
  title: t,
  topic,
  label,
  thumbnail
}: {
  id: string
  title: string
  topic: string
  label: string
  thumbnail?: string
}) {
  const look = lookFor(topic)
  // The card shows the guide's own thumbnail; a guide without one gets its drawn cover.
  const thumb = await thumbnailCard(thumbnail)
  const cover = thumb
    ? `<image href="${thumb}" width="800" height="450" preserveAspectRatio="xMidYMid slice"/>`
    : coverSvg(id, topic).replace('<svg ', '<svg x="0" y="0" ')
  // The background: the topic's deep colour, a soft dot pattern, and the picture as a large rounded card that
  // runs off the bottom right corner, its top edge tucked just under the end of the title.
  const bg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${look.deep}"/><stop offset="1" stop-color="#17171d"/></linearGradient>
<pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="#fff" opacity="0.08"/></pattern>
<clipPath id="card"><rect width="800" height="450" rx="44"/></clipPath>
</defs>
<rect width="${W}" height="${H}" fill="url(#bg)"/>
<rect width="${W}" height="${H}" fill="url(#dots)"/>
<g transform="translate(664 276) scale(0.76) rotate(4 400 225)">
<rect x="14" y="22" width="800" height="450" rx="44" fill="#000" opacity="0.28"/>
<g clip-path="url(#card)">${cover}</g>
</g>
</svg>`
  const pill = await text(
    `<span foreground="#ffffff" letter_spacing="2048">${esc(label.toUpperCase())}</span>`,
    'Phantom Sans 0.8 Bold 22',
    BOLD,
    600
  )
  const head = await title(t)
  const site = await text(
    '<span foreground="#ffffff">Hack Club Workshops</span>',
    'Phantom Sans 0.8 Medium 28',
    MEDIUM,
    500
  )
  const flag = await sharp(await readFile(FLAG))
    .resize({ height: 52 })
    .png()
    .toBuffer({ resolveWithObject: true })

  const x = PAD
  const pillBox = await sharp({
    create: {
      width: pill.width + 36,
      height: pill.height + 18,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 }
    }
  })
    .composite([
      {
        input: Buffer.from(
          `<svg xmlns="http://www.w3.org/2000/svg" width="${pill.width + 36}" height="${pill.height + 18}"><rect width="100%" height="100%" rx="${(pill.height + 18) / 2}" fill="${look.bg}"/></svg>`
        )
      },
      { input: pill.data, left: 18, top: 9 }
    ])
    .png()
    .toBuffer()
  const top = PAD + 4
  const titleTop = top + pill.height + 18 + 28
  const footY = H - PAD - flag.info.height
  return sharp(Buffer.from(bg))
    .composite([
      { input: pillBox, left: x, top },
      { input: head.data, left: x, top: titleTop },
      { input: flag.data, left: x, top: footY },
      {
        input: site.data,
        left: x + flag.info.width + 20,
        top: footY + Math.round((flag.info.height - site.height) / 2)
      }
    ])
    .jpeg({ quality: 86, mozjpeg: true })
    .toBuffer()
}
