#!/usr/bin/env node
// Notes how big every picture on the CDN is, in src/content/picture-sizes.json. A page can then keep the right space
// free before a picture arrives, so the text doesn't jump while someone reads, and src/lib/images.ts asks only for
// copies the picture is big enough for. Reads just the start of each file, and only of pictures it doesn't know yet.
//   bun run measure-pictures
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import sharp from 'sharp'

const FILE = 'src/content/picture-sizes.json'
const PICTURE =
  /https:\/\/cdn\.hackclub\.com\/([0-9a-f-]{36}\/[^\s"'<>)\]\\]+\.(?:png|jpe?g|webp|avif|gif|svg))/gi

let known = {}
try {
  known = JSON.parse(readFileSync(FILE, 'utf8'))
} catch {
  /* the first run */
}

const used = new Set()
for (const file of readdirSync('src/content', { recursive: true }).filter(f =>
  /\.mdx?$/.test(f)
))
  for (const m of readFileSync(`src/content/${file}`, 'utf8').matchAll(PICTURE))
    used.add(m[1])
for (const [from, to] of Object.entries(
  JSON.parse(readFileSync('.cdn-manifest.json', 'utf8'))
))
  if (from.startsWith('youtube:') && typeof to === 'string')
    for (const m of to.matchAll(PICTURE)) used.add(m[1])

async function measure(name) {
  const bytes = /\.(svg|webp)$/i.test(name) ? 8_000_000 : 131_072 // these two are only read whole, and a photo's own notes can come before its size
  const res = await fetch(`https://cdn.hackclub.com/${name}`, {
    headers: { Range: `bytes=0-${bytes - 1}` },
    signal: AbortSignal.timeout(30_000)
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const start = Buffer.from(await res.arrayBuffer())
  if (start.toString('latin1', 0, 3) === 'GIF')
    return [start.readUInt16LE(6), start.readUInt16LE(8)]
  const {
    width,
    height,
    orientation = 1
  } = await sharp(start, { failOn: 'none' }).metadata()
  return orientation > 4 ? [height, width] : [width, height] // a phone photo stored on its side
}

const sizes = Object.fromEntries(
  [...used].filter(n => known[n]).map(n => [n, known[n]])
)
const todo = [...used].filter(n => !known[n])
const failed = []
const save = () => {
  const lines = Object.keys(sizes)
    .sort()
    .map(n => `  ${JSON.stringify(n)}: [${sizes[n]}]`)
  writeFileSync(FILE, `{\n${lines.join(',\n')}\n}\n`)
  return lines.length
}
const timer = setInterval(save, 15_000) // a long first run that is stopped goes on from here
await Promise.all(
  Array.from({ length: 24 }, async () => {
    for (let name; (name = todo.pop());) {
      for (let tries = 1; ; tries++) {
        try {
          sizes[name] = await measure(name)
          break
        } catch (e) {
          if (tries === 3) {
            failed.push(`${name}: ${e.message}`)
            break
          }
          await new Promise(r => setTimeout(r, 1000 * tries))
        }
      }
    }
  })
)
clearInterval(timer)
console.log(
  `${save()} pictures measured, ${failed.length} could not be:\n${failed.slice(0, 30).join('\n')}`
)
