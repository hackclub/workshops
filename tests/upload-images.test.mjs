// Runs scripts/upload-images.mjs on a few made-up guides, with a pretend CDN and pretend source sites, so it needs
// no key and no network.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  symlinkSync,
  writeFileSync
} from 'node:fs'
import http from 'node:http'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { after, before, test } from 'node:test'

const SCRIPT = path.resolve('scripts/upload-images.mjs')
const wait = ms => new Promise(r => setTimeout(r, ms))
const png = text =>
  Buffer.concat([Buffer.from('\x89PNG\r\n\x1a\n', 'latin1'), Buffer.from(text)])

/** Every https address the script asks for lands here as /<host>/<path>. */
const seen = {
  asked: [],
  busy: {},
  most: {},
  slow: 0,
  batches: [],
  deleted: [],
  viaCdn: []
}
async function site(host, file, res) {
  const send = (status, body, type = 'image/png', headers = {}) => {
    res.writeHead(status, { 'content-type': type, ...headers })
    res.end(body)
  }
  seen.asked.push(host + file)
  if (host === 'archive.org' && file.includes('unsure'))
    return send(429, 'slow down', 'text/plain')
  if (host === 'archive.org')
    return send(
      200,
      JSON.stringify({
        archived_snapshots: file.includes('lost')
          ? { closest: { available: true, timestamp: '20200101000000' } }
          : {}
      }),
      'application/json'
    )
  if (host === 'web.archive.org') return send(200, png('from the archive'))
  if (host === 'slow.example' && ++seen.slow <= 2)
    return send(429, 'slow down', 'text/plain', { 'retry-after': '0' })
  if (host === 'busy.example') return send(429, 'no', 'text/plain')
  if (/lost|gone|unsure/.test(file)) return send(404, 'no', 'text/plain')
  if (/login/.test(file))
    return send(200, '<!doctype html><html><svg></svg></html>', 'text/html')
  if (/members/.test(file)) return send(403, 'no', 'text/plain')
  if (/drawing/.test(file))
    return send(
      200,
      '<?xml version="1.0"?>\n<svg xmlns="http://www.w3.org/2000/svg"></svg>',
      'text/plain'
    )
  if (/maxresdefault/.test(file)) return send(404, 'no', 'text/plain')
  if (/\.pdf$/.test(file))
    return send(200, Buffer.from('%PDF-1.7'), 'application/octet-stream')
  if (/same/.test(file)) return send(200, png('the same picture'))
  await wait(20)
  send(200, png(host + file))
}
let ids = 0,
  full = false,
  busy = false
const stored = (filename, type = 'image/png') => {
  const id = `id${++ids}`
  return {
    id,
    filename,
    content_type: type,
    url: `https://cdn.hackclub.com/${id}/${encodeURIComponent(filename)}`
  }
}
const server = http.createServer(async (req, res) => {
  const chunks = []
  for await (const c of req) chunks.push(c)
  const body = Buffer.concat(chunks)
  const json = (status, data) => {
    res.writeHead(status, { 'content-type': 'application/json' })
    res.end(JSON.stringify(data))
  }
  if (req.url === '/cdn/me')
    return json(200, {
      storage_used: 0,
      storage_limit: 2 ** 30,
      quota_tier: 'verified'
    })
  if (busy && req.url.startsWith('/cdn/')) {
    res.setHeader('retry-after', '3600')
    return json(429, {})
  }
  if (req.url === '/cdn/uploads') {
    const names = [
      ...body.toString('latin1').matchAll(/filename="([^"]*)"/g)
    ].map(m => Buffer.from(m[1], 'latin1').toString())
    seen.batches.push(names)
    if (full)
      return json(201, {
        uploads: [],
        failed: names.map(filename => ({
          filename,
          reason: 'Would exceed storage quota'
        }))
      })
    const big = n => n.startsWith('huge')
    return json(201, {
      uploads: names.filter(n => !big(n)).map(n => stored(n)),
      failed: names.filter(big).map(filename => ({
        filename,
        reason: 'File size (60 MB) exceeds limit of 50 MB'
      }))
    })
  }
  if (req.url === '/cdn/upload_from_url') {
    const { url } = JSON.parse(body)
    seen.viaCdn.push(url)
    return json(
      201,
      stored(
        url.split('/').pop(),
        url.includes('login') ? 'text/html' : 'image/png'
      )
    )
  }
  if (req.method === 'DELETE') {
    seen.deleted.push(req.url)
    return json(200, {})
  }
  const [, host, file] = req.url.match(/^\/([^/]+)(\/.*)$/)
  seen.busy[host] = (seen.busy[host] ?? 0) + 1
  seen.most[host] = Math.max(seen.most[host] ?? 0, seen.busy[host])
  await site(host, file, res)
  seen.busy[host]--
})

