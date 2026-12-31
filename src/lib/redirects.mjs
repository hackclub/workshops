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
  '/guides/sprig-getting-started-workshop': '/guides/sprig-first-game',
  '/guides/macondo-docs-en-minecraft-modding': '/guides/hackcraft-first-mod',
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
  '/guides/squeak-onshape-mouse': '/guides/squeak',
  '/guides/control-an-led': '/guides/intro-to-raspi',
  '/guides/kahoot': '/guides/kuizzy',
  '/guides/selenium': '/guides/selenium-cookie-clicker',
  '/guides/hcload': '/guides/cli-app-with-nodejs',
  '/guides/slash-z-guide-2-scheduled-meetings': '/guides/guide-meetings-readme',
  '/guides/minecraft-modding': '/guides/hackcraft-first-mod',
  '/guides/personal-website-2': '/guides/personal-website',
  '/guides/guide-events-readme': '/guides/guide-venue',
  '/guides/your-first-ship': '/guides/share-your-project',
  '/guides/preface': '/guides/learning-resources',
  '/guides/jukebox': '/ysws/highway/',
  '/guides/keyboard': '/guides/mechanical-keyboard',
  '/guides/the-checklist-for-making-mass-produced-pcbs':
    '/guides/hardware-codex-ordering',
  '/guides/braize-browser-buddy': '/guides/braize-browser-extension',
  '/guides/folktale-coding-in-python-basics':
    '/guides/making-a-text-adventure-game',
  '/guides/twisted-docs-split-keyboard': '/guides/split-keyboard',
  '/guides/twisted-docs-bom': '/guides/make-a-bom',
  '/guides/fabricate-blare-firmware': '/guides/stardance-blare-alarm-clock',
  '/guides/sprig-getting-started': '/guides/sprig-first-game',
  '/guides/stasis-design-tips': '/guides/hardware-codex-design-tips'
}

