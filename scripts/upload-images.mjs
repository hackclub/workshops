#!/usr/bin/env node
// Uploads guide images to the Hack Club CDN and rewrites the links in the guides.
//
// Usage:
//   CDN_API_KEY=sk_cdn_... node scripts/upload-images.mjs            # upload + rewrite
//   node scripts/upload-images.mjs --dry-run                          # list what would change, no key needed
//   CDN_API_KEY=... node scripts/upload-images.mjs --remote           # also copy external image URLs to the CDN (the GitHub Action does this)
//   CDN_API_KEY=... node scripts/upload-images.mjs --keep-local       # don't delete a guide's local files after upload (files in public/ are never deleted)
//
// The key is only ever read from the CDN_API_KEY environment variable (or a GitHub Actions secret).
// Never commit it, never put it in a .env that git tracks.
//
// What it does:
//   1. Scans src/content/**/*.md(x) for images: ![alt](path), <img src="path">, and `thumbnail:` in frontmatter.
//      Also the slides, notes, posters and recordings of a workshop in the front matter (slides_pdf:, notes:, poster:,
//      video:) when they are files, and any Internet Archive copy of a picture, even in a code sample.
//   2. Local images (relative to the guide file) are uploaded in batches of up to 40 (POST /api/v4/uploads).
//   3. Pictures dragged into a GitHub issue or pull request (github.com/user-attachments/assets/...,
//      github.com/<owner>/<repo>/assets/... and user-images.githubusercontent.com links) are always moved,
//      with or without --remote: the script downloads each one from GitHub and uploads it like a local file.
//      So a contributor can paste the link GitHub gives them, and after merge it ends up on the CDN.
//   3b. With --remote, external images (and old cdn.hackclub.com/rescue?url=... links) are downloaded here, many
//      at once, and uploaded in batches. When a site won't answer us, the CDN is asked to fetch the picture
//      itself (POST /api/v4/upload_from_url).
//   3c. With --remote, the picture of each YouTube video (its poster) is copied too. No link changes for it: the site
//      looks it up in .cdn-manifest.json, under "youtube:<id>", so readers don't load anything from YouTube before play.
//   4. Each reference is rewritten to the returned https://cdn.hackclub.com/<id>/<filename> URL.
//   5. .cdn-manifest.json maps a file's sha256 (or a source URL) to its CDN URL, so nothing is uploaded twice.
//      A "gone:<url>" entry marks a source that answered 404 or 410, with no other copy found, so it isn't
//      asked again. A "refused:<url>" entry holds the day a site wouldn't hand the picture over (403, a web
//      page instead of a picture, no such site, too big). That can change, so it is asked again after 30 days.
//   6. External images go through a queue that slows down for a source site that asks for it (see below).
//      Tune it with CDN_CONCURRENCY, CDN_PER_HOST, CDN_HOST_GAP_MS, CDN_RETRY_MS, CDN_MAX_TRIES and
//      CDN_TIME_BUDGET_MIN.

import {
  readFile,
  writeFile,
  readdir,
  realpath,
  rename,
  unlink
} from 'node:fs/promises'
import { createHash } from 'node:crypto'
import path from 'node:path'
import { publicFetch } from '../src/lib/public-fetch.mjs'

const API = process.env.CDN_API_URL ?? 'https://cdn.hackclub.com/api/v4'
const ROOT = process.cwd()
const CONTENT_DIR = path.join(ROOT, process.env.CONTENT_DIR ?? 'src/content')
const MANIFEST = path.join(ROOT, '.cdn-manifest.json')
const IMAGE_EXT = /\.(png|jpe?g|gif|webp|avif|svg)$/i
const BATCH = 40 // the CDN takes 40 files in one request
const BATCH_BYTES = 60 * 2 ** 20

const args = new Set(process.argv.slice(2))
const DRY = args.has('--dry-run')
const REMOTE = args.has('--remote')
const KEEP_LOCAL = args.has('--keep-local')
const KEY = process.env.CDN_API_KEY

const auth = { Authorization: `Bearer ${KEY}` }
const isCdn = u => /^https:\/\/cdn\.hackclub\.com\/(?!rescue)/.test(u)
const isRemote = u => /^https?:\/\//.test(u)
// A picture someone dragged into a GitHub issue or pull request. GitHub hosts it, and the link answers
// with a redirect to a short-lived signed address, so we download it ourselves instead of asking the CDN to.
const isAttachment = u =>
  /^https:\/\/(github\.com\/(user-attachments\/assets|[\w.-]+\/[\w.-]+\/assets)\/|user-images\.githubusercontent\.com\/)/i.test(
    u
  )
const EXT_FOR_TYPE = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/gif': 'gif',
  'image/webp': 'webp',
  'image/avif': 'avif',
  'image/svg+xml': 'svg'
}

async function walk(dir) {
  const out = []
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) out.push(...(await walk(p)))
    else if (e.isFile() && /\.mdx?$/.test(e.name)) out.push(p)
  }
  return out
}

