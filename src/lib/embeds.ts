// Turns plain Markdown into rich media, so writers never need components. Runs at build time on the
// HTML of each page (src/lib/markdown.ts); src/scripts/media.ts makes the interactive parts work.
//
// Pictures
//   ![alt](pic.png)                      a picture you can click to see big (with the others on the page)
//   ![alt](pic.png "Caption")            the same, with a caption under it
//   two or more pictures on lines        side by side, as a gallery
//   right after each other
//   ![alt](clip.mp4)                     a short silent clip that plays on a loop, like a GIF
//
// A link (or a path to a file in public/) alone on its own line becomes:
//   YouTube, Vimeo                       a video that loads only when you press play
//   Loom share link                      the Loom player
//   .mp4 .webm .mov                      a video player
//   .mp3 .wav .ogg .m4a .aac .flac       an audio player, with the file name, a download link and the size
//   .opus .oga
//   Spotify track/album/playlist/        Spotify's player
//   episode/show/artist link
//   SoundCloud track or set link         SoundCloud's player
//   .pdf                                 the pages themselves, readable on phones too
//   Google Slides (or a published one),  the slides, in the page
//   Canva, Pitch, Slides.com, Figma,
//   OneDrive/SharePoint embed link
//   .ppt .pptx .pps .ppsx                slides in Office's viewer, with a download link (files in public/: live site only, under 10 MB)
//   .key .odp                            a download card (they have no viewer that works on a web page)
//   Google Docs / Sheets "published      the document or sheet, in the page
//   to the web" link
//   CodePen pen, CodeSandbox,            the project running in the page
//   StackBlitz, p5.js web editor,
//   Scratch project
//   .kicad_sch .kicad_pcb                a schematic or board drawn by KiCanvas (kicanvas.org) when the reader presses a
//                                        button, with a download card under it. The file must be public and readable by
//                                        other sites (a file in public/, or a raw GitHub link)
//   .stl .glb .gltf .obj .3mf            a 3D model you can turn, with a download button
//   .fbx .dae .ply
//   .png .jpg .gif .webp .avif .svg      a picture (same as ![](...))
//   .ino .py .js .c .cpp .h .rs .json    a download card; a file in public/ under 40 KB also gets a folded "Show the code"
//   .yaml .toml ...
//   everything else in FILE_KINDS below  a download card with a plain label, the type and the size: archives, CAD
//                                        (STEP, IGES, Fusion, FreeCAD, OpenSCAD, Blender, DWG, DXF), KiCad and other
//                                        electronics files (Gerber, drill, Eagle, netlist, DSN), Office and
//                                        OpenDocument files, EPUB, notebooks, design files (PSD, AI, XCF, Krita,
//                                        Affinity), fonts, Scratch, Minecraft, ROMs, firmware, MIDI, installers
//
// A link with its own words, like [the parts list](/files/parts.pdf), stays a plain link.
// A YouTube or Vimeo link inside a sentence, like [watch this video](https://youtu.be/...), keeps the sentence
// and gets its player under the paragraph.
//
// To add a service: add a block in embedFor that matches the host and path with a strict regex, builds the embed
// address from the captured id only, and returns figure(kind, iframe(address, title), link('Open on ...')).
// To add a file type: add a line to FILE_KINDS, or to MODEL if media.ts can draw it.

import { readFileSync } from 'node:fs'
import { readFile, stat } from 'node:fs/promises'
import path from 'node:path'

const esc = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
const unesc = (s: string) =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')

const PUBLIC = path.resolve('public')

