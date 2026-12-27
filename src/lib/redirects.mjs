// Old guide addresses and where they go now. next.config.ts serves these as redirects, and every list of
// guides (the sidebar, the home page's library, search counts and the API) leaves out a guide whose address is
// here, so a card never opens a different guide from the one it names.
/** @type {Record<string, string>} */
const moved = {
  '/contribute': '/docs/write/',
  ...Object.fromEntries(
    [
      'faq',
      'ps-a-note',
      'project-funding',
      'travel-stipends',
      'submit-ideas',
      'submit-ship-it'
    ].map(n => [`/guides/fallen-${n}`, '/ysws/fallen/'])
  ),
  ...Object.fromEntries(
    [
      'about-cost',
      'badges',
      'faq',
      'parents',
      'getting-started',
      'overview',
      'projects',
      'reviews',
      'shop',
      'submission-guidelines',
      'travel'
    ].map(n => [`/guides/stasis-${n}`, '/ysws/stasis/'])
  ),
  ...Object.fromEntries(
    ['hardware', 'project-tiers', 'becoming-a-super-hardware-builder'].map(
      n => [`/guides/stardance-hardware-${n}`, '/ysws/stardance/']
    )
  ),
  '/guides/stardance-software-in-stardance-101': '/ysws/stardance/',
  ...Object.fromEntries(
    [
      'arcade',
      'bad-ui',
      'big-red-button',
      'bot',
      'chatterbox',
      'demoscene',
      'emulator',
      'fractal',
      'gift',
      'growth',
      'homepage',
      'instrument',
      'journal',
      'language',
      'lightweight',
      'low-level',
      'multiplayer',
      'quiz',
      'retro',
      'rhythm',
      'shader',
      'snowfall',
      'ssh',
      'toolbox',
      'userscript',
      'visualizer',
      'wallpaper',
      'weird-storage'
    ].map(n => [`/guides/the-${n}-card`, '/ysws/crescent/'])
  ),
  '/guides/hosting': '/guides/guide-to-web-dev-05-deploying-a-site',
  ...Object.fromEntries(
    [
      'faq',
      'getting-started',
      'rules',
      'shipping-submitting',
      'the-shop',
      'what-counts-as-a-science-project'
    ].map(n => [`/guides/cubed-${n}`, '/ysws/cubed/'])
  ),
  '/guides/orpheus': '/orpheus/',
  '/guides/pixl-250-html': '/guides/guide-to-web-dev-01-html-basics',
  '/guides/embassy-more-resources': '/guides/learning-resources',
  '/guides/twisted-docs-midi': '/guides/midi-keyboard',
  '/guides/maze': '/guides/pico-8-maze',
  '/guides/stern-docs-immich': '/guides/immich',
  '/guides/stern-docs-jellyfin': '/guides/jellyfin',
  '/guides/stern-docs-minecraft-server': '/guides/minecraft-server',
  '/guides/stern-docs-navidrome': '/guides/navidrome',
  '/guides/stern-docs-pi-hole': '/guides/pi-hole',
  '/guides/stern-docs-tubearchivist': '/guides/tube-archivist',
  '/guides/sprig-getting-started-workshop': '/guides/sprig-getting-started',
  '/guides/macondo-docs-en-minecraft-modding': '/guides/minecraft-modding',
  '/guides/jolts-guides-devboard-02-usb-c': '/guides/custom-devboard',
  '/guides/jolts-guides-devboard-03-crystal': '/guides/custom-devboard',
  '/guides/jolts-guides-devboard-09-fabrication': '/guides/custom-devboard',
  '/guides/jolts-guides-devboard-index': '/guides/custom-devboard',
  '/guides/jolts-guides-devboard-05-io-headers': '/guides/custom-devboard',
  '/guides/jolts-guides-devboard-06-footprints': '/guides/custom-devboard',
  '/guides/jolts-guides-devboard-10-hand-soldering': '/guides/custom-devboard',
  '/guides/jolts-guides-devboard-04-flash': '/guides/custom-devboard',
  '/guides/jolts-guides-devboard-08-silkscreen': '/guides/custom-devboard',
  '/guides/jolts-guides-devboard-07-pcb-layout': '/guides/custom-devboard',
  '/guides/jolts-guides-devboard-01-schematic': '/guides/custom-devboard',
  '/guides/jolts-guides-flight-controller-01-planning':
    '/guides/flight-controller',
  '/guides/jolts-guides-flight-controller-09-pcb-layout':
    '/guides/flight-controller',
  '/guides/jolts-guides-flight-controller-10-routing':
    '/guides/flight-controller',
  '/guides/jolts-guides-flight-controller-04-regulators':
    '/guides/flight-controller',
  '/guides/jolts-guides-flight-controller-03-usb-charger':
    '/guides/flight-controller',
  '/guides/jolts-guides-flight-controller-13-firmware':
    '/guides/flight-controller',
  '/guides/jolts-guides-flight-controller-05-sensors':
    '/guides/flight-controller',
  '/guides/jolts-guides-flight-controller-12-fabrication':
    '/guides/flight-controller',
  '/guides/jolts-guides-flight-controller-07-mcu-schematic':
    '/guides/flight-controller',
  '/guides/jolts-guides-flight-controller-11-finishing':
    '/guides/flight-controller',
  '/guides/jolts-guides-flight-controller-02-lcsc-script':
    '/guides/flight-controller',
  '/guides/jolts-guides-flight-controller-08-footprints':
    '/guides/flight-controller',
  '/guides/jolts-guides-flight-controller-06-stm32cubemx':
    '/guides/flight-controller',
  '/guides/jolts-guides-split-keyboard-01-libraries': '/guides/split-keyboard',
  '/guides/jolts-guides-split-keyboard-02-schematic': '/guides/split-keyboard',
  '/guides/jolts-guides-split-keyboard-03-footprints': '/guides/split-keyboard',
  '/guides/jolts-guides-split-keyboard-index': '/guides/split-keyboard',
  '/guides/twisted-docs-flightcontroller': '/guides/flight-controller',
  '/guides/embassy-flask': '/guides/make-a-web-app-with-flask',
  '/guides/flask-quote-generator': '/guides/kanye-rest-quote-generator',
  '/guides/pixl-120-first-project': '/guides/pixl-130-first-site',
  '/guides/embassy-readme': '/guides/markdown-files',
  '/guides/write-a-readme': '/guides/markdown-files',
  '/guides/tty-start': '/ysws/tty/',
  '/guides/horizons-faq': '/ysws/horizons/',
  '/guides/stardance-ive-set-up-my-account-now-what': '/ysws/stardance/',
  '/guides/stardance-virality-bonus': '/ysws/stardance/',
  '/guides/embassy-website': '/guides/pixl-130-first-site',
  '/guides/portfolio': '/guides/personal-website',
  '/guides/git-and-github': '/guides/guide-to-web-dev-04-git-and-github',
  '/guides/github-pages': '/guides/guide-to-web-dev-05-deploying-a-site',
  '/guides/fallen-faq': '/ysws/fallen/',
  '/guides/fallen-ps-a-note': '/ysws/fallen/',
  '/guides/fallen-project-funding': '/ysws/fallen/',
  '/guides/fallen-travel-stipends': '/ysws/fallen/',
  '/guides/fallen-submit-ideas':
    '/guides/fallen-tamagotchi-how-to-make-your-own-tamagotchi-pet',
  '/guides/fallen-submit-ship-it': '/ysws/fallen/',
  '/guides/stardance-hardware-becoming-a-super-hardware-builder':
    '/ysws/stardance/',
  '/guides/stardance-hardware-hardware': '/ysws/stardance/',
  '/guides/stardance-hardware-project-tiers': '/ysws/stardance/',
  '/guides/stasis-about-cost': '/ysws/stasis/',
  '/guides/stasis-badges': '/ysws/stasis/',
  '/guides/stasis-faq': '/ysws/stasis/',
  '/guides/stasis-parents': '/ysws/stasis/',
  '/guides/stasis-getting-started': '/ysws/stasis/',
  '/guides/stasis-overview': '/ysws/stasis/',
  '/guides/stasis-reviews': '/ysws/stasis/',
  '/guides/stasis-shop': '/ysws/stasis/',
  '/guides/stasis-submission-guidelines': '/ysws/stasis/',
  '/guides/stasis-travel': '/ysws/stasis/',
  '/guides/stardance-hardware-starting-your-hardware-project':
    '/ysws/stardance/',
  '/guides/stasis-project-ideas': '/ysws/stasis/',
  '/guides/stasis-projects': '/ysws/stasis/',
  '/guides/stasis-sourcing-parts': '/ysws/stasis/',
  '/guides/twisted-docs-index': '/guides/macondo-docs-en-usb-hub-index',
  '/guides/jolts-guides-keeb-index': '/guides/mechanical-keyboard',
  '/guides/embassy-gamemaker': '/guides/make-a-game-in-gamemaker',
  '/guides/embassy-godot': '/guides/godot-platformer',
  '/guides/stasis-devboard': '/guides/custom-devboard',
  '/guides/twisted-docs-devboard': '/guides/custom-devboard',
  '/guides/stasis-split-keyboard': '/guides/split-keyboard',
  '/guides/stasis-squeak': '/guides/squeak',
  '/guides/twisted-docs-squeak': '/guides/squeak',
  '/guides/twisted-docs-qmk': '/guides/qmk-on-a-keyboard',
  '/guides/twisted-docs-lora': '/guides/lora-puck',
  '/guides/stasis-blinky': '/guides/blinky-board-kicad',
  '/guides/twisted-docs-blinky': '/guides/blinky-board-kicad',
  '/guides/twisted-docs-blinkyeda': '/guides/blinky-board-easyeda',
  '/guides/twisted-docs-ordering': '/guides/macondo-docs-en-usb-hub-ordering',
  '/guides/twisted-docs-pcb': '/guides/macondo-docs-en-usb-hub-pcb',
  '/guides/twisted-docs-schematics':
    '/guides/macondo-docs-en-usb-hub-schematics',
  '/guides/sprig-v1-0': '/guides/sprig-v1-1',
  '/guides/set-up-raspi': '/guides/intro-to-raspi',
  '/guides/fallen-later-firmware':
    '/guides/fallen-firmware-set-up-the-arduino-ide',
  '/guides/fallen-later-design-a-case': '/guides/fallen-cad-design-the-case',
  '/guides/fallen-cad-sketch-the-case': '/guides/fallen-cad-design-the-case',
  '/guides/fallen-cad-cut-the-holes': '/guides/fallen-cad-design-the-case',
  '/guides/fallen-cad-build-the-shell': '/guides/fallen-cad-design-the-case',
  '/guides/fallen-cad-tips': '/guides/fallen-cad-design-the-case',
  '/guides/twisted-docs-nest-guide': '/guides/nest',
  '/guides/squeak-onshape-mouse': '/guides/squeak'
}

