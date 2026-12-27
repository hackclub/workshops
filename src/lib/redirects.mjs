// Old guide addresses and where they go now. next.config.ts serves these as redirects, and every list of
// guides (the sidebar, the home page's library, search counts and the API) leaves out a guide whose address is
// here, so a card never opens a different guide from the one it names.
/** @type {Record<string, string>} */
export const redirects = {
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

/** Guide slugs like "guides/portfolio" whose address redirects to another page. */
export const redirectedGuides = new Set(
  Object.keys(redirects)
    .filter(from => from.startsWith('/guides/'))
    .map(from => from.slice(1).replace(/\/$/, ''))
)
