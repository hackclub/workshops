import assert from 'node:assert/strict'
import http from 'node:http'
import { after, before, test } from 'node:test'
import { gzipSync } from 'node:zlib'
import { isPublic, publicFetch } from '../src/lib/public-fetch.mjs'

// 127.0.0.1 plays the public internet here. Everything else on this computer stays private.
const allowed = address => address === '127.0.0.1'
const reached = []
let base, port
const server = http.createServer((req, res) => {
  reached.push(req.headers.host + req.url)
  const to = new URL(req.url, base).searchParams.get('to')
  if (to) return res.writeHead(302, { location: to }).end()
  if (req.url === '/loop')
    return res.writeHead(302, { location: '/loop' }).end()
  if (req.url === '/zip')
    return res
      .writeHead(200, { 'content-encoding': 'gzip' })
      .end(gzipSync('hi'))
  if (req.url === '/999') return res.writeHead(999).end('no')
  if (req.url === '/204') return res.writeHead(204).end()
  res.end('hi')
})
before(async () => {
  await new Promise(r => server.listen(0, '0.0.0.0', r))
  port = server.address().port
  base = `http://127.0.0.1:${port}`
})
after(() => {
  server.close()
  server.closeAllConnections()
})
const get = (path, options = { allowed }) => publicFetch(base + path, options)
const refused = { code: 'ENOTPUBLIC' }

test('knows public addresses from private ones', () => {
  for (const a of ['1.1.1.1', '140.82.112.3', '172.32.0.1', '2606:4700::1111'])
    assert.ok(isPublic(a), a)
  for (const a of [
    '0.0.0.0',
    '10.1.2.3',
    '100.100.100.200',
    '127.0.0.1',
    '168.63.129.16',
    '169.254.169.254',
    '172.16.0.1',
    '192.168.1.1',
    '255.255.255.255',
    '::',
    '::1',
    '::ffff:10.0.0.1',
    '::ffff:1.1.1.1',
    '64:ff9b::a00:1',
    '2002:a00:1::',
    'fd00::1',
    'fe80::1',
    'ff02::1',
    'example.com'
  ])
    assert.ok(!isPublic(a), a)
})
test('refuses private addresses however they are written', async () => {
  const before = reached.length
  for (const host of [
    '127.0.0.1',
    '2130706433',
    '0x7f.1',
    '[::1]',
    '[::ffff:127.0.0.1]',
    'localhost'
  ])
    await assert.rejects(publicFetch(`http://${host}:${port}/`), refused, host)
  assert.equal(reached.length, before)
})
test('follows a redirect to a public address, and refuses one to a private address', async () => {
  assert.equal(await (await get('/?to=/picture')).text(), 'hi')
  const before = reached.length
  for (const host of ['127.0.0.2', '[::1]', '169.254.169.254'])
    await assert.rejects(
      get(`/?to=http://${host}:${port}/secret`),
      refused,
      host
    )
  assert.equal(
    reached.length,
    before + 3,
    'only the redirects themselves were asked'
  )
  await assert.rejects(get('/?to=file:///etc/passwd'), /can't fetch file:/)
})
test('answers like fetch does', async () => {
  assert.equal(await (await get('/zip')).text(), 'hi')
  assert.equal((await get('/204')).status, 204)
  const odd = await get('/999')
  assert.equal(odd.ok, false)
  await odd.body.cancel()
  await assert.rejects(get('/loop'), /redirects/)
  await assert.rejects(get('/', { allowed, signal: AbortSignal.abort() }), {
    name: 'AbortError'
  })
})