// Blank out code, keeping every other character where it is. A picture inside a code sample is part of the
// lesson ("type this"), not a picture of the guide, so it must not be uploaded or rewritten.
function withoutCode(text) {
  const blank = s => s.replace(/[^\n]/g, ' ')
  return text
    .replace(
      /^([ \t>]*(?:(?:[-*+]|\d+[.)])[ \t]+)?)(`{3,}|~{3,})[^\n]*\n[\s\S]*?(?:^[ \t>]*\2[`~]*[ \t]*$|(?![\s\S]))/gm,
      blank
    )
    .replace(/(?<!`)(`+)(?!`)[^\n]*?[^`\n]\1(?!`)/g, blank)
}

// Find image references in a Markdown file: returns [{ url, start }], start being where the url begins.
function findImages(text) {
  const refs = []
  const patterns = [
    // ![alt](url "title"). The url may hold pairs of brackets, like "photo(1).jpg".
    /!\[[^\]]*\]\(\s*(?:<([^<>\n]+)>|((?:[^()\s<>]|\([^()\s]*\))+))(?:\s+(?:"[^"]*"|'[^']*'))?\s*\)/dg,
    /<img\b[^>]*?\bsrc=["']([^"']+)["']/dgi, // <img src="url">
    /<video\b[^>]*?\bposter=["']([^"']+)["']/dgi, // <video poster="url">
    /^(?:thumbnail|image|img|cover):[ \t]*["']?([^"'\s]+)["']?[ \t]*$/dgm, // frontmatter
    // Workshop files in the frontmatter: a PDF, picture or recording, but not a link to a deck or a video site.
    /^[ \t-]*(?:slides_pdf|notes|poster|video):[ \t]*["']?([^"'\s]+\.(?:pdf|png|jpe?g|webp|mp4|webm|mov)|https:\/\/drive\.google\.com\/uc\?[^"'\s]+)["']?[ \t]*$/dgm
  ]
  const clean = withoutCode(text)
  const add = (from, re) => {
    for (const m of from.matchAll(re)) {
      const g = m[1] !== undefined ? 1 : 2
      if (!refs.some(r => r.start === m.indices[g][0]))
        refs.push({ url: m[g], start: m.indices[g][0] })
    }
  }
  for (const re of patterns) add(clean, re)
  // An Internet Archive copy stands in for a file that is gone. It is slow and often down, so it moves wherever it is
  // written, code samples included: a reader who copies the sample gets a picture that loads.
  add(
    text,
    /(https:\/\/web\.archive\.org\/web\/\d+(?:id_|im_)\/[^\s"'<>`)\\]+\.(?:png|jpe?g|gif|webp|mp4|webm|pdf|txt))/dg
  )
  return refs
}

