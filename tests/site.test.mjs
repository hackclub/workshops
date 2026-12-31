// Checks the built site. Run `bun run build` first, then `bun run test`.
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import { oldAddresses } from '../src/lib/old-addresses.mjs'
import { redirects } from '../src/lib/redirects.mjs'
import { readCutGuides } from '../scripts/cut-guides.mjs'

const APP = '.next/server/app'
const files = existsSync(APP)
  ? readdirSync(APP, { recursive: true }).map(f => f.replaceAll('\\', '/'))
  : []
const pages = files.filter(f => f.endsWith('.html') && !f.startsWith('_'))
const addresses = new Set([
  ...pages.map(f => `/${f.replace(/(^index)?\.html$/, '')}`),
  ...files
    .filter(f => f.endsWith('.body'))
    .map(f => `/${f.replace(/\.body$/, '')}`)
])
const moved = new Map(
  [
    ...Object.entries(redirects),
    ...oldAddresses().map(r => [r.source, r.destination])
  ].map(([from, to]) => [from.replace(/\/$/, ''), to])
)

/** Whether an address of this site leads somewhere: a page, a file the build made, a file in public/, or a redirect. */
function leads(address) {
  const p = decodeURIComponent(address.split(/[?#]/)[0]).replace(/(.)\/$/, '$1')
  if (addresses.has(p)) return true
  if (p.endsWith('.md')) return addresses.has(`/md${p}`)
  if (moved.has(p)) return leads(moved.get(p))
  const file = path.join(
    'public',
    p,
    /^\/demos\/[^/.]+$/.test(p) ? 'index.html' : ''
  ) // next.config.ts serves a demo's index.html
  return existsSync(file) && statSync(file).isFile()
}

test('the site is built', () =>
  assert.ok(pages.length > 600, `only ${pages.length} pages in ${APP}`))

test('every redirect to this site leads to a page', () => {
  const broken = [...moved]
    .filter(([, to]) => to.startsWith('/') && !leads(to))
    .map(([from, to]) => `${from} -> ${to}`)
  assert.deepEqual(broken, [])
})

test('the old workshop and jam address of every cut guide leads somewhere', () => {
  const lost = readCutGuides('.')
    .map(
      g =>
        /^https:\/\/(?:workshops|jams)\.hackclub\.com(\/[^#?]+?)\/?$/.exec(
          g.original_address
        )?.[1]
    )
    .filter(p => p && !leads(p))
  assert.deepEqual(lost, [])
})

test('no redirect puts a slash after a #section', () => {
  const { redirects: served } = JSON.parse(
    readFileSync('.next/routes-manifest.json', 'utf8')
  )
  assert.deepEqual(
    served.map(r => r.destination).filter(to => /#.*\/$/.test(to)),
    []
  )
})

test('every link and picture on this site exists', () => {
  const broken = new Map()
  for (const page of pages) {
    const html = readFileSync(path.join(APP, page), 'utf8').replace(
      /<script\b[\s\S]*?<\/script>/g,
      ''
    )
    for (const [, address] of html.matchAll(
      /<(?:a|img|source|video|audio|iframe|link)\s(?:[^>"']|"[^"]*"|'[^']*')*?\b(?:href|src)="(\/(?!\/|_next\/)[^"]*)"/g
    )) {
      const a = address.replaceAll('&amp;', '&')
      if (!leads(a)) broken.set(a, page)
    }
  }
  assert.deepEqual(
    [...broken].map(([a, page]) => `${a} (on ${page})`),
    []
  )
})

test('every link to a section leads to a heading', () => {
  const html = new Map(
    pages.map(f => [
      `/${f.replace(/(^index)?\.html$/, '')}`,
      readFileSync(path.join(APP, f), 'utf8').replace(
        /<script\b[\s\S]*?<\/script>/g,
        ''
      )
    ])
  )
  const ids = new Map(
    [...html].map(([address, text]) => [
      address,
      new Set(
        [...text.matchAll(/\s(?:id|name)="([^"]+)"/g)].map(m =>
          m[1].replaceAll('&amp;', '&')
        )
      )
    ])
  )
  const broken = []
  for (const [address, text] of html) {
    for (const [, href] of text.matchAll(/<a\s[^>]*?\bhref="([^"]*#[^"]+)"/g)) {
      const to = new URL(
        href.replaceAll('&amp;', '&'),
        `https://here${address}/`
      )
      const page = ids.get(to.pathname.replace(/(.)\/$/, '$1'))
      const id = decodeURIComponent(to.hash.slice(1))
      if (to.host === 'here' && page && !page.has(id))
        broken.push(`${href} (on ${address})`)
    }
  }
  assert.deepEqual(broken, [])
})

test('the site calls itself Workshops, and people who search for Hack Club Guides find it', () => {
  const home = readFileSync(path.join(APP, 'index.html'), 'utf8')
  assert.match(home, /<title>Hack Club Workshops/)
  assert.match(home, /"alternateName":"Hack Club Guides"/)
  const old = pages.filter(f =>
    /<title>[^<]*Hack Club Guides|<meta property="og:site_name" content="Hack Club Guides/.test(
      readFileSync(path.join(APP, f), 'utf8')
    )
  )
  assert.deepEqual(old, [])
})

test('canonical links, the sitemap and the API docs name one address', () => {
  const { origin } = new URL(
    process.env.SITE_URL ?? 'https://workshops.hackclub.com'
  )
  assert.ok(
    readFileSync(path.join(APP, 'guides/blink.html'), 'utf8').includes(
      `<link rel="canonical" href="${origin}/guides/blink/"/>`
    )
  )
  const sitemap = [
    ...readFileSync(path.join(APP, 'sitemap.xml.body'), 'utf8').matchAll(
      /<loc>([^<]+)<\/loc>/g
    )
  ].map(m => m[1])
  assert.deepEqual(
    sitemap.filter(a => !a.startsWith(`${origin}/`)),
    []
  )
  const docs = files
    .filter(f => /^md\/docs\/api.*\.body$/.test(f))
    .map(f => readFileSync(path.join(APP, f), 'utf8'))
    .join('\n')
  assert.deepEqual(
    [...docs.matchAll(/https?:\/\/[^/'"`\s]+(?=\/api\/v1)/g)]
      .map(m => m[0])
      .filter(a => a !== origin),
    []
  )
})

test('/guides/ links to every guide', () => {
  const list = readFileSync(path.join(APP, 'guides.html'), 'utf8')
  const { guides } = JSON.parse(
    readFileSync(path.join(APP, 'api/v1/guides.json.body'), 'utf8')
  )
  assert.deepEqual(
    guides
      .filter(g => g.type !== 'link' && !list.includes(`href="/${g.slug}/"`))
      .map(g => g.slug),
    []
  )
})

test('no guide that was cut on purpose is back', () => {
  const cut = readCutGuides('.')
  assert.ok(
    cut.length > 300,
    `only ${cut.length} guides in docs/cut-guides.csv`
  )
  const back = cut.filter(({ guide }) =>
    ['md', 'mdx'].some(end =>
      existsSync(`src/content/docs/guides/${guide}.${end}`)
    )
  )
  assert.deepEqual(
    back.map(({ guide }) => guide),
    [],
    'these are on the cut list: take them off docs/cut-guides.csv first if they should come back'
  )
})

test('published workshops open directly and have no program submission forms', () => {
  const { guides } = JSON.parse(
    readFileSync(path.join(APP, 'api/v1/guides.json.body'), 'utf8')
  )
  for (const { slug, translations } of guides) {
    assert.ok(!moved.has(`/${slug}`), slug)
    for (const t of translations)
      assert.ok(
        !moved.has(new URL(t.url, 'https://here').pathname.replace(/\/$/, '')),
        t.url
      )
  }
  for (const page of pages.filter(f => f.startsWith('guides/'))) {
    const html = readFileSync(path.join(APP, page), 'utf8').replace(
      /<script\b[\s\S]*?<\/script>/g,
      ''
    )
    assert.doesNotMatch(
      html,
      /href="https?:\/\/forms\.hackclub\.com\/|>Submit to [^<]+<\/a>/i,
      page
    )
  }
})

test('the pages kept from the old sites are built', () => {
  const count = start => pages.filter(f => f.startsWith(start)).length
  const translations = readdirSync('src/content/translations')
    .filter(f => f.endsWith('.md'))
    .map(f => f.replace(/^(.*)\.([^.]+)\.md$/, 'guides/$1/$2.html'))
  assert.deepEqual(
    translations.filter(f => !pages.includes(f)),
    []
  )
  assert.ok(
    count('leader-newsletters/') > 30 &&
      count('vip-newsletters/') > 20 &&
      count('conduct') > 5,
    'a policy or newsletter is missing'
  )
})

test('the API lists what someone needs to run a workshop', () => {
  const { guides } = JSON.parse(
    readFileSync(path.join(APP, 'api/v1/guides.json.body'), 'utf8')
  )
  assert.ok(guides.filter(g => g.slidesPdf).length >= 10)
  assert.ok(guides.some(g => g.parts.length > 1 && g.parts[0].slides))
  const { translations } = guides.find(g => g.slug === 'guides/clicker-game')
  assert.ok(
    translations.length &&
      translations.every(t => leads(new URL(t.url, 'https://here').pathname))
  )
})

test('pictures in guides say how big they are', () => {
  let all = 0
  let sized = 0
  for (const page of pages.filter(f => f.startsWith('guides/'))) {
    for (const [img] of readFileSync(path.join(APP, page), 'utf8')
      .replace(/<script\b[\s\S]*?<\/script>/g, '')
      .matchAll(/<img\b[^>]*cdn\.hackclub\.com[^>]*>/g)) {
      if (!img.includes('loading="lazy"') || img.includes('alt=""')) continue // covers, which the styles give a size
      all += 1
      if (/\bwidth=/.test(img) && /\bheight=|\baspect-ratio/.test(img))
        sized += 1
    }
  }
  assert.ok(sized / all > 0.95, `${sized} of ${all}`)
})

test('a Markdown copy keeps the code samples whole', () => {
  const copy = readFileSync(
    path.join(APP, 'md/guides/typescript-with-hono.md.body'),
    'utf8'
  )
  assert.match(copy, /^import \{ Hono \} from "hono";$/m)
})

test('the search index covers every guide', () => {
  const guides = pages.filter(f => f.startsWith('guides/')).length
  const entry = JSON.parse(
    readFileSync('public/pagefind/pagefind-entry.json', 'utf8')
  )
  const indexed = Object.values(entry.languages).reduce(
    (n, l) => n + l.page_count,
    0
  )
  assert.ok(
    indexed >= guides,
    `${indexed} pages in the index, ${guides} guides`
  )
})
