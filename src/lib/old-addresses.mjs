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

// Old addresses of guides taken off the site in the quality review (src/lib/redirects.mjs), by where each goes now.
const REVIEWED = {
  '/?topic=AI#guides': `
    /batch/artificial-intelligence /batch/artificial-intelligence/part-1 /batch/artificial-intelligence/part-2
    /batch/artificial-intelligence/part-3 /batch/artificial-intelligence/part-4 /jam/web-ai-comic`,
  '/?topic=Bots#guides': `
    /discord_message_bot /hello_bot /pyramid_discord_bot /selenium /slack_pfp /wikibot`,
  '/?topic=CAD#guides': `
    /batch/3d-armory /batch/3d-armory/part-1 /batch/3d-armory/part-2 /jam/bakebuild`,
  '/?topic=Clubs#guides': `
    /jam/3d-club-village /leadership_team /mentorship_outreach /rick_roll_leader`,
  '/?topic=Games#guides': `
    /battleship /clicker_game /clicker_game/es-xl /dice_rolling /dicegamereactnative /dungeon_crawler /find_bigfoot
    /jam/godot-platformer /jam/kaboom-game /jam/story-game /jam/wizard-orpheus /kaboom /mad_libs /memory_game
    /memory_game/pt-br /minecraft_modding /orpheus_run /pacman_game /python_snake /rock_paper_scissors
    /save_hack_club_bank /space_game /twine`,
  '/?topic=Hardware#guides': `
    /blink /coffin_dance_arduino /coffin_dance_arduino/pt-br /control_an_led /intro_to_raspi /iotworkshop
    /line_following_robot /remote_viewing_raspi /seven_segment_display /temperature_monitor /uno`,
  '/?topic=PCB#guides': `
    /batch/sparkletilt-pcb /batch/sparkletilt-pcb/part-1 /batch/sparkletilt-pcb/part-2 /batch/sparkletilt-pcb/part-3
    /batch/sparkletilt-pcb/part-4 /jam/components-in-a-cap`,
  '/?topic=Software#guides': `
    /3d_mountain /3d_mountain/es-xl /fibonacci_sequence /jam/erc-20-token /py_christmas /python_data_viz
    /python_data_viz/pt-br /python_password_generator /python_pokedex /python_stock_viewer /python_turtle
    /read_the_internet /robot_emails /scalable_snowman /shared_clipboard /smart_calculator`,
  '/?topic=Terminal#guides': `
    /cli_app_with_nodejs /firstnpmpackage /hcload /linux_on_a_stick`,
  '/?topic=Tools#guides': `
    /your_first_ship`,
  '/?topic=Web#guides': `
    /batch/oscillart /batch/oscillart/part-1 /batch/oscillart/part-2 /batch/oscillart/part-3 /batch/oscillart/part-4
    /batch/oscillart/part-5 /batch/oscillart/part-6 /batch/oscillart/part-7 /batch/webOS /batch/webOS/part-1
    /batch/webOS/part-2 /batch/webOS/part-3 /batch/webOS/part-4 /batch/webOS/part-5 /bitex /chrome_extension
    /collaborative_sketch /color_scheme_generator /contact_form_serverless /dashboard /dawgshop /full_stack_todo_app
    /full_stack_todo_app/pt-br /functional_programming_1 /functional_programming_2 /functional_programming_3
    /getting_started_with_react /jam/3d-website /jam/building-social-media-apps /jam/colorful-grammar
    /jam/custom-snowglobe /jam/online-store /jam/speak-colors /jam/voxel-animation /jam/web-ar /json_db /kahoot
    /login_auth /login_auth/pt-br /nextjs_dashboard /painting_app /password_generator /personal_website_2 /pixel_art_pad
    /pomodoro_app /populous_cities /popup_chrome_extension /preface /pycuriosity /react_calendar /react_hooks
    /reverse_workshop_generative_art /reverse_workshop_generative_art/es-xl /rick_roll /simple_clock /speak_colors/pt-br
    /speech_recognition /spinning_wheel /stopwatch /stopwatch/pt-br /stressed_ball /stressed_ball/es-xl /vr_worlds
    /vr_worlds/pt-br /web_scraping /webcomponents /website_mockup_generator`,
  '/guides/atari-breakout': `
    /javascript_snake`,
  '/guides/christmas-ornament-pcb': `
    /jam/hacker-card`,
  '/guides/dodge': `
    /platformer`,
  '/guides/fetch-a-hack-clubber': `
    /nextjs_starter /nextjs_starter/es-xl`,
  '/guides/guide-to-web-dev-02-css-basics': `
    /responsive_navbar /responsive_navbar/pt-br /scrapbook_css /scrapbook_css/pt-br`,
  '/guides/macondo-docs-en-usb-hub-index': `
    /batch/usb-hub /batch/usb-hub/part-1 /batch/usb-hub/part-2`,
  '/guides/pixl-130-first-site': `
    /personal_website /personal_website/es-xl /personal_website/pt-br`,
  '/guides/rust-getting-started': `
    /rust_text_game /rust_text_game/pt-br`,
  '/guides/sound-galaxy': `
    /jam/splatter-paint /muse /muse/es-xl /splatter_paint/es-xl /splatter_paint/pt-br`,
  '/guides/sprig-getting-started': `
    /batch/sprig /batch/sprig/part-1 /batch/sprig/part-2 /batch/sprig/part-3 /batch/sprig/part-4 /sprig /sprig/es-xl
    /sprig/pt-br`,
  '/guides/synth': `
    /tunes`,
  '/guides/teachable-machine': `
    /digit_recognition`,
  '/guides/tree-machine': `
    /jam/particle-physics`,
  '/guides/weather-app': `
    /weather_grapher`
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