const root = mkdtempSync(path.join(tmpdir(), 'guide-images-'))
const guides = path.join(root, 'src/content/docs/guides')
const guide = () => readFileSync(path.join(guides, 'a.md'), 'utf8')
const manifest = () =>
  JSON.parse(readFileSync(path.join(root, '.cdn-manifest.json'), 'utf8'))
const run = () =>
  new Promise(resolve => {
    const base = `http://127.0.0.1:${server.address().port}`
    // Guide pictures go through publicFetch, which would rightly refuse the pretend sites on 127.0.0.1.
    const hook = `import { registerHooks } from 'node:module'
const real = fetch
globalThis.fetch = (u, o) => real(String(u).replace(/^https:\\/\\//, '${base}/'), o)
registerHooks({ resolve: (name, context, next) => name.endsWith('/public-fetch.mjs')
  ? { url: 'data:text/javascript,export const publicFetch = (u, o) => fetch(u, o)', shortCircuit: true }
  : next(name, context) })`
    const child = spawn(
      process.execPath,
      [
        '--import',
        `data:text/javascript,${encodeURIComponent(hook)}`,
        SCRIPT,
        '--remote'
      ],
      {
        cwd: root,
        env: {
          ...process.env,
          CDN_API_KEY: 'test',
          CDN_API_URL: `${base}/cdn`,
          CDN_HOST_GAP_MS: '20',
          CDN_RETRY_MS: '10',
          GITHUB_STEP_SUMMARY: ''
        }
      }
    )
    let log = ''
    child.stdout.on('data', d => (log += d))
    child.stderr.on('data', d => (log += d))
    child.on('close', code => resolve({ code, log }))
  })

const PRIVATE =
  '![l](./link.png) ![f](./folder/outside.png) ![o](../../../../outside.png) ![t](./text.png)'