/** The file in public/ that a /path points at, or nothing if it isn't one. */
function publicFile(src: string): string | undefined {
  if (!src.startsWith('/') || src.startsWith('//') || src.includes('..')) return
  try {
    const file = path.join(PUBLIC, decodeURIComponent(src.split(/[?#]/)[0]))
    return file.startsWith(PUBLIC + path.sep) ? file : undefined
  } catch {
    return
  }
}

/** Size (and, for pictures, width and height) of a file in public/, or nothing for other files. */
async function localInfo(
  src: string,
  sizeOnly = false
): Promise<{ bytes?: number; width?: number; height?: number }> {
  const file = publicFile(src)
  if (!file) return {}
  try {
    const { size } = await stat(/* turbopackIgnore: true */ file)
    if (sizeOnly || !/\.(png|jpe?g|gif|webp|avif)$/i.test(file))
      return { bytes: size }
    const sharp = (await import('sharp')).default
    const m = await sharp(/* turbopackIgnore: true */ file).metadata()
    return { bytes: size, width: m.width, height: m.height }
  } catch {
    return {}
  }
}

const kb = (n?: number) =>
  n === undefined
    ? ''
    : n < 1024
      ? `${n} B`
      : n < 1024 * 1024
        ? `${Math.round(n / 1024)} KB`
        : `${(n / 1024 / 1024).toFixed(1)} MB`

function attrs(tag: string) {
  const out: Record<string, string> = {}
  for (const m of tag.matchAll(/([\w-]+)="([^"]*)"/g)) out[m[1]] = unesc(m[2])
  return out
}

const CLIP = /\.(mp4|webm|mov)$/i

async function picture(tag: string) {
  const a = attrs(tag)
  const src = a.src ?? ''
  const caption = a.title ? `<figcaption>${esc(a.title)}</figcaption>` : ''
  if (CLIP.test(src.split(/[?#]/)[0])) {
    return (
      `<figure class="media clip"><div class="clip-frame">` +
      `<video src="${esc(src)}" muted loop playsinline preload="metadata" aria-label="${esc(a.alt ?? '')}" data-clip></video>` +
      `<button type="button" class="clip-toggle" aria-label="Pause the clip"></button></div>${caption}</figure>`
    )
  }
  const info = a.width ? {} : await localInfo(src)
  const size = info.width
    ? ` width="${info.width}" height="${info.height}"`
    : ''
  const img = tag
    .replace(/<img/, `<img loading="lazy" decoding="async"${size}`)
    .replace(/\s*title="[^"]*"/, '')
  return `<figure class="media">${img}${caption}</figure>`
}

// A paragraph that holds nothing but pictures (and the line breaks between them).
const PICS = /<p>((?:\s*<img\b[^>]*>\s*(?:<br\s*\/?>)?\s*)+)<\/p>/g

async function pictures(html: string) {
  const parts: string[] = []
  let last = 0
  for (const m of html.matchAll(PICS)) {
    parts.push(html.slice(last, m.index))
    const tags = [...m[1].matchAll(/<img\b[^>]*>/g)].map(t => t[0])
    const figs = await Promise.all(tags.map(picture))
    parts.push(
      figs.length > 1
        ? `<div class="gallery" data-count="${Math.min(figs.length, 4)}">${figs.join('')}</div>`
        : figs[0]
    )
    last = m.index! + m[0].length
  }
  parts.push(html.slice(last))
  return parts.join('')
}

function seconds(t: string | null) {
  if (!t) return 0
  if (/^\d+$/.test(t)) return +t
  const m = t.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/)
  return m ? +(m[1] ?? 0) * 3600 + +(m[2] ?? 0) * 60 + +(m[3] ?? 0) : 0
}

const figure = (kind: string, inner: string, caption: string) =>
  `<figure class="embed embed-${kind}"><div class="embed-frame">${inner}</div>${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`

const iframe = (src: string, title: string) =>
  `<iframe src="${esc(src)}" title="${esc(title)}" loading="lazy" allow="fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`

/** A YouTube video's picture: our own copy on the CDN (scripts/upload-images.mjs makes them), or YouTube's until there is one. */
let posters: Record<string, string> | undefined
function posterOf(id: string) {
  if (!posters) {
    try {
      posters = JSON.parse(
        readFileSync('.cdn-manifest.json', 'utf8')
      ) as Record<string, string>
    } catch {
      posters = {}
    } // a server that only makes previews has no such file
  }
  return (
    posters[`youtube:${id}`] ?? `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
  )
}

// A play button that swaps itself for the player, so a guide with videos doesn't load YouTube until asked.
const facade = (embed: string, label: string, thumb?: string) =>
  `<button type="button" class="play-video" data-embed="${esc(embed)}" aria-label="${esc(label)}">` +
  (thumb
    ? `<img src="${esc(thumb)}" alt="" loading="lazy" decoding="async" />`
    : '') +
  `<span class="play" aria-hidden="true"></span></button>`

// Files that get a download card: [pattern, what it is, an optional hint about opening it].
// The first match wins, so the more exact types come first.
const FILE_KINDS: [RegExp, string, string?][] = [
  // Archives
  [/\.zip$/, 'ZIP archive'],
  [/\.(7z|rar|tar|gz|tgz)$/, 'Archive'],
  // CAD and 3D
  [
    /\.(step|stp)$/,
    'CAD model (STEP)',
    'opens in Fusion, FreeCAD, Onshape and most CAD tools'
  ],
  [/\.(iges|igs)$/, 'CAD model (IGES)', 'opens in most CAD tools'],
  [/\.f3d$/, 'Fusion 360 design', 'opens in Fusion'],
  [/\.f3z$/, 'Fusion 360 archive', 'opens in Fusion'],
  [/\.fcstd$/, 'FreeCAD design', 'opens in FreeCAD'],
  [/\.scad$/, 'OpenSCAD design', 'opens in OpenSCAD'],
  [/\.blend$/, 'Blender scene', 'opens in Blender'],
  [/\.skp$/, 'SketchUp model', 'opens in SketchUp'],
  [/\.(sldprt|sldasm)$/, 'SolidWorks file', 'opens in SolidWorks'],
  [/\.dwg$/, 'AutoCAD drawing (DWG)', 'opens in AutoCAD, FreeCAD and LibreCAD'],
  [/\.dxf$/, 'Drawing (DXF)', 'opens in most CAD and laser-cutting tools'],
  [/\.gcode$/, 'G-code', 'send it to your 3D printer'],
  // KiCad
  [/\.kicad_sch$/, 'KiCad schematic', 'opens in KiCad'],
  [/\.kicad_pcb$/, 'KiCad PCB layout', 'opens in KiCad'],
  [/\.kicad_pro$/, 'KiCad project', 'opens in KiCad'],
  [/\.kicad_sym$/, 'KiCad symbol library', 'opens in KiCad'],
  [/\.kicad_mod$/, 'KiCad footprint', 'opens in KiCad'],
  [/\.kicad_(prl|dru|wks)$/, 'KiCad settings file', 'opens in KiCad'],
  // Other electronics files
  [/\.net$/, 'Netlist', 'KiCad and other board tools read it'],
  [/\.gtl$/, 'Gerber (top copper layer)'],
  [/\.gbl$/, 'Gerber (bottom copper layer)'],
  [/\.gts$/, 'Gerber (top solder mask)'],
  [/\.gbs$/, 'Gerber (bottom solder mask)'],
  [/\.gto$/, 'Gerber (top silkscreen)'],
  [/\.gbo$/, 'Gerber (bottom silkscreen)'],
  [/\.gtp$/, 'Gerber (top paste)'],
  [/\.gbp$/, 'Gerber (bottom paste)'],
  [/\.(gm1|gko|gml)$/, 'Gerber (board outline)'],
  [/\.(gbr|gerber)$/, 'Gerber file', 'send it to a board maker'],
  [
    /\.drl$/,
    'Drill file (Excellon)',
    'send it to a board maker with the Gerbers'
  ],
  [/\.sch$/, 'Schematic (Eagle or older KiCad)'],
  [/\.brd$/, 'Board layout (Eagle)'],
  [/\.dsn$/, 'Autorouter design (Specctra DSN)'],
  [/\.ses$/, 'Autorouter result (Specctra session)'],
  // Firmware and programs
  [
    /\.uf2$/,
    'Firmware (UF2)',
    'drag it onto the board when it shows up as a drive'
  ],
  [/\.(hex|bin)$/, 'Firmware'],
  [/\.elf$/, 'Firmware (ELF)'],
  [/\.apk$/, 'Android app (APK)', 'only install files you trust'],
  [/\.exe$/, 'Windows program', 'only run files you trust'],
  [/\.msi$/, 'Windows installer', 'only run files you trust'],
  [/\.dmg$/, 'macOS disk image', 'only open files you trust'],
  [/\.deb$/, 'Debian and Ubuntu package', 'only install files you trust'],
  [/\.appimage$/, 'Linux app (AppImage)', 'only run files you trust'],
  // Source files
  [/\.ino$/, 'Source file (Arduino sketch)'],
  [/\.py$/, 'Source file (Python)'],
  [/\.js$/, 'Source file (JavaScript)'],
  [/\.ts$/, 'Source file (TypeScript)'],
  [/\.c$/, 'Source file (C)'],
  [/\.(cpp|cc)$/, 'Source file (C++)'],
  [/\.h$/, 'Source file (C header)'],
  [/\.rs$/, 'Source file (Rust)'],
  [/\.go$/, 'Source file (Go)'],
  [/\.java$/, 'Source file (Java)'],
  [/\.lua$/, 'Source file (Lua)'],
  [/\.gd$/, 'Source file (GDScript)'],
  [/\.sh$/, 'Source file (shell script)', 'read it before you run it'],
  [/\.json$/, 'Source file (JSON)'],
  [/\.ya?ml$/, 'Source file (YAML)'],
  [/\.toml$/, 'Source file (TOML)'],
  [/\.md$/, 'Text file (Markdown)'],
  [/\.txt$/, 'Text file'],
  // Documents and data
  [/\.docx?$/, 'Word document', 'opens in Word, Google Docs and LibreOffice'],
  [
    /\.xlsx?$/,
    'Excel spreadsheet',
    'opens in Excel, Google Sheets and LibreOffice'
  ],
  [
    /\.(pptx?|ppsx?)$/,
    'PowerPoint slides',
    'opens in PowerPoint, Keynote or Google Slides'
  ],
  [/\.key$/, 'Keynote slides', 'opens in Keynote, PowerPoint or Google Slides'],
  [/\.odp$/, 'OpenDocument slides', 'opens in LibreOffice or Google Slides'],
  [/\.odt$/, 'OpenDocument text', 'opens in LibreOffice or Google Docs'],
  [
    /\.ods$/,
    'OpenDocument spreadsheet',
    'opens in LibreOffice or Google Sheets'
  ],
  [/\.rtf$/, 'Rich text document'],
  [/\.csv$/, 'Table (CSV)', 'opens in any spreadsheet, such as a parts list'],
  [/\.tsv$/, 'Table (TSV)', 'opens in any spreadsheet'],
  [/\.epub$/, 'E-book (EPUB)'],
  [/\.ipynb$/, 'Jupyter notebook', 'opens in Jupyter or Google Colab'],
  // Design files
  [/\.psd$/, 'Photoshop file', 'opens in Photoshop'],
  [/\.ai$/, 'Illustrator file', 'opens in Illustrator'],
  [/\.xcf$/, 'GIMP image', 'opens in GIMP'],
  [/\.kra$/, 'Krita painting', 'opens in Krita'],
  [/\.(afdesign|afphoto|afpub)$/, 'Affinity file', 'opens in Affinity'],
  // Fonts
  [/\.ttf$/, 'Font (TrueType)'],
  [/\.otf$/, 'Font (OpenType)'],
  [/\.woff2?$/, 'Web font'],
  // Games
  [/\.(sb3|sb2)$/, 'Scratch project', 'open it in Scratch'],
  [/\.sprite3$/, 'Scratch sprite', 'open it in Scratch'],
  [/\.mcworld$/, 'Minecraft world (Bedrock)', 'opens in Minecraft'],
  [/\.mcpack$/, 'Minecraft pack (Bedrock)', 'opens in Minecraft'],
  [/\.mcaddon$/, 'Minecraft add-on (Bedrock)', 'opens in Minecraft'],
  [/\.mctemplate$/, 'Minecraft world template (Bedrock)', 'opens in Minecraft'],
  [/\.litematic$/, 'Minecraft build (Litematica)', 'needs the Litematica mod'],
  [
    /\.schem$/,
    'Minecraft build (Sponge schematic)',
    'needs WorldEdit or a similar mod'
  ],
  [
    /\.schematic$/,
    'Minecraft build (schematic)',
    'needs WorldEdit or a similar mod'
  ],
  [/\.nbt$/, 'Minecraft structure (NBT)'],
  [/\.nes$/, 'NES game ROM', 'needs an emulator'],
  [/\.gbc$/, 'Game Boy Color ROM', 'needs an emulator'],
  [/\.gba$/, 'Game Boy Advance ROM', 'needs an emulator'],
  [/\.gb$/, 'Game Boy ROM', 'needs an emulator'],
  [/\.ch8$/, 'CHIP-8 program', 'needs a CHIP-8 emulator'],
  [/\.rom$/, 'ROM image', 'needs an emulator'],
  // Music
  [
    /\.midi?$/,
    'MIDI music file',
    'plays in a music app or synth, not in the browser'
  ]
]

// Source files in public/ under 40 KB also show their code, folded away.
const SOURCE =
  /\.(ino|py|js|ts|c|cpp|cc|h|rs|go|java|lua|gd|sh|json|ya?ml|toml)$/
const SOURCE_LIMIT = 40 * 1024

// 3D models the page can turn (src/scripts/media.ts loads them with three.js).
const MODEL = /\.(stl|glb|gltf|obj|3mf|fbx|dae|ply)$/
const MODEL_NAMES: Record<string, string> = {
  stl: '3D model (STL)',
  glb: '3D model (GLB)',
  gltf: '3D model (glTF)',
  obj: '3D model (OBJ)',
  '3mf': '3D print model (3MF)',
  fbx: '3D model (FBX)',
  dae: '3D model (Collada)',
  ply: '3D model (PLY)'
}

const AUDIO = /\.(mp3|wav|ogg|oga|m4a|aac|flac|opus)$/
const IMAGE = /\.(png|jpe?g|gif|webp|avif|svg)$/
// KiCad files KiCanvas can draw (https://kicanvas.org/embedding).
const KICAD = /\.kicad_(sch|pcb)$/
const KICANVAS = 'https://kicanvas.org/kicanvas/kicanvas.js'

const fileLink = (
  href: string,
  name: string,
  kind: string,
  bytes?: number,
  note = ''
) =>
  `<a class="file-card" href="${href}" download>` +
  `<span class="file-ext" aria-hidden="true">${esc((name.split('.').pop() ?? '').slice(0, 5).toUpperCase())}</span>` +
  `<span class="file-name">${esc(name)}<small>${[kind, kb(bytes), note].filter(Boolean).join(' · ')}</small></span>` +
  `<span class="file-get">Download</span></a>`

// An address on GitHub's website for a file ("…/blob/main/board.kicad_pcb") is a web page, not the file.
// The same file's raw address is what a viewer or a download needs.
const GITHUB_BLOB = /^\/([\w.-]+)\/([\w.-]+)\/blob\/([\w.-]+)\/([\w./%-]+)$/

/** The address that shows a slide deck in a frame, or nothing when its site doesn't allow that. */
export async function slidesFrame(url: string) {
  const html = await embedFor(url)
  const src =
    html?.startsWith('<figure class="embed embed-slides"') &&
    html.match(/<iframe src="([^"]*)"/)?.[1]
  return src ? unesc(src) : undefined
}

export async function embedFor(raw: string): Promise<string | undefined> {
  let u: URL
  try {
    u = new URL(unesc(raw), 'https://guides.local')
  } catch {
    return
  }
  const local = u.host === 'guides.local'
  if (!local && u.protocol !== 'https:') return
  let host = u.hostname.replace(/^www\.|^m\./, '')
  const blob = host === 'github.com' && u.pathname.match(GITHUB_BLOB)
  if (
    blob &&
    !SOURCE.test(blob[4].toLowerCase()) &&
    !/\.(md|txt|html?)$/i.test(blob[4])
  ) {
    u = new URL(
      `https://raw.githubusercontent.com/${blob[1]}/${blob[2]}/${blob[3]}/${blob[4]}`
    )
    host = u.hostname
  } else if (blob) {
    return // a source or text file on GitHub's website stays a link to its page
  }
  const lower = u.pathname.toLowerCase()
  const href = esc(local ? u.pathname + u.search : u.href)
  let name = u.pathname.split('/').pop() || ''
  try {
    name = decodeURIComponent(name)
  } catch {
    /* keep the name as written */
  }
  const link = (words: string) => `<a href="${href}">${words}</a>`
  const size = async () =>
    local ? (await localInfo(u.pathname, true)).bytes : undefined

  // YouTube
  let yt: string | undefined
  if (host === 'youtube.com' && u.pathname === '/watch')
    yt = u.searchParams.get('v') ?? undefined
  else if (
    host === 'youtube.com' &&
    /^\/(shorts|embed|live)\//.test(u.pathname)
  )
    yt = u.pathname.split('/')[2]
  else if (host === 'youtu.be') yt = u.pathname.slice(1)
  if (yt && /^[\w-]{11}$/.test(yt)) {
    const start = seconds(
      u.searchParams.get('t') ?? u.searchParams.get('start')
    )
    const src = `https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0${start ? `&start=${start}` : ''}`
    return figure(
      'video',
      facade(src, 'Play the video', posterOf(yt)),
      link('Watch on YouTube')
    )
  }
  // Vimeo
  const vm = host === 'vimeo.com' && u.pathname.match(/^\/(\d+)/)
  if (vm)
    return figure(
      'video',
      facade(
        `https://player.vimeo.com/video/${vm[1]}?autoplay=1`,
        'Play the video'
      ),
      link('Watch on Vimeo')
    )
  // Loom: the share link of a recording (loom.com/embed/<id> is the player, from Loom's "Embed" option).
  const loom =
    host === 'loom.com' &&
    u.pathname.match(/^\/(?:share|embed)\/([a-f0-9]{32})\/?$/)
  if (loom)
    return figure(
      'video',
      iframe(`https://www.loom.com/embed/${loom[1]}`, 'Loom video'),
      link('Watch on Loom')
    )
  // Video files
  if (CLIP.test(lower))
    return figure(
      'video',
      `<video controls playsinline preload="metadata" src="${href}"></video>`,
      link('Download the video')
    )
  // Audio files: the browser's own player, with the file's name and a download link.
  const audio = AUDIO.exec(lower)
  if (audio) {
    const bytes = await size()
    return (
      `<figure class="embed embed-audio"><div class="audio-bar"><span class="file-ext" aria-hidden="true">${esc(audio[1].toUpperCase())}</span>` +
      `<span class="file-name">${esc(name)}<small>${['Audio', kb(bytes)].filter(Boolean).join(' · ')}</small></span>` +
      `<a class="pdf-btn" href="${href}" download>Download</a></div>` +
      `<audio controls preload="metadata" src="${href}"></audio></figure>`
    )
  }
  // Spotify: a track, album, playlist, episode, show or artist link (open.spotify.com/embed/<same path> is the player).
  const sp =
    host === 'open.spotify.com' &&
    u.pathname.match(
      /^\/(?:intl-[a-z]{2}\/)?(track|album|playlist|episode|show|artist)\/([A-Za-z0-9]{22})\/?$/
    )
  if (sp)
    return figure(
      `player ${/^(track|episode)$/.test(sp[1]) ? 'embed-short' : 'embed-tall'}`,
      iframe(
        `https://open.spotify.com/embed/${sp[1]}/${sp[2]}`,
        'Spotify player'
      ),
      link('Open on Spotify')
    )
  // SoundCloud: the page address of a track or set goes to the widget as its "url" (w.soundcloud.com/player).
  const sc2 =
    host === 'soundcloud.com' &&
    u.pathname.match(/^\/([\w-]+)\/(?:(sets)\/)?([\w-]+)\/?$/)
  if (
    sc2 &&
    !/^(you|discover|stream|search|upload|pages|charts|feed|settings|tags|terms-of-use|messages|notifications)$/.test(
      sc2[1]
    )
  ) {
    const page = `https://soundcloud.com/${sc2[1]}/${sc2[2] ? 'sets/' : ''}${sc2[3]}`
    return figure(
      `player ${sc2[2] ? 'embed-tall' : 'embed-short'}`,
      iframe(
        `https://w.soundcloud.com/player/?url=${encodeURIComponent(page)}&visual=false`,
        'SoundCloud player'
      ),
      link('Open on SoundCloud')
    )
  }
  // PDF: src/scripts/media.ts draws its pages, with a plain link if that can't run.
  if (lower.endsWith('.pdf')) {
    const bytes = await size()
    return (
      `<figure class="embed embed-pdf" data-pdf="${href}">` +
      `<div class="pdf-bar"><span class="file-ext" aria-hidden="true">PDF</span>` +
      `<span class="file-name">${esc(name)}<small><span data-pdf-count>PDF</span>${bytes ? ` · ${kb(bytes)}` : ''}</small></span>` +
      `<a class="pdf-btn" href="${href}" target="_blank" rel="noopener">Open</a><a class="pdf-btn" href="${href}" download>Download</a></div>` +
      `<div class="pdf-pages" data-pdf-box><p class="pdf-fallback">${link(`Open ${esc(name)}`)}</p></div></figure>`
    )
  }
  // Google Slides. A deck "published to the web" has an address like /presentation/d/e/<long id>/pub.
  const gs =
    host === 'docs.google.com' &&
    u.pathname.match(/^\/presentation\/d\/(e\/)?([\w-]+)/)
  if (gs)
    return figure(
      'slides',
      iframe(
        `https://docs.google.com/presentation/d/${gs[1] ?? ''}${gs[2]}/embed?start=false&loop=false`,
        'Slides'
      ),
      link('Open the slides')
    )
  // Google Docs and Sheets only embed once they are "published to the web" (File, Share, Publish to web).
  const gdoc =
    host === 'docs.google.com' &&
    u.pathname.match(/^\/document\/d\/e\/([\w-]+)/)
  if (gdoc)
    return figure(
      'document',
      iframe(
        `https://docs.google.com/document/d/e/${gdoc[1]}/pub?embedded=true`,
        'Google Doc'
      ),
      link('Open the document')
    )
  const gsheet =
    host === 'docs.google.com' &&
    u.pathname.match(/^\/spreadsheets\/d\/e\/([\w-]+)/)
  if (gsheet)
    return figure(
      'document',
      iframe(
        `https://docs.google.com/spreadsheets/d/e/${gsheet[1]}/pubhtml?widget=true&headers=false`,
        'Google Sheet'
      ),
      link('Open the sheet')
    )
  // Figma: slide decks, prototypes and design files open in Figma's own embed, so the reader never leaves the guide.
  // The embed has the file's own address, on embed.figma.com (https://developers.figma.com/docs/embeds/).
  const fig =
    host === 'figma.com' &&
    u.pathname.match(/^\/(deck|slides|proto|file|design)\/(\w+)/)
  if (fig) {
    const q = new URLSearchParams({ 'embed-host': 'hackclub-workshops' })
    for (const k of [
      'node-id',
      'page-id',
      'starting-point-node-id',
      'scaling',
      'content-scaling'
    ])
      if (u.searchParams.has(k)) q.set(k, u.searchParams.get(k)!)
    // An editing address of a deck shows Figma's editor; /deck/ shows the slides.
    const kind = { slides: 'deck', file: 'design' }[fig[1]] ?? fig[1]
    return figure(
      'slides',
      iframe(`https://embed.figma.com/${kind}/${fig[2]}?${q}`, 'Figma slides'),
      link('Open in Figma')
    )
  }
  // Canva: a share link ("Share", then "View-only link") plays in Canva's own embed.
  const canva =
    host === 'canva.com' &&
    u.pathname.match(/^\/design\/([\w-]+)\/([\w-]+)\/(?:view|watch)/)
  if (canva)
    return figure(
      'slides',
      iframe(
        `https://www.canva.com/design/${canva[1]}/${canva[2]}/view?embed`,
        'Canva slides'
      ),
      link('Open in Canva')
    )
  // Pitch: the public link of a presentation.
  const pitch =
    host === 'pitch.com' && u.pathname.match(/^\/(?:public|embed)\/([\w-]+)/)
  if (pitch)
    return figure(
      'slides',
      iframe(`https://pitch.com/embed/${pitch[1]}`, 'Pitch slides'),
      link('Open in Pitch')
    )
  // Slides.com: a public deck, like https://slides.com/name/deck.
  const sc =
    host === 'slides.com' &&
    u.pathname.match(/^\/([\w.-]+)\/([\w.-]+)\/?(?:embed)?$/)
  if (sc)
    return figure(
      'slides',
      iframe(`https://slides.com/${sc[1]}/${sc[2]}/embed`, 'Slides'),
      link('Open on Slides.com')
    )
  // OneDrive and SharePoint: the "Embed" code PowerPoint for the web gives you, which already is an embed address.
  if (
    /(^|\.)(onedrive\.live\.com|sharepoint\.com)$/.test(host) &&
    /\/embed|action=embedview/.test(u.pathname + u.search)
  )
    return figure(
      'slides',
      iframe(u.href, 'PowerPoint slides'),
      link('Open the slides')
    )
  // CodePen: /pen/ in a pen's address becomes /embed/ (CodePen's own instructions for an iframe).
  const pen =
    host === 'codepen.io' &&
    u.pathname.match(/^\/([\w-]+)\/(?:pen|full|details|embed)\/(\w+)\/?$/)
  if (pen)
    return figure(
      'code',
      iframe(
        `https://codepen.io/${pen[1]}/embed/${pen[2]}?default-tab=result`,
        'CodePen'
      ),
      link('Open on CodePen')
    )
  // CodeSandbox: /s/<id> becomes /embed/<id>; newer sandboxes keep their address and add ?embed=1.
  const csb =
    host === 'codesandbox.io' &&
    u.pathname.match(/^\/(?:(s|embed)|p\/(?:sandbox|devbox))\/([\w-]+)\/?$/)
  if (csb) {
    const src = csb[1]
      ? `https://codesandbox.io/embed/${csb[2]}`
      : `https://codesandbox.io/p/sandbox/${csb[2]}?embed=1`
    return figure(
      'code',
      iframe(src, 'CodeSandbox'),
      link('Open on CodeSandbox')
    )
  }
  // StackBlitz: a project's /edit/ address with ?embed=1 (StackBlitz's own embedding docs).
  const sb =
    host === 'stackblitz.com' && u.pathname.match(/^\/edit\/([\w-]+)\/?$/)
  if (sb)
    return figure(
      'code',
      iframe(`https://stackblitz.com/edit/${sb[1]}?embed=1`, 'StackBlitz'),
      link('Open on StackBlitz')
    )
  // p5.js web editor: a sketch's /full/ page has no editor around it.
  const p5 =
    host === 'editor.p5js.org' &&
    u.pathname.match(/^\/([\w.-]+)\/(?:full|embed|sketches)\/([\w-]+)\/?$/)
  if (p5)
    return figure(
      'code',
      iframe(`https://editor.p5js.org/${p5[1]}/full/${p5[2]}`, 'p5.js sketch'),
      link('Open in the p5.js editor')
    )
  // Scratch: a project's /embed page.
  const scratch =
    host === 'scratch.mit.edu' && u.pathname.match(/^\/projects\/(\d+)/)
  if (scratch)
    return figure(
      'scratch',
      iframe(
        `https://scratch.mit.edu/projects/${scratch[1]}/embed`,
        'Scratch project'
      ),
      link('Open on Scratch')
    )
  // Pictures: the same as writing ![](...), for a link on its own line.
  if (IMAGE.test(lower)) {
    const info = local ? await localInfo(u.pathname) : {}
    const dims = info.width
      ? ` width="${info.width}" height="${info.height}"`
      : ''
    const alt = name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ')
    return `<figure class="media"><img src="${href}" alt="${esc(alt)}" loading="lazy" decoding="async"${dims} /></figure>`
  }
  // 3D models: a model you can turn, drawn by src/scripts/media.ts, with the download under it.
  const model = MODEL.exec(lower)
  if (model)
    return (
      `<figure class="embed embed-model" data-model="${href}"><div class="model-stage" data-model-stage>` +
      `<span class="model-hint">3D model</span></div>${fileLink(href, name, MODEL_NAMES[model[1]], await size())}</figure>`
    )
  // KiCad schematic or board: KiCanvas draws it after the reader presses the button. It reads the file from this
  // address, so the file has to be public (and, if it isn't in public/, readable by other sites).
  const kicad = KICAD.exec(lower)
  if (kicad) {
    const what = kicad[1] === 'sch' ? 'schematic' : 'board'
    const label = kicad[1] === 'sch' ? 'KiCad schematic' : 'KiCad PCB layout'
    return (
      `<figure class="embed embed-kicad" data-kicanvas="${href}" data-kicanvas-script="${KICANVAS}"><div class="kicad-stage" data-kicad-stage>` +
      `<button type="button" class="kicad-show">Show the ${what}</button>` +
      `<small>Loads the KiCanvas viewer from kicanvas.org</small></div>` +
      `${fileLink(href, name, label, await size(), 'opens in KiCad')}</figure>`
    )
  }
  // PowerPoint opens in Office's viewer. A file in public/ is fetched from the live site, so it only shows once the
  // site is deployed (and Office reads files up to 10 MB), and the download stays under it either way.
  if (/\.(pptx?|ppsx?)$/.test(lower)) {
    const SITE = (
      process.env.SITE_URL ?? 'https://workshops.hackclub.com'
    ).replace(/\/$/, '')
    const bytes = local ? await size() : undefined
    const viewable = local
      ? !(process.env.NODE_ENV === 'development') &&
        (bytes ?? 0) < 10 * 1024 * 1024
      : true
    if (viewable)
      return figure(
        'slides',
        iframe(
          `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(local ? SITE + u.pathname : u.href)}`,
          'Slides'
        ),
        link('Download the slides')
      )
  }
  // Anything else worth downloading
  const kind = FILE_KINDS.find(([re]) => re.test(lower))
  if (kind) {
    const bytes = await size()
    const card = fileLink(href, name, kind[1], bytes, kind[2])
    // A small source file in public/ also shows its code, folded away. Everything in it is escaped.
    const file =
      local &&
      SOURCE.test(lower) &&
      bytes !== undefined &&
      bytes <= SOURCE_LIMIT
        ? publicFile(u.pathname)
        : undefined
    if (file) {
      try {
        const code = (await readFile(file, 'utf8')).replace(/\r\n?/g, '\n')
        return (
          `<figure class="embed embed-file embed-source">${card}` +
          `<details class="source-view"><summary>Show the code</summary><pre tabindex="0"><code>${esc(code)}</code></pre></details></figure>`
        )
      } catch {
        /* fall back to the card */
      }
    }
    return `<figure class="embed embed-file">${card}</figure>`
  }
}

// A paragraph that holds only a link whose text is its own address.
const ALONE = /<p>\s*<a href="([^"]+)"[^>]*>([^<]+)<\/a>\s*<\/p>/g
// A paragraph that holds only a path to a file in public/ (Markdown doesn't make those links by itself).
const PATH = /<p>\s*(\/[\w./-]+\.[a-z0-9_]{1,10})\s*<\/p>/gi

async function replaceAsync(
  s: string,
  re: RegExp,
  fn: (...m: string[]) => Promise<string>
) {
  const out: string[] = []
  let last = 0
  for (const m of s.matchAll(re)) {
    out.push(s.slice(last, m.index), await fn(...(m as unknown as string[])))
    last = m.index! + m[0].length
  }
  out.push(s.slice(last))
  return out.join('')
}

// A video linked inside a sentence, like "[watch this video](https://youtu.be/...)". The sentence stays as it is
// and the player goes under its paragraph. Each video appears once per page.
const VIDEO_LINK =
  /<a href="(https:\/\/(?:www\.|m\.)?(?:youtube\.com|youtu\.be|vimeo\.com)\/[^"]+)"/
async function videosInParagraphs(html: string): Promise<string> {
  const seen = new Set<string>()
  return replaceAsync(html, /<p>[\s\S]*?<\/p>/g, async p => {
    const m = p.match(VIDEO_LINK)
    if (!m || seen.has(m[1])) return p
    const fig = await embedFor(m[1])
    if (!fig) return p
    seen.add(m[1])
    return `${p}\n${fig}`
  })
}

export async function embed(html: string): Promise<string> {
  let out = await pictures(html)
  out = await replaceAsync(out, ALONE, async (all, href, text) =>
    unesc(text.trim()) !== unesc(href) ? all : ((await embedFor(href)) ?? all)
  )
  out = await replaceAsync(out, PATH, async (all, p) =>
    p.includes('..') ? all : ((await embedFor(p)) ?? all)
  )
  out = await videosInParagraphs(out)
  return out
}
