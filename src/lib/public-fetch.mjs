// Fetches an address that came out of a guide. It only ever connects to public addresses, so neither a link nor a
// redirect can reach this computer or its private network. Plain fetch can't do that without a dependency.
import dns from 'node:dns'
import http from 'node:http'
import https from 'node:https'
import net from 'node:net'
import { pipeline, Readable } from 'node:stream'
import zlib from 'node:zlib'

const MAX_REDIRECTS = 10

const v4 = new net.BlockList()
for (const range of [
  '0.0.0.0/8',
  '10.0.0.0/8',
  '100.64.0.0/10',
  '127.0.0.0/8',
  '168.63.129.16/32', // Azure's own service address, which GitHub's runners can reach
  '169.254.0.0/16',
  '172.16.0.0/12',
  '192.0.0.0/24',
  '192.0.2.0/24',
  '192.88.99.0/24',
  '192.168.0.0/16',
  '198.18.0.0/15',
  '198.51.100.0/24',
  '203.0.113.0/24',
  '224.0.0.0/4',
  '240.0.0.0/4'
]) {
  const [address, bits] = range.split('/')
  v4.addSubnet(address, Number(bits), 'ipv4')
}

// Public IPv6 is 2000::/3, minus the parts that are reserved or carry an IPv4 address inside.
const v6 = new net.BlockList()
v6.addSubnet('2000::', 3, 'ipv6')
const v6Reserved = new net.BlockList()
v6Reserved.addSubnet('2001::', 23, 'ipv6')
v6Reserved.addSubnet('2001:db8::', 32, 'ipv6')
v6Reserved.addSubnet('2002::', 16, 'ipv6')
v6Reserved.addSubnet('3fff::', 20, 'ipv6')

export function isPublic(address) {
  const family = net.isIP(address)
  if (family === 4) return !v4.check(address, 'ipv4')
  return (
    family === 6 &&
    v6.check(address, 'ipv6') &&
    !v6Reserved.check(address, 'ipv6')
  )
}

const notPublic = host =>
  Object.assign(new Error(`${host} is not a public address`), {
    code: 'ENOTPUBLIC'
  })

const decoders = {
  gzip: zlib.createGunzip,
  deflate: zlib.createInflate,
  br: zlib.createBrotliDecompress
}

function request(url, signal, allowed) {
  const host = url.hostname.replace(/^\[|\]$/g, '')
  // The connection uses the answer checked here, so a name can't change its address in between.
  const lookup = (name, options, done) =>
    dns.lookup(name, { ...options, all: true }, (error, found) => {
      if (error) return done(error)
      const usable = found.filter(a => allowed(a.address))
      if (!usable.length) return done(notPublic(name))
      if (options.all) return done(null, usable)
      done(null, usable[0].address, usable[0].family)
    })
  return new Promise((resolve, reject) => {
    if (!/^https?:$/.test(url.protocol))
      throw new Error(`can't fetch ${url.protocol} addresses`)
    if (net.isIP(host) && !allowed(host))
      throw notPublic(host) // no lookup happens for these
    ;(url.protocol === 'https:' ? https : http)
      .get(
        url,
        {
          lookup,
          signal,
          headers: {
            accept: '*/*',
            'accept-encoding': 'identity',
            'user-agent': 'node'
          }
        },
        resolve
      )
      .on('error', reject)
  })
}

/** @param {string} address @param {{ signal?: AbortSignal, allowed?: (address: string) => boolean }} [options] */
export async function publicFetch(
  address,
  { signal, allowed = isPublic } = {}
) {
  let url = new URL(address)
  for (let hops = 0; hops <= MAX_REDIRECTS; hops++) {
    const res = await request(url, signal, allowed)
    const next = res.headers.location
    if ([301, 302, 303, 307, 308].includes(res.statusCode) && next) {
      res.destroy()
      url = new URL(next, url)
      continue
    }
    const decoder = decoders[res.headers['content-encoding']]?.()
    const body = decoder ? pipeline(res, decoder, () => {}) : res
    const empty = [204, 205, 304].includes(res.statusCode)
    if (empty) res.resume()
    return new Response(empty ? null : Readable.toWeb(body), {
      status: Math.min(res.statusCode, 599), // some sites make up numbers like 999
      headers: Object.entries(res.headersDistinct).flatMap(([name, values]) =>
        // the size on the wire says nothing about a body that was unpacked here
        decoder && name === 'content-length' ? [] : values.map(v => [name, v])
      )
    })
  }
  throw new Error(`more than ${MAX_REDIRECTS} redirects`)
}