// Guides taken off the site in the quality review of December 2026, by where each address goes now.
// The files are in the git history.
const REVIEWED = {
  '/?topic=AI#guides': `
    web-ai-comic`,
  '/?topic=CAD#guides': `
    squeak`,
  '/?topic=Clubs#guides': `
    rick-roll-leader`,
  '/?topic=Games#guides': `
    craps-simulator save-hack-club-bank wizard-orpheus`,
  '/?topic=Hardware#guides': `
    balloon-payload-build hackxpansion-first-app hackxpansion-first-driver`,
  '/?topic=PCB#guides': `
    components-in-a-cap hackxpansion-first-module`,
  '/?topic=Software#guides': `
    braize-browser-engine braize-browser-engine-dom-css braize-browser-engine-layout-paint erc-20-token krita-plugin
    program-in-a-qr-code shared-clipboard`,
  '/?topic=Tools#guides': `
    bittorrent hardware-codex-troubleshooting the-checklist-for-making-mass-produced-pcbs`,
  '/?topic=Web#guides': `
    express-backend make-a-web-app-load-faster rick-roll shrink-setting-up-data-uri-app webos webos/el-gr`,
  '/docs/learning-resources/': `
    learning-resources preface`,
  '/docs/place-to-code/': `
    place-to-code`,
  '/docs/write/': `
    project-ysws-guide-writing`,
  '/guides/3d-website': `
    vr-worlds vr-worlds/pt-br web-ar`,
  '/guides/ai-docs-getting-started': `
    ai-docs-replicate ai-docs-using-with-vercel-ai-sdk`,
  '/guides/bakebuild': `
    jus-study-stationery-organiser`,
  '/guides/bash-conditionals': `
    how-to-fish`,
  '/guides/blinky-board-easyeda': `
    macondo-docs-en-usb-hub-index macondo-docs-en-usb-hub-ordering macondo-docs-en-usb-hub-pcb
    macondo-docs-en-usb-hub-schematics usb-hub`,
  '/guides/blinky-board-kicad': `
    sleepover-first-pcb-heart solder-advanced-tutorial timer-555-circuit`,
  '/guides/blot-square-disarray': `
    blot-cubic-disarray`,
  '/guides/bootos-make-a-bootloader': `
    bootos-global-descriptor-table bootos-x86-cpu-modes`,
  '/guides/braize-browser-extension': `
    popup-chrome-extension widget-page-color-picker widget-rust-improvement-engine`,
  '/guides/clicker-game': `
    react-christmas-clicker`,
  '/guides/cloudfall-self-hosting-basics': `
    self-hosting`,
  '/guides/cloudflare-tunnels-selfhosted': `
    ngrok-selfhosted`,
  '/guides/club-marketing': `
    club-fairs club-growing-attendance guide-student-signups`,
  '/guides/coral-starting-a-hardware-project': `
    highway-designing-your-own-project`,
  '/guides/create-your-own-programming-language': `
    easel-decoding-a-program`,
  '/guides/custom-devboard': `
    fabricate-devboard sparkletilt-pcb`,
  '/guides/dashboard': `
    nextjs-dashboard`,
  '/guides/designing-for-3d-printing': `
    decorative-cad`,
  '/guides/discord-message-bot': `
    hello-bot pyramid-discord-bot`,
  '/guides/drawing-shapes': `
    python-turtle`,
  '/guides/embassy-git-and-github': `
    set-up-git-and-push-your-first-project`,
  '/guides/fabricate-midi-keypad': `
    midi-keyboard`,
  '/guides/fallen-tamagotchi-how-to-make-your-own-tamagotchi-pet': `
    fallen-tamagotchi-tutorial jolts-guides-tamagotchi-01-getting-started jolts-guides-tamagotchi-02-schematic
    jolts-guides-tamagotchi-03-pcb-layout jolts-guides-tamagotchi-04-footprint-fixes jolts-guides-tamagotchi-05-routing
    jolts-guides-tamagotchi-06-order-your-board jolts-guides-tamagotchi-07-enclosure jolts-guides-tamagotchi-index`,
  '/guides/flask-login': `
    passwordcracker`,
  '/guides/go-first-program': `
    go-setup`,
  '/guides/guide-first-meeting': `
    club-first-meeting-prep club-first-meeting-talk`,
  '/guides/guide-second-meeting': `
    club-discussion-meetings club-hardware-meetings guide-events-readme slash-z-guide-2-scheduled-meetings`,
  '/guides/guide-teacher-sponsor': `
    guide-venue`,
  '/guides/guide-to-web-dev-02-css-basics': `
    scrapbook-css scrapbook-css/pt-br`,
  '/guides/guide-to-web-dev-03-javascript-basics': `
    dawgshop functional-programming-1 functional-programming-2 functional-programming-3`,
  '/guides/guide-to-web-dev-04-git-and-github': `
    club-git-meeting`,
  '/guides/guide-workshop-day': `
    guide-meetings-readme`,
  '/guides/hackcraft-first-mod': `
    change-minecraft-with-mixins`,
  '/guides/hackpad': `
    create-your-own-efidget hackpad-adding-components hackpad-macropad`,
  '/guides/jellyfin': `
    dvd-and-blu-ray-ripping`,
  '/guides/jlcpcb-order-settings': `
    hardware-codex-ordering ordering-your-pcb twisted-docs-jlc-ordering`,
  '/guides/jolts-guides-keeb-01-planning': `
    keyboard mechanical-keyboard`,
  '/guides/jolts-guides-split-keyboard-index': `
    jolts-guides-split-keyboard-01-libraries jolts-guides-split-keyboard-02-schematic
    jolts-guides-split-keyboard-03-footprints jolts-guides-split-keyboard-04-layout-and-firmware split-keyboard
    twisted-docs-split-keyboard`,
  '/guides/kaboom-game': `
    kaboom`,
  '/guides/kicad-tutorial': `
    solder-getting-started`,
  '/guides/led-circuit-with-a-button': `
    led-resistor-circuit`,
  '/guides/lora-puck': `
    stasis-meshtastic-lora`,
  '/guides/macondo-hardware-tools-and-software': `
    stasis-design-resources`,
  '/guides/make-a-bom': `
    hardware-codex-part-sourcing`,
  '/guides/markdown-files': `
    coral-writing-a-readme`,
  '/guides/oled-screens-guide': `
    stasis-hermes-i2c-sensor-board`,
  '/guides/persisting-container-data': `
    how-compose-works`,
  '/guides/pico-8-maze': `
    pacman-game`,
  '/guides/pixl-130-first-site': `
    boba-drops macondo-personal-website stardance-personal-site tribute`,
  '/guides/pixl-280-react-native': `
    dicegamereactnative`,
  '/guides/pixl-300-hackatime': `
    twisted-docs-hackatime`,
  '/guides/playground-godot-pet-extras': `
    playground-particles playground-second-window playground-throw`,
  '/guides/python-snake': `
    circuitpython-pet-game`,
  '/guides/quotes-generator': `
    kanye-rest-quote-generator`,
  '/guides/raycast-extension-macos': `
    raycast-extension-windows`,
  '/guides/react-calendar': `
    getting-started-with-react`,
  '/guides/react-hooks': `
    color-scheme-generator`,
  '/guides/robot-emails': `
    contact-form-serverless`,
  '/guides/set-up-bash-on-windows-with-wsl': `
    linux-on-a-stick`,
  '/guides/shipfinity-freecad': `
    shipfinity-onshape`,
  '/guides/snowglobe-renpy-visual-novel': `
    asset-libraries-sprites-backgrounds-etc storyboard-quickstart-guide`,
  '/guides/software-setup': `
    battletown-github-desktop coral-starting-a-software-project making-your-first-commit stardance-github-repository`,
  '/guides/some-assembly-required-6502': `
    arm-assembly-with-armlite`,
  '/guides/some-assembly-required-writing-code': `
    some-assembly-required-uppercaser`,
  '/guides/sound-galaxy': `
    muse muse/es-xl`,
  '/guides/sprig-first-game': `
    sprig`,
  '/guides/stardance-good-git-commits': `
    a-guide-to-git-commits coral-good-git-commits`,
  '/guides/stardance-make-a-slack-bot': `
    pixl-260-slack ship-docs-chat-bots-slack`,
  '/guides/stressed-ball': `
    reverse-workshop-generative-art`,
  '/guides/teachable-machine': `
    artificial-intelligence image-classifier-website`,
  '/guides/the-anicept-vex-my-adventures-with-a-corexy-3d-printer': `
    plan-a-3d-printer`,
  '/guides/tic-tac-toe': `
    rock-paper-scissors`,
  '/guides/trek-journaling': `
    carnival-devlog`,
  '/guides/tty-bubbletea': `
    ssh-app`,
  '/guides/unreal-engine-getting-started': `
    unreal-engine-2d-game`,
  '/guides/web-chat': `
    local-first-collaborative-app`,
  '/guides/web-scraping': `
    read-the-internet`,
  '/guides/what-is-a-container': `
    docker-basics`,
  '/ysws/cloudfall/': `
    hardlinks-and-instant-moves-atomic-moves`,
  '/ysws/fallen/': `
    fallen-cad-design-the-case`,
  '/ysws/haggle/': `
    catch-fraud-with-machine-learning`,
  '/ysws/highway/': `
    double-row-keyboards`,
  '/ysws/pixl/': `
    pixl-building pixl-getting-unstuck`,
  '/ysws/raspapi/': `
    codespaces`,
  '/ysws/riceathon/': `
    riceathon-part-1-en-us riceathon-part-2-en-us riceathon-part-3-en-us`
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