// Guides taken off the site in the quality review of December 2026, by where each address goes now.
// The files are in the git history.
const REVIEWED = {
  '/?topic=AI#guides': `
    ai-docs-api-reference ai-docs-getting-started ai-docs-replicate ai-docs-using-with-vercel-ai-sdk ai-docs-web-search
    artificial-intelligence catch-fraud-with-machine-learning caught-slacking-with-machine-learning
    toolsmith-javascript-mcp toolsmith-python-mcp web-ai-comic`,
  '/?topic=Bots#guides': `
    discord-message-bot hello-bot pyramid-discord-bot selenium selenium-cookie-clicker ship-docs-chat-bots-discord
    ship-docs-chat-bots-slack ship-docs-chat-bots-telegram slack-pfp wikibot`,
  '/?topic=CAD#guides': `
    3d-armory bakebuild jus-study-stationery-organiser shipfinity-freecad shipfinity-onshape squeak`,
  '/?topic=Clubs#guides': `
    3d-club-village club-development-teams club-explaining-hacking club-fairs club-fundraising club-growing-attendance
    club-marketing club-teaching-kids-to-code leadership-team leadership-team/pt-br mentorship-outreach rick-roll-leader
    slash-z-guide-2-scheduled-meetings`,
  '/?topic=Games#guides': `
    asset-libraries-sprites-backgrounds-etc battleship change-minecraft-with-mixins circuitpython-pet-game clicker-game
    clicker-game/es-xl dice-rolling dicegamereactnative dungeon-crawler find-bigfoot godot-platformer
    hackcraft-first-mod kaboom kaboom-game mad-libs making-a-text-adventure-game memory-game memory-game/pt-br
    minecraft-modding orpheus-run pacman-game python-snake rock-paper-scissors save-hack-club-bank space-game story-game
    storyboard-quickstart-guide storytelling-101 twine unreal-engine-2d-game unreal-engine-getting-started
    wizard-orpheus`,
  '/?topic=Hardware#guides': `
    balloon-payload-build balloon-payload-testing blink bluetooth-messenger-display coffin-dance-arduino
    coffin-dance-arduino/pt-br control-an-led coral-starting-a-hardware-project fabricate-blare-firmware
    fabricate-midi-keypad hackpad hackpad-adding-components hackpad-assembly hackpad-macropad hackxpansion-first-app
    hackxpansion-first-driver highway-designing-your-own-project intro-to-raspi iotworkshop
    jolts-guides-keeb-01-planning jolts-guides-keeb-02-kicad-setup jolts-guides-keeb-03-schematic
    jolts-guides-keeb-04-footprints jolts-guides-keeb-05-pcb jolts-guides-keeb-06-case
    jolts-guides-tamagotchi-01-getting-started jolts-guides-tamagotchi-02-schematic
    jolts-guides-tamagotchi-03-pcb-layout jolts-guides-tamagotchi-04-footprint-fixes jolts-guides-tamagotchi-05-routing
    jolts-guides-tamagotchi-06-order-your-board jolts-guides-tamagotchi-07-enclosure jolts-guides-tamagotchi-index
    keyboard-design-resources led-circuit-with-a-button led-resistor-circuit line-following-robot mechanical-keyboard
    midi-keyboard qmk-on-a-keyboard remote-viewing-raspi seven-segment-display split-keyboard spotify-display-a-tutorial
    stasis-hermes-i2c-sensor-board temperature-monitor timer-555-circuit torque-what-makes-a-good-project
    twisted-docs-split-keyboard uno verilog-vga-stripes`,
  '/?topic=PCB#guides': `
    capacitive-touch-sensor components-in-a-cap create-your-own-efidget fabricate-devboard flight-controller
    hackxpansion-first-module lora-puck solder-advanced-tutorial solder-getting-started solder-parts sparkletilt-pcb
    stasis-meshtastic-lora twisted-docs-blinky-assembly usb-connector-wiring usb-led-dongle`,
  '/?topic=Software#guides': `
    3d-mountain 3d-mountain/es-xl arm-assembly-with-armlite bootos-global-descriptor-table bootos-make-a-bootloader
    bootos-x86-cpu-modes braize-browser-engine braize-browser-engine-dom-css braize-browser-engine-layout-paint
    create-your-own-programming-language easel-decoding-a-program easel-writing-a-lexer easel-writing-a-parser
    easel-writing-an-interpreter erc-20-token fibonacci-sequence folktale-coding-in-python-basics krita-plugin
    program-in-a-qr-code py-christmas python-data-viz python-data-viz/pt-br python-password-generator python-pokedex
    python-stock-viewer python-turtle raycast-extension-macos raycast-extension-windows read-the-internet robot-emails
    scalable-snowman shared-clipboard ship-docs-desktop-apps-linux ship-docs-libraries-cargo ship-docs-libraries-npm
    ship-docs-libraries-pypi smart-calculator some-assembly-required-6502 some-assembly-required-how-a-cpu-works
    some-assembly-required-math some-assembly-required-uppercaser some-assembly-required-writing-code`,
  '/?topic=Terminal#guides': `
    cli-app-with-nodejs firstnpmpackage hcload linux-basics linux-on-a-stick riceathon-part-1-en-us
    riceathon-part-2-en-us riceathon-part-3-en-us ship-docs-cli ssh-app`,
  '/?topic=Tools#guides': `
    bittorrent braize-browser-buddy folktale-setting-up-spaces-and-python hardware-codex-part-sourcing
    hardware-codex-troubleshooting learning-resources macondo-hardware-tools-and-software project-ysws-guide-writing
    ship-docs-extenstions-hackatime ship-docs-extenstions-vscode stasis-design-resources
    the-checklist-for-making-mass-produced-pcbs twisted-docs-hackatime your-first-ship`,
  '/?topic=Web#guides': `
    3d-website astro-markdown-blog bitex braize-browser-extension building-social-media-apps chrome-extension
    collaborative-sketch color-scheme-generator colorful-grammar contact-form-serverless custom-snowglobe dashboard
    dawgshop design-a-playful-interface dockerfile-react-express express-backend full-stack-todo-app
    full-stack-todo-app/pt-br functional-programming-1 functional-programming-2 functional-programming-3
    getting-started-with-react interactive-christmas-tree json-db kahoot local-first-collaborative-app login-auth
    login-auth/pt-br make-a-web-app-load-faster make-your-own-music-visualizer nextjs-dashboard online-store oscillart
    p5js-snowman painting-app password-generator personal-website-2 pixel-art-pad polygon-3d-website pomodoro-app
    populous-cities popup-chrome-extension preface pycuriosity react-calendar react-christmas-clicker react-hooks
    reverse-workshop-generative-art reverse-workshop-generative-art/es-xl rick-roll ship-docs-browser-extensions-chrome
    ship-docs-browser-extensions-firefox shrink-setting-up-data-uri-app simple-clock speak-colors speak-colors/pt-br
    speech-recognition spinning-wheel stopwatch stopwatch/pt-br stressed-ball stressed-ball/es-xl sveltekit-animal-site
    tonic-make-a-jekyll-theme tribute voxel-animation vr-worlds vr-worlds/pt-br waffles-javascript web-ar web-scraping
    webcomponents webos webos/el-gr website-mockup-generator`,
  '/guides/atari-breakout': `
    javascript-snake`,
  '/guides/beautiful-readmes': `
    share-your-project`,
  '/guides/blot-square-disarray': `
    blot-cubic-disarray`,
  '/guides/carnival-devlog': `
    trek-journaling`,
  '/guides/christmas-ornament-pcb': `
    hacker-card sleepover-first-pcb-heart`,
  '/guides/cupid-first-game': `
    love2d-runner-game`,
  '/guides/designing-for-3d-printing': `
    decorative-cad design-a-case fusion-360-ruler jolts-concepts-hinges-index plan-a-3d-printer
    printboard-onshape-skadis-hook printboard-tinker-skadis-hook`,
  '/guides/dodge': `
    platformer`,
  '/guides/fallen-tamagotchi-design-the-board': `
    fallen-tamagotchi-customize-your-board`,
  '/guides/fallen-tamagotchi-how-to-make-your-own-tamagotchi-pet': `
    fallen-tamagotchi-tutorial`,
  '/guides/fetch-a-hack-clubber': `
    nextjs-starter nextjs-starter/es-xl`,
  '/guides/gamemaker-platformer-heidi-jump': `
    make-a-game-in-gamemaker`,
  '/guides/guide-first-meeting': `
    club-first-meeting-prep club-first-meeting-talk guide-student-signups guide-workshop-day`,
  '/guides/guide-second-meeting': `
    club-ctf-meetings club-discussion-meetings club-engaging-members club-hardware-meetings guide-events-readme
    guide-hack-day guide-meetings-readme`,
  '/guides/guide-teacher-sponsor': `
    guide-venue`,
  '/guides/guide-to-web-dev-02-css-basics': `
    responsive-navbar responsive-navbar/pt-br scrapbook-css scrapbook-css/pt-br tailwind-css`,
  '/guides/hardware-codex-schematic-practices': `
    hardware-codex-design-tips stasis-design-tips`,
  '/guides/kicad-tutorial': `
    blinky-board-easyeda blinky-board-kicad custom-devboard hardware-codex-symbol-design`,
  '/guides/macondo-docs-en-usb-hub-index': `
    easyeda-tutorial usb-hub`,
  '/guides/make-a-bom': `
    twisted-docs-bom`,
  '/guides/minecraft-shaders-5-shadows': `
    minecraft-shaders-6-fog`,
  '/guides/nest-systemd': `
    nest nest-docker nest-pm2`,
  '/guides/ordering-your-pcb': `
    hardware-codex-ordering jlcpcb-cost-optimizing jlcpcb-order-settings twisted-docs-jlc-ordering`,
  '/guides/persisting-container-data': `
    docker-basics how-compose-works what-is-a-container`,
  '/guides/pixl-130-first-site': `
    boba-drops macondo-personal-website personal-website personal-website/es-xl personal-website/pt-br
    stardance-personal-site`,
  '/guides/rust-getting-started': `
    rust-egui-desktop-app rust-ratatui-tui rust-text-game rust-text-game/pt-br`,
  '/guides/ship-docs-web-vercel': `
    guide-to-web-dev-05-deploying-a-site`,
  '/guides/sound-galaxy': `
    muse muse/es-xl splatter-paint splatter-paint/es-xl splatter-paint/pt-br`,
  '/guides/sprig-first-game': `
    sprig-maze-game-characters-enemies-maps sprig-maze-game-mechanics sprig-sokoban-tutorial`,
  '/guides/sprig-getting-started': `
    running-a-sprig-workshop running-a-sprig-workshop/es-xl running-a-sprig-workshop/pt-br sprig
    sprig-how-to-grow-a-sprig`,
  '/guides/stardance-github-repository': `
    club-git-meeting embassy-git-and-github guide-to-web-dev-04-git-and-github making-your-first-commit
    set-up-git-and-push-your-first-project`,
  '/guides/stardance-good-git-commits': `
    a-guide-to-git-commits coral-good-git-commits`,
  '/guides/stardance-great-readme': `
    prepare-your-hardware-project-repository`,
  '/guides/stardance-make-a-slack-bot': `
    pixl-260-slack`,
  '/guides/synth': `
    tunes`,
  '/guides/teachable-machine': `
    digit-recognition image-classifier-website`,
  '/guides/tree-machine': `
    particle-physics`,
  '/guides/weather-app': `
    weather-grapher`,
  '/guides/widget-rust-improvement-engine': `
    widget-page-color-picker`,
  '/ysws/bashed/': `
    how-to-fish`,
  '/ysws/blot/': `
    blot-cellular-automata blot-draw-a-tree blot-joy-division blot-roots blot-triangle-mesh`,
  '/ysws/cloudfall/': `
    cloudfall-self-hosting-basics dvd-and-blu-ray-ripping hardlinks-and-instant-moves-atomic-moves jellyfin
    minecraft-server navidrome pi-hole self-hosting`,
  '/ysws/coral/': `
    coral-how-to-present-different-project-types coral-starting-a-software-project`,
  '/ysws/fallen/': `
    fallen-cad-design-the-case fallen-firmware-draw-it-and-run-it fallen-firmware-make-it-react
    fallen-firmware-match-the-pins-to-your-schematic fallen-firmware-set-up-the-arduino-ide
    fallen-firmware-set-up-the-pet`,
  '/ysws/highway/': `
    double-row-keyboards easyeda-2-kicad-guide jukebox keyboard the-anicept-vex-my-adventures-with-a-corexy-3d-printer`,
  '/ysws/macondo/': `
    get-your-own-domain software-setup`,
  '/ysws/pixl/': `
    pixl-270-roblox pixl-280-react-native pixl-290-pixel-art pixl-300-hackatime pixl-building pixl-getting-unstuck`,
  '/ysws/playground/': `
    playground-throw`,
  '/ysws/raspapi/': `
    cloudflare-tunnels-selfhosted codespaces go-standard-library making-an-api-in-c-with-mongoose ngrok-selfhosted
    python-with-fastapi-and-uv`,
  '/ysws/shredder/': `
    build-a-rhythm-game-in-godot map-notes-to-a-song-with-godot-s-midi-plugin shredder-beepbox-guide`,
  '/ysws/snowglobe/': `
    snowglobe-react-web-design snowglobe-renpy-visual-novel`,
  '/ysws/stardance/': `
    stardance-blare-alarm-clock stardance-build-your-own-blog stardance-give-your-website-a-pulse
    stardance-make-a-warioware-game`,
  '/ysws/tty/': `
    tty-bubbletea tty-opentui`,
  '/ysws/waypoint/': `
    waypoint-event-based-keyboard-teleop waypoint-polish-ros2-package waypoint-ros2-message-types`
}
const reviewed = Object.fromEntries(
  Object.entries(REVIEWED).flatMap(([to, names]) =>
    names
      .trim()
      .split(/\s+/)
      .map(name => [`/guides/${name}`, to])
  )
)

// An older redirect that led to one of them goes straight to where it goes now.
/** @type {Record<string, string>} */
export const redirects = Object.fromEntries(
  Object.entries({ ...moved, ...reviewed }).map(([from, to]) => [
    from,
    reviewed[to.replace(/\/$/, '')] ?? to
  ])
)

/** Guide slugs like "guides/portfolio" whose address redirects to another page. */
export const redirectedGuides = new Set(
  Object.keys(redirects)
    .filter(from => from.startsWith('/guides/'))
    .map(from => from.slice(1).replace(/\/$/, ''))
)
