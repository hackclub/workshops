// The addresses things had on the sites they came from: workshops.hackclub.com/blink/ and jams.hackclub.com/jam/<name>.
// A guide's `source` says where it first lived, so every one of those addresses can lead to the guide's page here.
// So no old link breaks, and jams.hackclub.com can send its visitors here.
import { readdirSync, readFileSync } from 'node:fs'
import GithubSlugger from 'github-slugger'
import { redirectedGuides, redirects } from './redirects.mjs'

const DIR = 'src/content/docs/guides'
const TRANSLATIONS = 'src/content/translations'
// First parts of an address this site uses itself.
const OURS = new Set([
  '',
  'guides',
  'ysws',
  'docs',
  'api',
  'covers',
  'og',
  'md',
  'orpheus',
  'heidi',
  'hackclub'
])

// Workshops whose guide has another source or another name now, and pages that have a new place.
const MOVED = {
  '/choose_your_pi': '/guides/intro-to-raspi/',
  '/colorful_grammar': '/guides/colorful-grammar/',
  '/draw_dino': '/guides/draw-a-dino/',
  '/git_and_github': '/guides/guide-to-web-dev-04-git-and-github/',
  '/github_pages': '/guides/guide-to-web-dev-05-deploying-a-site/',
  '/hosting': '/guides/guide-to-web-dev-05-deploying-a-site/',
  '/leadership_team_br': '/guides/leadership-team/pt-br/',
  '/make_a_sprig_game': '/guides/sprig-first-game/',
  '/maze': '/guides/pico-8-maze/',
  '/particle_physics': '/guides/particle-physics/',
  '/portfolio': '/guides/personal-website/',
  '/set_up_raspi': '/guides/intro-to-raspi/',
  '/speak_colors': '/guides/speak-colors/',
  '/splatter_paint': '/guides/splatter-paint/',
  '/jam/animated-3d-model': '/guides/3d-models-with-zdog/',
  '/jam/onboard-grant': '/ysws/onboard/',
  '/jam/sound-galaxy': '/guides/sound-galaxy/',
  '/submit-a-workshop': '/docs/write/',
  '/workshop-bounty': '/docs/write/',
  '/privacy': '/privacy-and-terms/',
  '/conduct/english': '/conduct/',
  '/leader-newsletters/archived-newsletters': '/leader-newsletters/',
  '/guides': '/#guides',
  '/banner': 'https://github.com/hackclub/banner'
}

// Workshops that no longer work: the part of /retired/ about each (src/content/pages/retired.md).
const RETIRED = {
  ajar: 'ajar',
  bumpteroids: 'bumpteroids',
  challenge_ridiculous_api: 'the-most-ridiculous-api',
  chat: 'chat',
  'crappy-bird': 'game-lab-crappy-birds',
  cringe_101: 'cringe-101',
  gamelab: 'game-lab-dino-jump',
  interactive_sketch: 'interactive-sketch',
  not_hotdog: 'hot-dog-or-not-hot-dog',
  notes_to_self: 'notes-to-self',
  p5_challenge: 'p5js-challenge',
  rails_notes: 'rails-notes',
  soccer: 'soccer',
  styled_components: 'styled-weather',
  todo_app_using_meanjs: 'meanjs-to-do-list',
  twilio: 'twilio',
  wishlist: 'workshop-wishlist'
}

/** The id each "## Part 2: ..." heading of a guide gets on its page (src/lib/markdown.ts makes them the same way). */
function partIds(body) {
  const slugger = new GithubSlugger()
  /** @type {Map<string, string>} */
  const ids = new Map()
  for (const line of body
    .replace(/^( *)(```+|~~~+)[\s\S]*?^\1\2/gm, '')
    .match(/^#{1,6} .+$/gm) ?? []) {
    const text = line
      .replace(/^#+ /, '')
      .replace(/ #+$/, '')
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/[*`]/g, '')
      .trim()
    const id = slugger.slug(text)
    const part = /^## Part (\d+)\b/.exec(line)?.[1]
    if (part && !ids.has(part)) ids.set(part, id)
  }
  return ids
}

/** @returns {{ source: string, destination: string }[]} */
export function oldAddresses() {
  /** @type {Map<string, string>} */
  const found = new Map()
  for (const file of readdirSync(DIR)
    .filter(f => f.endsWith('.md'))
    .sort()) {
    const id = `guides/${file.replace(/\.md$/, '')}`
    if (redirectedGuides.has(id)) continue
    const [, head = '', ...body] = readFileSync(`${DIR}/${file}`, 'utf8').split(
      /^---\s*$/m
    )
    const url = head.match(
      /^source:\s*["']?(https:\/\/(?:workshops|jams)\.hackclub\.com\/[^"'\s]*)/m
    )?.[1]
    if (!url) continue
    const path = new URL(url).pathname.replace(/\/$/, '')
    if (
      OURS.has(path.split('/')[1] ?? '') ||
      !/^[\w/.-]+$/.test(path) ||
      found.has(path)
    )
      continue
    found.set(path, `/${id}/`)
    // Each part of a jam had a page of its own.
    if (path.startsWith('/batch/'))
      for (const [part, anchor] of partIds(body.join('---')))
        found.set(`${path}/part-${part}`, `/${id}/#${anchor}`)
  }
  for (const file of readdirSync(TRANSLATIONS)
    .filter(f => f.endsWith('.md'))
    .sort()) {
    const [guide, locale] = file.split('.')
    const url = readFileSync(`${TRANSLATIONS}/${file}`, 'utf8').match(
      /^source: "(https:\/\/workshops\.hackclub\.com\/[^"]*\/[^"]*)"/m
    )?.[1]
    if (url)
      found.set(
        new URL(url).pathname.replace(/\/$/, ''),
        `/guides/${guide}/${locale}/`
      )
  }
  for (const [path, to] of Object.entries(MOVED)) found.set(path, to)
  for (const [path, part] of Object.entries(RETIRED))
    found.set(`/${path}`, `/retired/#${part}`)
  // A guide that has moved since: go straight to where it is now.
  return [...found].map(([source, destination]) => ({
    source,
    destination: redirects[destination.replace(/\/$/, '')] ?? destination
  }))
}
