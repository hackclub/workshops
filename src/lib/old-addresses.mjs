// The addresses things had on the sites they came from: workshops.hackclub.com/blink/ and jams.hackclub.com/jam/<name>.
// A guide's `source` says where it first lived, so every one of those addresses can lead to the guide's page here.
// It matters once this site answers on workshops.hackclub.com (and jams sends its visitors there): no link breaks.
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
  '/control_an_led': '/guides/intro-to-raspi/',
  '/draw_dino': '/guides/draw-a-dino/',
  '/git_and_github': '/guides/guide-to-web-dev-04-git-and-github/',
  '/github_pages': '/guides/guide-to-web-dev-05-deploying-a-site/',
  '/hcload': '/guides/cli-app-with-nodejs/',
  '/hosting': '/guides/guide-to-web-dev-05-deploying-a-site/',
  '/kahoot': '/guides/kuizzy/',
  '/leadership_team_br': '/guides/leadership-team/pt-br/',
  '/make_a_sprig_game': '/guides/sprig-first-game/',
  '/maze': '/guides/pico-8-maze/',
  '/minecraft_modding': '/guides/hackcraft-first-mod/',
  '/particle_physics': '/guides/particle-physics/',
  '/personal_website_2': '/guides/personal-website/',
  '/portfolio': '/guides/personal-website/',
  '/preface': '/guides/learning-resources/',
  '/selenium': '/guides/selenium-cookie-clicker/',
  '/set_up_raspi': '/guides/intro-to-raspi/',
  '/speak_colors': '/guides/speak-colors/',
  '/splatter_paint': '/guides/splatter-paint/',
  '/your_first_ship': '/guides/share-your-project/',
  '/jam/animated-3d-model': '/guides/3d-models-with-zdog/',
  '/jam/onboard-grant': '/ysws/onboard/',
  '/jam/sound-galaxy': '/guides/sound-galaxy/',
  '/submit-a-workshop': '/docs/write/',
  '/workshop-bounty': '/docs/write/',
  '/privacy': '/privacy-and-terms/',
  '/conduct/english': '/conduct/',
  '/leader-newsletters/archived-newsletters': '/leader-newsletters/',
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

// Old addresses of guides taken off the site in the quality review (src/lib/redirects.mjs), by where each goes now.
const REVIEWED = {
  '/?topic=AI#guides': `
    /jam/web-ai-comic`,
  '/?topic=Clubs#guides': `
    /rick_roll_leader`,
  '/?topic=Games#guides': `
    /jam/wizard-orpheus /save_hack_club_bank /craps_simulator`,
  '/?topic=PCB#guides': `
    /jam/components-in-a-cap`,
  '/?topic=Software#guides': `
    /jam/erc-20-token /shared_clipboard`,
  '/?topic=Web#guides': `
    /batch/webOS /batch/webOS/part-1 /batch/webOS/part-2 /batch/webOS/part-3 /batch/webOS/part-4 /batch/webOS/part-5
    /rick_roll`,
  '/guides/3d-website/': `
    /jam/web-ar /vr_worlds /vr_worlds/pt-br`,
  '/guides/braize-browser-extension/': `
    /popup_chrome_extension`,
  '/guides/custom-devboard/': `
    /batch/sparkletilt-pcb /batch/sparkletilt-pcb/part-1 /batch/sparkletilt-pcb/part-2 /batch/sparkletilt-pcb/part-3
    /batch/sparkletilt-pcb/part-4`,
  '/guides/dashboard/': `
    /nextjs_dashboard`,
  '/guides/discord-message-bot/': `
    /pyramid_discord_bot /hello_bot`,
  '/guides/drawing-shapes/': `
    /python_turtle`,
  '/guides/flask-login/': `
    /passwordcracker`,
  '/guides/guide-to-web-dev-02-css-basics/': `
    /scrapbook_css /scrapbook_css/pt-br`,
  '/guides/guide-to-web-dev-03-javascript-basics/': `
    /dawgshop /functional_programming_1 /functional_programming_2 /functional_programming_3`,
  '/guides/kaboom-game/': `
    /kaboom`,
  '/guides/blinky-board-easyeda/': `
    /batch/usb-hub /batch/usb-hub/part-1 /batch/usb-hub/part-2`,
  '/guides/pico-8-maze/': `
    /pacman_game`,
  '/guides/pixl-280-react-native/': `
    /dicegamereactnative`,
  '/guides/react-calendar/': `
    /getting_started_with_react`,
  '/guides/react-hooks/': `
    /color_scheme_generator`,
  '/guides/robot-emails/': `
    /contact_form_serverless`,
  '/guides/set-up-bash-on-windows-with-wsl/': `
    /linux_on_a_stick`,
  '/guides/sound-galaxy/': `
    /muse /muse/es-xl`,
  '/guides/sprig-first-game/': `
    /batch/sprig /batch/sprig/part-1 /batch/sprig/part-2 /batch/sprig/part-3 /batch/sprig/part-4`,
  '/guides/teachable-machine/': `
    /batch/artificial-intelligence /batch/artificial-intelligence/part-1 /batch/artificial-intelligence/part-2
    /batch/artificial-intelligence/part-3 /batch/artificial-intelligence/part-4`,
  '/guides/tic-tac-toe/': `
    /rock_paper_scissors`,
  '/guides/web-scraping/': `
    /read_the_internet`,
  '/guides/quotes-generator/': `
    /flask_quote_generator /flask_quote_generator/pt-br`,
  '/guides/stressed-ball/': `
    /reverse_workshop_generative_art /reverse_workshop_generative_art/es-xl`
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
  for (const [to, paths] of Object.entries(REVIEWED))
    for (const path of paths.trim().split(/\s+/)) found.set(path, to)
  // A guide that has moved since: go straight to where it is now.
  return [...found].map(([source, destination]) => ({
    source,
    destination: redirects[destination.replace(/\/$/, '')] ?? destination
  }))
}