const YOUTUBE =
  /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:embed\/|shorts\/|live\/|watch\?(?:[^\s"')]*&)?v=))([\w-]{11})/g

// The file a local image reference points at. "/x.png" is a file in public/; anything else is relative to the guide.
function localPath(file, url) {
  const bare = url.split(/[?#]/)[0]
  let rel = bare
  try {
    rel = decodeURI(bare)
  } catch {
    /* a literal % in the name: use it as written */
  }
  return rel.startsWith('/')
    ? path.join(ROOT, 'public', rel)
    : path.resolve(path.dirname(file), rel)
}

// What gets uploaded is public, so a guide can only name a real picture in the guides or in public/. A symlink or a
// path that leads elsewhere could hold anything, like the CDN key of the job that runs this.
const REAL_ROOT = await realpath(ROOT)
async function readPicture(abs) {
  const inside = [CONTENT_DIR, path.join(ROOT, 'public')].some(dir =>
    abs.startsWith(dir + path.sep)
  )
  const real = path.join(REAL_ROOT, path.relative(ROOT, abs))
  if (!inside || (await realpath(abs)) !== real) return null
  const buf = await readFile(abs)
  return pictureKind(buf) ? buf : null
}

// The CDN cleans up file names before it stores them, and answers with the clean name. Send it that name
// right away, or a file called "step 1: wiring?.png" uploads fine but is never matched to its guide.
const cleanName = name =>
  name.trim().replace(/[\u202E%$|:;/<>?*"\t\r\n\\]/g, '-')

// For old rescue links, fetch the original image instead of the dead proxy.
function sourceUrl(u) {
  if (u.startsWith('youtube:'))
    return `https://i.ytimg.com/vi/${u.slice(8)}/maxresdefault.jpg`
  const m = u.match(/^https:\/\/cdn\.hackclub\.com\/rescue\?url=(.+)$/)
  let src = u
  if (m)
    try {
      src = decodeURIComponent(m[1])
    } catch {
      src = m[1]
    }
  // A github.com/<owner>/<repo>/blob/... link is a web page about the picture, so ask for the picture itself.
  src = src.replace(
    /^https:\/\/github\.com\/([^/]+\/[^/]+)\/blob\/([^?#]+).*$/,
    'https://github.com/$1/raw/$2'
  )
  // The CDN only takes plain addresses, so spaces and accents have to be percent-encoded.
  try {
    return new URL(src).href
  } catch {
    return src
  }
}

const today = () => new Date().toISOString().slice(0, 10)
const REFUSED_DAYS = 30
const refusedLately = u =>
  Date.now() - Date.parse(manifest[`refused:${u}`] ?? '2000-01-01') <
  REFUSED_DAYS * 86_400_000

// Stop starting new work after this long, so the job always gets to commit what it did.
const BUDGET_MS = Number(process.env.CDN_TIME_BUDGET_MIN ?? 40) * 60_000
const started = Date.now()
const outOfTime = () => Date.now() - started > BUDGET_MS
// A request that is still open then is cut off ten minutes later, well before the workflow's own limit of an hour.
const timeLeft = () => started + BUDGET_MS + 10 * 60_000 - Date.now()

const sleep = ms => new Promise(r => setTimeout(r, ms))

// Calls the CDN's own API. When the CDN itself is busy (429 or 5xx) it waits as long as the
// Retry-After header asks, or backs off 2, 4, 8, 16, 32 seconds with some jitter, then tries again,
// as long as there is time left.
async function api(method, route, body, headers = {}, tries = 5) {
  for (let i = 0; ; i++) {
    let res
    const mayWait = ms => i < tries && timeLeft() - ms > 30_000
    try {
      res = await fetch(API + route, {
        method,
        headers: { ...auth, ...headers },
        body,
        signal: AbortSignal.timeout(
          Math.max(1000, Math.min(300_000, timeLeft()))
        )
      })
    } catch (e) {
      if (mayWait(2 ** (i + 1) * 1000)) {
        await sleep(2 ** (i + 1) * 1000)
        continue
      }
      return {
        status: 0,
        late: i < tries,
        data: {
          code: 'network',
          message: `request failed: ${e.message} (timed out?)`
        }
      }
    }
    const after = Number(res.headers.get('retry-after'))
    const wait =
      after > 0
        ? after * 1000
        : Math.round(2 ** (i + 1) * 1000 * (0.75 + Math.random() * 0.5))
    if ((res.status === 429 || res.status >= 500) && mayWait(wait)) {
      console.warn(
        `  ${res.status} from CDN, retrying in ${Math.round(wait / 1000)}s`
      )
      await sleep(wait)
      continue
    }
    const late = i < tries && (res.status === 429 || res.status >= 500) // there was no time left to wait for it
    const data = await res.json().catch(() => ({}))
    if (res.status === 402) {
      throw new Error(
        `CDN refused (${data.code}): ${data.message}${data.hint ? ` (${data.hint})` : ''}`
      )
    }
    return { status: res.status, late, data }
  }
}

const manifest = JSON.parse(await readFile(MANIFEST, 'utf8').catch(() => '{}'))
// One write at a time, and into place in one go, so a run that is cut off never leaves half a file.
let saving = Promise.resolve()
const saveManifest = () =>
  (saving = saving.then(async () => {
    await writeFile(`${MANIFEST}.tmp`, JSON.stringify(manifest, null, 2) + '\n')
    await rename(`${MANIFEST}.tmp`, MANIFEST)
  }))
const files = await walk(CONTENT_DIR)

// Collect work
const local = new Map() // abs path -> { hash, name, refs: [{file, url}] }
const remote = new Map() // url -> refs
const attached = new Map() // GitHub attachment url -> refs
const videos = new Set() // YouTube ids
for (const file of files) {
  const text = await readFile(file, 'utf8')
  if (REMOTE) for (const m of text.matchAll(YOUTUBE)) videos.add(m[1])
  for (const ref of findImages(text)) {
    const u = ref.url
    if (isCdn(u)) continue
    if (isAttachment(u)) {
      if (!attached.has(u)) attached.set(u, [])
      attached.get(u).push({ file, ...ref })
    } else if (isRemote(u)) {
      if (!REMOTE && !u.includes('cdn.hackclub.com/rescue')) continue
      if (!remote.has(u)) remote.set(u, [])
      remote.get(u).push({ file, ...ref })
    } else if (IMAGE_EXT.test(u.split(/[?#]/)[0])) {
      const abs = localPath(file, u)
      if (!local.has(abs)) {
        const where = `${u} in ${path.relative(ROOT, file)}`
        let buf
        try {
          buf = await readPicture(abs)
        } catch {
          console.warn(`  missing image ${where}`)
          continue
        }
        if (!buf) {
          console.warn(`  not a picture of this site, left alone: ${where}`)
          continue
        }
        local.set(abs, {
          hash: createHash('sha256').update(buf).digest('hex'),
          name: cleanName(path.basename(abs)),
          size: buf.length,
          refs: []
        })
      }
      local.get(abs).refs.push({ file, ...ref })
    }
  }
}

// Posters: no guide has a link to change, so they have no refs. The sharpest size only exists for some videos.
for (const id of videos)
  if (!manifest[`youtube:${id}`]) remote.set(`youtube:${id}`, [])

console.log(
  `${files.length} guide files, ${local.size} local images, ${attached.size} GitHub attachments, ${remote.size} external images to move`
)

if (DRY) {
  for (const [abs, info] of local)
    console.log(
      `  local  ${path.relative(ROOT, abs)} (${info.size} B)${manifest[info.hash] ? ' already on CDN' : ''}`
    )
  for (const u of attached.keys())
    console.log(
      `  github ${u}${manifest[u] ? ' already on CDN' : manifest[`gone:${u}`] ? ' gone' : ''}`
    )
  for (const u of remote.keys())
    console.log(
      `  remote ${u}${manifest[u] ? ' already on CDN' : manifest[`gone:${u}`] ? ' gone' : refusedLately(u) ? ' refused' : ''}`
    )
  process.exit(0)
}

const pending =
  [...local.values()].filter(i => !manifest[i.hash]).length +
  [...attached.keys()].filter(u => !manifest[u] && !manifest[`gone:${u}`])
    .length +
  [...remote.keys()].filter(
    u => !manifest[u] && !manifest[`gone:${u}`] && !refusedLately(u)
  ).length
if (!KEY) {
  if (!pending) {
    console.log('Nothing new to upload.')
  } else {
    console.error(
      `CDN_API_KEY is not set, so ${pending} image(s) can't be uploaded. Export it in your shell (or add the GitHub secret). Use --dry-run to preview.`
    )
    process.exit(1)
  }
}

const me =
  KEY && pending ? await api('GET', '/me') : { status: 200, data: null }
if (me.status === 200) {
  if (me.data) {
    const { storage_used, storage_limit, quota_tier } = me.data
    console.log(
      `CDN account: ${quota_tier}, ${(storage_used / 2 ** 20).toFixed(1)} of ${(storage_limit / 2 ** 20).toFixed(0)} MiB used`
    )
  }
} else {
  console.error(
    `Could not read the CDN account (status ${me.status}). Is the key right?`
  )
  process.exit(1)
}

const failures = []
const gone = [] // source answered 404/410 (or, for GitHub attachments, 404)
const refused = [] // the source site won't hand the picture over, so the guide keeps its link
const deferred = [] // still rate-limited, or not reached, when the tries or the time ran out; the next run picks them up

// Download GitHub attachments, so they go up with the local files below. Each one is keyed by its link,
// and named after the id in the link plus the extension its content type says.
for (const [u, refs] of attached) {
  if (manifest[u] || manifest[`gone:${u}`]) {
    if (manifest[`gone:${u}`]) gone.push(u)
    local.set(u, { hash: null, src: u, name: '', refs })
    continue
  }
  if (outOfTime()) {
    deferred.push(u)
    continue
  }
  let res
  try {
    res = await publicFetch(u, { signal: AbortSignal.timeout(60_000) })
  } catch (e) {
    failures.push(
      `${u}: download failed (${e.message}), the next run tries again`
    )
    continue
  }
  if (res.status === 404 || res.status === 410) {
    manifest[`gone:${u}`] = today()
    gone.push(u)
    console.warn(`  gone on GitHub: ${u}`)
    continue
  }
  const type = (res.headers.get('content-type') ?? '')
    .split(';')[0]
    .trim()
    .toLowerCase()
  if (!res.ok || !EXT_FOR_TYPE[type]) {
    // A video or a file that isn't a picture stays where it is; GitHub keeps serving it.
    console.warn(`  left on GitHub (${res.status} ${type || 'no type'}): ${u}`)
    continue
  }
  const buf = Buffer.from(await res.arrayBuffer())
  const id = u
    .split(/[?#]/)[0]
    .split('/')
    .filter(Boolean)
    .pop()
    .replace(/\.[a-z0-9]+$/i, '')
  const hash = createHash('sha256').update(buf).digest('hex')
  local.set(u, {
    hash,
    src: u,
    buf,
    name: `${id}.${EXT_FOR_TYPE[type]}`,
    size: buf.length,
    refs
  })
  console.log(`  downloaded ${u} (${type}, ${buf.length} B)`)
}

// Upload local images (and the downloaded attachments) in batches of 40
const urlFor = new Map() // abs path, attachment url or remote url -> cdn url
const todo = []
for (const [abs, info] of local) {
  if (info.src && manifest[info.src]) urlFor.set(abs, manifest[info.src])
  else if (info.src && !info.hash) continue // gone
  else if (manifest[info.hash]) {
    urlFor.set(abs, manifest[info.hash])
    if (info.src) manifest[info.src] = manifest[info.hash]
  } else todo.push([abs, info])
}
// If the CDN refuses (quota full) or the network drops, stop calling it but keep going below,
// so links and the manifest are still saved for everything that did upload.
let stopped = null
const call = async (...a) => {
  try {
    const res = await api(...a)
    if (!res.late) return res
    // Busy until after this run would have to end. That isn't a failure: the next run picks up the rest.
    if (!stopped)
      console.warn(
        "  the CDN is busy and there's no time left to wait for it, the rest is left for the next run"
      )
    stopped ??= 'out of time'
    return null
  } catch (e) {
    stopped = e.message
    failures.push(`stopped early: ${e.message}`)
    return null
  }
}

// Sends up to 40 files in one request. Each item is { name, data, done(url), fail(reason) }.
// The CDN answers with file names, so a second "image.png" in the same batch goes up as "image-2.png":
// that way each answer matches exactly one file. Says false when the CDN gave no answer at all.
async function sendBatch(items) {
  const byName = new Map()
  for (const item of items) {
    const { name, ext } = path.parse(item.name)
    let as = item.name
    for (let n = 2; byName.has(as); n++) as = `${name}-${n}${ext}`
    byName.set(as, item)
  }
  const form = new FormData()
  for (const [name, item] of byName)
    form.append('files[]', new Blob([await item.data()]), name)
  const res = await call('POST', '/uploads', form)
  if (!res) return false // stopped, and call() has said why
  for (const up of res.data.uploads ?? []) {
    const item = byName.get(up.filename)
    if (!item) continue
    byName.delete(up.filename)
    console.log(`  uploaded ${item.name} -> ${up.url}`)
    item.done(up.url)
  }
  const reasons = new Map(
    (res.data.failed ?? []).map(f => [f.filename, f.reason])
  )
  const why =
    res.status === 201 || res.data.failed?.length
      ? "the CDN's answer didn't mention this file"
      : `status ${res.status} ${res.data.message ?? ''}`
  for (const [name, item] of byName) item.fail(reasons.get(name) ?? why.trim())
  const full = [...reasons.values()].find(reason =>
    /storage quota/i.test(reason)
  )
  if (full) stopped = full // the account is full, so the rest won't fit either
  return true
}

let at = 0
while (at < todo.length && !stopped && !outOfTime()) {
  const chunk = []
  for (
    let bytes = 0;
    at + chunk.length < todo.length && chunk.length < BATCH;
  ) {
    const next = todo[at + chunk.length]
    bytes += next[1].size
    if (chunk.length && bytes > BATCH_BYTES) break
    chunk.push(next)
  }
  const answered = await sendBatch(
    chunk.map(([abs, info]) => ({
      name: info.name,
      data: () => info.buf ?? readFile(abs),
      done: url => {
        urlFor.set(abs, url)
        manifest[info.hash] = url
        if (info.src) manifest[info.src] = url
      },
      fail: reason => failures.push(`${info.name}: ${reason}`)
    }))
  )
  if (answered) at += chunk.length
}
deferred.push(
  ...todo.slice(at).map(([abs, i]) => i.src ?? path.relative(ROOT, abs))
)

// Copy external images through a queue.
// We download them here, many at once, and send them to the CDN 20 at a time. The CDN saves the files of one
// account one after another, so asking it for each picture on its own is slow and ties it up for everyone else.
// From one site we take at most six at a time, which is what a browser opening the guide does. A site that
// answers "429 Too Many Requests" gets one request at a time with a growing gap, and its image goes back in the
// queue with a growing, jittered delay. When the site won't answer us at all, the CDN tries it once from its own
// address. Images whose source answers 404 or 410 are tried again from the old rescue address and the Internet
// Archive; only when neither has a copy is the image noted as gone in the manifest and reported, and not asked
// for again. A site that refuses is not an error of this job: the image is noted, reported and left as it is.
const CONCURRENCY = Number(process.env.CDN_CONCURRENCY ?? 24) // downloads in flight, all sites together
const PER_HOST = Number(process.env.CDN_PER_HOST ?? 6) // downloads in flight from one site
const BASE_GAP = Number(process.env.CDN_HOST_GAP_MS ?? 1500) // wait between requests to a site that asked us to slow down
const RETRY = Number(process.env.CDN_RETRY_MS ?? 5000) // doubles with every try of the same image
const MAX_GAP = 60_000
const MAX_TRIES = Number(process.env.CDN_MAX_TRIES ?? 6)
const SEND = 20 // files in one upload
const SENDING = 2 // uploads in flight
const MAX_FILE = 100 * 2 ** 20
const MAX_WAITING = 200 * 2 ** 20 // downloaded and not uploaded yet, so memory stays small
const GIVE_UP = 8 // busy answers in a row before a site is left for the next run
// The Internet Archive wants one request at a time and turns GitHub's machines away, so the CDN fetches those.
const GENTLE = /(^|\.)archive\.org$/

const hostOf = u => {
  try {
    return new URL(u).host
  } catch {
    return '?'
  }
}
const hosts = new Map() // host -> { max, slots, gap, nextAt, busy }
const hostState = h => {
  if (!hosts.has(h)) {
    const max = GENTLE.test(h) ? 1 : PER_HOST
    hosts.set(h, {
      max,
      slots: max,
      gap: max === 1 ? BASE_GAP : 0,
      nextAt: 0,
      busy: 0,
      failed: 0,
      failedAt: 0
    })
  }
  return hosts.get(h)
}
function slowDown(hs, job, seconds) {
  hs.slots = 1
  if (job.startedAt < hs.failedAt) return // six answers to one burst count as one
  hs.gap = Math.min(MAX_GAP, Math.max(BASE_GAP, hs.gap * 2))
  if (seconds > 0)
    hs.nextAt = Math.max(
      hs.nextAt,
      Date.now() + Math.min(seconds * 1000, 5 * 60_000)
    )
}
// Every picture that comes through eases a slowed-down site back toward its normal pace.
function speedUp(hs) {
  hs.failed = 0
  if (hs.max === 1) hs.gap = Math.max(BASE_GAP, hs.gap * 0.8)
  else if (hs.gap > BASE_GAP / 2) hs.gap *= 0.8
  else {
    hs.gap = 0
    hs.slots = Math.min(hs.max, hs.slots + 1)
  }
}
const jitter = ms => Math.round(ms * (0.75 + Math.random() * 0.5))
const transient = msg =>
  /Failed to download: (429|5\d\d)|timed? ?out|execution expired|end of file|ECONNRESET|socket hang up/i.test(
    msg
  )
const missing = msg => /Failed to download: (404|410)/.test(msg)
// The source's own "no". Anything else the CDN says (a bad key, a full account, its storage down) is a real failure.
const REFUSAL =
  /Failed to download: [34]\d\d|Could not resolve hostname|no public ip address|certificate verify failed|\d+ redirects|File too large/i
const refusal = (msg, host) =>
  msg.match(REFUSAL)?.[0] ??
  (msg.includes(`Failed to open TCP connection to ${host}`)
    ? 'no connection'
    : null)
// What a downloaded file is, going by its first bytes. Some sites send a web page with a picture's name, and
// GitHub calls an SVG plain text, so the name and the content type don't settle it.
function pictureKind(buf) {
  const at = (n, text) =>
    buf.subarray(n, n + text.length).toString('latin1') === text
  if (at(0, '\x89PNG')) return 'png'
  if (at(0, '\xff\xd8\xff')) return 'jpg'
  if (at(0, 'GIF8')) return 'gif'
  if (at(0, 'RIFF') && at(8, 'WEBP')) return 'webp'
  if (at(4, 'ftyp'))
    return at(8, 'avif') || at(8, 'avis')
      ? 'avif'
      : at(8, 'hei')
        ? 'heic'
        : 'mp4'
  if (at(0, '\x1a\x45\xdf\xa3')) return 'webm'
  if (at(0, '\x00\x00\x01\x00')) return 'ico'
  if (at(0, 'BM')) return 'bmp'
  if (at(0, '%PDF')) return 'pdf' // a workshop's slides or notes
  const head = buf.subarray(0, 4096).toString('utf8')
  return /<svg[\s>]/i.test(head) && !/<html[\s>]|<!doctype html/i.test(head)
    ? 'svg'
    : null
}
function fileName(src, kind) {
  let name = new URL(src).pathname.split('/').pop()
  try {
    name = decodeURIComponent(name)
  } catch {
    /* keep it as it is */
  }
  const { name: stem, ext } = path.parse(cleanName(name) || 'picture')
  if (
    /^\.(png|jpe?g|jfif|gif|webp|avif|svg|heic|bmp|ico|mp4|mov|webm|pdf)$/i.test(
      ext
    )
  )
    return stem.slice(0, 100) + ext
  // "download.php" becomes "download.png", and "v1.2" stays whole as "v1.2.png".
  return (
    (/^\.[a-z]{2,5}$/i.test(ext) ? stem : stem + ext).slice(0, 100) + `.${kind}`
  )
}

// Older CDN answers had no content_type; those count as pictures.
// Drives and raw file hosts call a PDF "octet-stream"; what must not get in is a web page.
const isPicture = up =>
  !up.content_type ||
  /^(image|video)\/|^application\/(pdf|octet-stream)|^text\/plain/i.test(
    up.content_type
  )

// When the original is gone, two other copies are often still around: the old rescue address keeps a
// cached copy of some pictures, and the Internet Archive has many more. Try those before giving up.
// The archive is asked one picture at a time. When it doesn't answer, nobody knows yet whether it has a copy, so
// "unsure" keeps the picture for the next run instead of noting it as gone.
let archive = Promise.resolve()
let archiveSilent = 0 // lookups in a row without an answer
const askArchive = src =>
  (archive = archive.then(async () => {
    if (archiveSilent >= 5) return { unsure: true }
    try {
      const res = await fetch(
        `https://archive.org/wayback/available?url=${encodeURIComponent(src)}`,
        { signal: AbortSignal.timeout(20_000) }
      )
      if (!res.ok) throw new Error(`status ${res.status}`)
      const snap = (await res.json())?.archived_snapshots?.closest
      archiveSilent = 0
      return {
        copy:
          snap?.available && snap.timestamp
            ? `https://web.archive.org/web/${snap.timestamp}id_/${src}`
            : null
      }
    } catch {
      archiveSilent++
      return { unsure: true }
    }
  }))
async function fallbacksFor(u) {
  if (u.startsWith('youtube:'))
    return { out: [`https://i.ytimg.com/vi/${u.slice(8)}/hqdefault.jpg`] } // every video has this size
  const out = []
  const src = sourceUrl(u)
  if (/^https:\/\/cdn\.hackclub\.com\/rescue/.test(u))
    try {
      out.push(new URL(u).href)
    } catch {
      /* not an address */
    }
  const { copy, unsure } = await askArchive(src)
  if (copy) out.push(copy)
  return { out, unsure }
}

const queue = []
for (const u of remote.keys()) {
  if (manifest[u]) {
    urlFor.set(u, manifest[u])
    continue
  }
  if (manifest[`gone:${u}`]) {
    gone.push(u)
    continue
  }
  if (refusedLately(u)) {
    refused.push(u)
    continue
  }
  queue.push({ u, tries: 0, readyAt: 0, askCdn: false })
}
let copied = 0
let asking = 0 // pictures the CDN is fetching for us right now

// The site won't hand this picture over. Note the day, so it isn't asked again before 30 days have passed.
function refuse(job, why) {
  manifest[`refused:${job.u}`] = today()
  refused.push(job.u)
  console.warn(
    `  refused by the source (${why}), asked again in ${REFUSED_DAYS} days: ${job.u}`
  )
}

function finish(job, url) {
  urlFor.set(job.u, url)
  manifest[job.u] = url
  delete manifest[`refused:${job.u}`]
  copied++
  console.log(
    `  copied ${job.u} -> ${url}${job.src !== sourceUrl(job.u) ? ` (from ${job.src})` : ''}`
  )
}
function noteGone(job) {
  manifest[`gone:${job.u}`] = today()
  delete manifest[`refused:${job.u}`]
  gone.push(job.u)
  console.warn(`  gone at the source: ${job.u}`)
}
const again = (job, changes = {}) =>
  queue.push(
    Object.assign(job, { tries: 0, readyAt: 0, askCdn: false }, changes)
  )
// Says whether there is anything left to try, in this run or the next.
async function tryAnotherCopy(job) {
  job.fallbacks ??= await fallbacksFor(job.u)
  const next = job.fallbacks.out.shift()
  if (next) {
    console.warn(`  trying another copy: ${next}`)
    again(job, { src: next })
    return true
  }
  if (job.fallbacks.unsure) {
    console.warn(
      `  the Internet Archive didn't answer, left for the next run: ${job.u}`
    )
    deferred.push(job.u)
    return true
  }
  return false
}
// Busy or not reachable just now: back in the queue, later each time.
function later(job, h, why) {
  const hs = hostState(h)
  if (job.startedAt >= hs.failedAt) {
    hs.failed++
    hs.failedAt = Date.now()
  }
  if (hs.failed === GIVE_UP && !hs.told)
    ((hs.told = true),
      console.warn(
        `  ${h} keeps saying no, the rest of its pictures are left for the next run`
      ))
  if (hs.failed >= GIVE_UP) return deferred.push(job.u)
  if (++job.tries >= MAX_TRIES) {
    deferred.push(job.u)
    return console.warn(
      `  still busy after ${MAX_TRIES} tries, left for the next run: ${job.u}`
    )
  }
  const wait = jitter(Math.min(5 * 60_000, RETRY * 2 ** job.tries))
  console.warn(
    `  ${h} busy (${why}), try ${job.tries + 1} of ${MAX_TRIES} in ${Math.round(wait / 1000)}s`
  )
  job.readyAt = Date.now() + wait
  queue.push(job)
}

// Downloaded and waiting for the next upload. The same picture under two addresses goes up once.
const outbox = [] // { hash, buf, jobs, name }
const underway = new Map() // hash -> the item, until the CDN has answered
let waiting = 0 // bytes
let lastAdded = 0
function putInOutbox(job, buf, kind) {
  const hash = createHash('sha256').update(buf).digest('hex')
  if (manifest[hash]) return finish(job, manifest[hash])
  if (underway.has(hash)) return underway.get(hash).jobs.push(job)
  const item = { hash, buf, jobs: [job], name: fileName(job.src, kind) }
  underway.set(hash, item)
  outbox.push(item)
  waiting += buf.length
  lastAdded = Date.now()
}
async function upload(items) {
  const settle = item => {
    underway.delete(item.hash)
    waiting -= item.buf.length
  }
  await sendBatch(
    items.map(item => ({
      name: item.name,
      data: () => item.buf,
      done: url => {
        settle(item)
        manifest[item.hash] = url
        for (const job of item.jobs) finish(job, url)
      },
      fail: reason => {
        settle(item)
        for (const job of item.jobs) {
          if (/^File size/.test(reason)) refuse(job, reason)
          else failures.push(`${job.u}: ${reason}`)
        }
      }
    }))
  )
  await saveManifest()
}

// The body, or null when it is bigger than the limit. Not every site says the size up front, so count along.
async function readBody(res) {
  if (Number(res.headers.get('content-length')) > MAX_FILE) {
    await res.body?.cancel()
    return null
  }
  const parts = []
  let size = 0
  for await (const part of res.body ?? []) {
    if ((size += part.length) > MAX_FILE) return null // leaving the loop closes the connection
    parts.push(part)
  }
  return Buffer.concat(parts)
}

async function download(job, h, hs) {
  let res, buf
  try {
    res = await publicFetch(job.src, { signal: AbortSignal.timeout(180_000) })
    if (res.ok) buf = await readBody(res)
    else await res.body?.cancel()
  } catch (e) {
    if (e.code === 'ENOTPUBLIC') return refuse(job, e.message)
    // No such site, a bad certificate, a line that dropped: once more, then let the CDN try from its side.
    if (job.tries) return again(job, { askCdn: true })
    return later(job, h, e.cause?.code ?? e.message)
  }
  if (res.status === 404 || res.status === 410) {
    if (!(await tryAnotherCopy(job))) noteGone(job)
    return
  }
  if (res.status === 429 || res.status >= 500) {
    if (res.status === 429)
      slowDown(hs, job, Number(res.headers.get('retry-after')))
    return job.tries >= 2
      ? again(job, { askCdn: true })
      : later(job, h, res.status)
  }
  if (res.ok && !buf) return refuse(job, 'File too large')
  const kind = res.ok ? pictureKind(buf) : null
  if (!kind) return again(job, { askCdn: true }) // it says no to us, or sends a web page
  speedUp(hs)
  putInOutbox(job, buf, kind)
}

async function letCdnFetch(job, h, hs) {
  const res = await call(
    'POST',
    '/upload_from_url',
    JSON.stringify({ url: job.src }),
    { 'Content-Type': 'application/json' }
  )
  if (!res) return deferred.push(job.u)
  const { status, data } = res
  const msg = `${data.code ?? ''} ${data.message ?? ''}`
  if (data.url && !isPicture(data)) {
    // The site answered with a web page instead of the picture (a login page, a "checking your browser"
    // page, a "not found" page that says 200). Take the copy off the CDN again and leave the guide's link alone.
    await call('DELETE', `/upload/${data.id}`)
    if (!(await tryAnotherCopy(job)))
      refuse(job, `it sent ${data.content_type}, not a picture`)
  } else if (data.url) {
    speedUp(hs)
    finish(job, data.url)
  } else if (missing(msg)) {
    if (!(await tryAnotherCopy(job))) noteGone(job)
  } else if (transient(msg)) {
    if (/429/.test(msg)) slowDown(hs, job)
    later(job, h, msg.trim())
  } else if (refusal(msg, h)) {
    refuse(job, refusal(msg, h))
  } else if (!job.retried) {
    job.retried = true // something this script doesn't know: once more, then it counts as failed
    later(job, h, msg.trim() || status)
  } else {
    failures.push(`${job.u}: ${status} ${msg.trim()}`)
  }
}

async function copyOne(job) {
  const h = hostOf(job.src),
    hs = hostState(h)
  if (GENTLE.test(h)) job.askCdn = true
  hs.busy++
  job.startedAt = Date.now()
  const viaCdn = job.askCdn
  if (viaCdn) asking++
  try {
    await (viaCdn ? letCdnFetch : download)(job, h, hs)
  } finally {
    hs.busy--
    if (viaCdn) asking--
    if (hs.gap) hs.nextAt = Math.max(hs.nextAt, Date.now() + jitter(hs.gap))
  }
}

const running = new Set(),
  sending = new Set()
const track = (set, promise) => {
  const p = promise.finally(() => set.delete(p))
  set.add(p)
}
while (queue.length || running.size || outbox.length || sending.size) {
  if (stopped) break
  const now = Date.now(),
    late = outOfTime()
  // Start whatever is ready: its own delay is over, its site has a free slot, and the site's gap has passed.
  let startedOne = false
  for (
    let i = 0;
    !late &&
    i < queue.length &&
    running.size < CONCURRENCY &&
    waiting < MAX_WAITING;
    i++
  ) {
    const job = queue[i]
    const hs = hostState(hostOf((job.src ??= sourceUrl(job.u))))
    if (hs.failed >= GIVE_UP) {
      queue.splice(i--, 1)
      deferred.push(job.u)
      continue
    }
    if (
      job.readyAt > now ||
      hs.busy >= hs.slots ||
      hs.nextAt > now ||
      (job.askCdn && asking >= SENDING)
    )
      continue
    queue.splice(i--, 1)
    track(running, copyOne(job))
    startedOne = true
  }
  // Upload a full batch, or what there is when nothing was added for two seconds.
  const quiet = late || now - lastAdded > 2000
  while (
    sending.size < SENDING &&
    outbox.length &&
    (outbox.length >= SEND || waiting > MAX_WAITING / 2 || quiet)
  ) {
    const items = []
    for (let bytes = 0; outbox.length && items.length < SEND;) {
      bytes += outbox[0].buf.length
      if (items.length && bytes > BATCH_BYTES) break
      items.push(outbox.shift())
    }
    track(sending, upload(items))
    startedOne = true
  }
  if (late && !running.size && !outbox.length && !sending.size) {
    console.warn('  time budget used up, the rest is left for the next run')
    break
  }
  if (!startedOne) await Promise.race([...running, ...sending, sleep(100)])
}
await Promise.all([...running, ...sending])
// Counted here, after the last requests have put back what they couldn't finish. After a stop there can also be
// pictures that were downloaded and never went up.
deferred.push(
  ...queue.map(j => j.u),
  ...[...underway.values()].flatMap(item => item.jobs.map(j => j.u))
)

// Rewrite references, file by file. Each link is changed at its own place in the text, so the same address
// in a code sample or in a picture's alt text stays as it is.
const touched = new Set(
  [...local.values()]
    .flatMap(i => i.refs)
    .concat([...remote.values()].flat())
    .map(r => r.file)
)
for (const file of touched) {
  const text = await readFile(file, 'utf8')
  let out = '',
    at = 0,
    changed = 0
  for (const { url, start } of findImages(text).sort(
    (a, b) => a.start - b.start
  )) {
    const to =
      isCdn(url) || start < at
        ? undefined
        : urlFor.get(isRemote(url) ? url : localPath(file, url))
    if (!to) continue
    out += text.slice(at, start) + to
    at = start + url.length
    changed++
  }
  if (!changed) continue
  await writeFile(file, out + text.slice(at))
  console.log(`  rewrote ${changed} link(s) in ${path.relative(ROOT, file)}`)
}
await saveManifest()

// Files in public/ are shared site files, so they stay; only a guide's own uploaded pictures are removed.
const PUBLIC_DIR = path.join(ROOT, 'public') + path.sep
if (!KEEP_LOCAL)
  for (const abs of local.keys())
    if (urlFor.has(abs) && !isAttachment(abs) && !abs.startsWith(PUBLIC_DIR))
      await unlink(abs).catch(() => {})

// A short report for the GitHub Actions run page (and the log).
const report = [
  '### Guide images',
  `- Moved to the CDN this run: ${todo.filter(([abs]) => urlFor.has(abs)).length + copied}`,
  `- Left for the next run (source still rate-limited or out of time): ${deferred.length}`,
  `- Gone everywhere (404 or 410, no other copy found): ${gone.length}`,
  `- Refused by the source, so the guide keeps its link: ${refused.length}`,
  `- Failed: ${failures.length}`
]
if (deferred.length)
  report.push(
    '',
    '<details><summary>Left for the next run</summary>',
    '',
    ...deferred.map(u => `- ${u}`),
    '',
    '</details>'
  )
if (gone.length)
  report.push(
    '',
    '<details><summary>Gone at the source</summary>',
    '',
    ...gone.map(u => `- ${u}`),
    '',
    '</details>'
  )
if (refused.length)
  report.push(
    '',
    '<details><summary>Refused by the source</summary>',
    '',
    ...refused.map(u => `- ${u}`),
    '',
    '</details>'
  )
if (failures.length)
  report.push(
    '',
    '<details><summary>Failed</summary>',
    '',
    ...failures.map(f => `- ${f}`),
    '',
    '</details>'
  )
if (process.env.GITHUB_STEP_SUMMARY)
  await writeFile(process.env.GITHUB_STEP_SUMMARY, report.join('\n') + '\n', {
    flag: 'a'
  })
console.log(
  `\n${deferred.length} left for the next run, ${gone.length} gone at the source, ${refused.length} refused by the source, ${failures.length} failed.`
)

// Only real failures make the job red. Rate-limited images are picked up by the next run, and images that
// no longer exist at their source, or that the source won't hand over, can't be copied by anyone.
if (failures.length) {
  console.error(
    `\n${failures.length} image(s) failed:\n  ` + failures.join('\n  ')
  )
  process.exit(1)
}
console.log('Done.')