let first
before(async () => {
  mkdirSync(guides, { recursive: true })
  const many = Array.from(
    { length: 50 },
    (_, i) => `![${i}](https://many.example/${i}/image.png)`
  ).join('\n')
  writeFileSync(path.join(guides, 'step.png'), png('local'))
  writeFileSync(path.join(root, 'outside.png'), png('outside'))
  writeFileSync(path.join(guides, 'text.png'), 'CDN_API_KEY=secret')
  symlinkSync(path.join(root, 'outside.png'), path.join(guides, 'link.png'))
  symlinkSync(root, path.join(guides, 'folder'))
  writeFileSync(
    path.join(guides, 'a.md'),
    `---\ntitle: A\nslides_pdf: https://files.example/deck.pdf\n---\nhttps://youtu.be/abcdefghijk\n![local](./step.png)\n${PRIVATE}\n${many}
![one](https://x.example/same-1.png) ![two](https://y.example/same-2.png)
![s1](https://slow.example/1.png) ![s2](https://slow.example/2.png) ![s3](https://slow.example/3.png)
${Array.from({ length: 12 }, (_, i) => `![b${i}](https://busy.example/${i}.png)`).join(' ')}
![svg](https://x.example/drawing) ![lost](https://x.example/lost.png) ![gone](https://x.example/gone.png) ![unsure](https://x.example/unsure.png)
![script](https://x.example/download.php?id=3)
![login](https://x.example/login.png) ![members](https://x.example/members.png) ![huge](https://x.example/huge.png)
\`\`\`md
![in code](https://many.example/1/image.png)
\`\`\`
`
  )
  await new Promise(r => server.listen(0, '127.0.0.1', r))
  first = await run()
})
after(() => server.close())

test('moves the pictures and leaves code samples alone', () => {
  assert.equal(first.code, 0, first.log)
  assert.equal(
    guide().match(/\]\(https:\/\/many\.example/g).length,
    1,
    'only the one in the code sample is left'
  )
  assert.match(guide(), /!\[local\]\(https:\/\/cdn/)
  assert.match(
    guide(),
    /!\[svg\]\(https:\/\/cdn\.hackclub\.com\/id\d+\/drawing\.svg\)/
  )
})
test('takes several at once from a site, and never more than six', () => {
  assert.ok(
    seen.most['many.example'] > 3 && seen.most['many.example'] <= 6,
    `${seen.most['many.example']} at once`
  )
  assert.ok(
    seen.batches.every(b => b.length <= 20 && new Set(b).size === b.length),
    'at most 20 files, all with different names'
  )
  assert.ok(seen.batches.length <= 6, `${seen.batches.length} uploads`)
})
test('gets through a site that says slow down', () => {
  assert.doesNotMatch(guide(), /slow\.example/)
  assert.match(first.log, /slow\.example busy \(429\)/)
})
test('stops asking a site that only says no, and leaves its pictures for the next run', () => {
  assert.equal(guide().match(/busy\.example/g).length, 12)
  assert.match(first.log, /13 left for the next run/) // and the one the archive said nothing about
  assert.ok(seen.asked.filter(u => u.startsWith('busy.example')).length < 16)
})
test('never uploads a file from outside the guides, or one that is no picture', () => {
  assert.ok(guide().includes(PRIVATE))
  assert.doesNotMatch(
    JSON.stringify(seen.batches),
    /link\.png|outside\.png|text\.png/
  )
  assert.equal(first.log.match(/not a picture of this site/g)?.length, 4)
})
test('uploads the same picture once', () => {
  const [one, two] = ['one', 'two'].map(
    alt => guide().match(new RegExp(`!\\[${alt}\\]\\(([^)]+)`))[1]
  )
  assert.equal(one, two)
})
test('finds a lost picture in the archive and notes one that is gone', () => {
  assert.match(guide(), /!\[lost\]\(https:\/\/cdn/)
  assert.ok(manifest()['gone:https://x.example/gone.png'])
})
test('keeps a picture for the next run when the archive gives no answer', () => {
  assert.match(guide(), /!\[unsure\]\(https:\/\/x\.example/)
  assert.ok(!manifest()['gone:https://x.example/unsure.png'])
})
test('names a picture after what it is, not after the script that sends it', () => {
  assert.match(
    guide(),
    /!\[script\]\(https:\/\/cdn\.hackclub\.com\/id\d+\/download\.png\)/
  )
})
test('lets the CDN try when a site says no to us, and never keeps a web page', () => {
  assert.deepEqual(seen.viaCdn.sort(), [
    'https://web.archive.org/web/20200101000000id_/https://x.example/lost.png',
    'https://x.example/login.png',
    'https://x.example/members.png'
  ])
  assert.match(guide(), /!\[members\]\(https:\/\/cdn/)
  assert.match(guide(), /!\[login\]\(https:\/\/x\.example/)
  assert.equal(seen.deleted.length, 1)
  assert.ok(
    manifest()['refused:https://x.example/login.png'] &&
      manifest()['refused:https://x.example/huge.png']
  )
})
test('moves the slides of a workshop, and keeps a poster for each YouTube video', () => {
  assert.match(
    guide(),
    /^slides_pdf: https:\/\/cdn\.hackclub\.com\/id\d+\/deck\.pdf$/m
  )
  assert.match(manifest()['youtube:abcdefghijk'], /hqdefault\.jpg$/)
  assert.match(
    guide(),
    /^https:\/\/youtu\.be\/abcdefghijk$/m,
    'the link to the video stays'
  )
})
test('a second run asks only for what was left', async () => {
  const count = () =>
    seen.asked.filter(u => !/^busy\.example|unsure/.test(u)).length
  const asked = count(),
    uploads = seen.batches.length
  const second = await run()
  assert.equal(second.code, 0, second.log)
  assert.deepEqual([count(), seen.batches.length], [asked, uploads])
})
test('a full account stops the run, and it says what is left', async () => {
  full = true
  writeFileSync(
    path.join(guides, 'b.md'),
    Array.from(
      { length: 60 },
      (_, i) => `![${i}](https://more.example/${i}.png)`
    ).join('\n')
  )
  const { code, log } = await run()
  full = false
  assert.equal(code, 1)
  const [, left, failed] = log.match(
    /(\d+) left for the next run.* (\d+) failed/
  )
  assert.equal(Number(left) + Number(failed), 60 + 13, log)
  assert.ok(
    manifest()[`gone:https://x.example/gone.png`],
    'the manifest is still whole'
  )
})
test('a CDN that is busy for longer than the run may take is not a failure', async () => {
  busy = true
  const { code, log } = await run()
  busy = false
  assert.equal(code, 0, log)
  assert.match(log, /73 left for the next run.* 0 failed/)
})
