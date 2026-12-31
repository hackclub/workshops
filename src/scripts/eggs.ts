// The site's easter eggs, in one listener set that loads once from src/components/SiteScripts.tsx:
//   - the Konami code raises Hack Club's flag
//   - typing "orpheus", "heidi" or "hackclub" (outside text fields) shows a toast with a link
//   - five quick clicks on the 0 of the 404 page (data-zero)
//   - one line in the developer console
// No dependencies, no network calls. Keys are ignored while typing in a field.
const KONAMI = [
  'arrowup',
  'arrowup',
  'arrowdown',
  'arrowdown',
  'arrowleft',
  'arrowright',
  'arrowleft',
  'arrowright',
  'b',
  'a'
]
const WORDS: Record<string, { text: string; href: string; link: string }> = {
  orpheus: {
    text: 'Orpheus is around here somewhere.',
    href: '/orpheus/',
    link: 'Find her'
  },
  heidi: {
    text: 'Heidi the raccoon says hi.',
    href: '/heidi/',
    link: 'Find her'
  },
  hackclub: {
    text: 'Hack Club, in a few facts.',
    href: '/hackclub/',
    link: 'Open the card'
  }
}
let hidden = false

export function hideEggs() {
  if (hidden) return
  hidden = true
  let at = 0
  let typed = ''

  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return
    const t = e.target as HTMLElement | null
    if (
      t?.closest(
        'input, textarea, select, [contenteditable]:not([contenteditable="false"])'
      )
    )
      return
    const key = e.key.toLowerCase()

    at = key === KONAMI[at] ? at + 1 : key === KONAMI[0] ? 1 : 0
    if (at === KONAMI.length) {
      at = 0
      toast('Flag raised. Now go build something.', { flag: true })
    }

    if (key.length === 1) {
      typed = (typed + key).slice(-8)
      for (const [word, w] of Object.entries(WORDS)) {
        if (typed.endsWith(word)) {
          typed = ''
          toast(w.text, { href: w.href, link: w.link })
        }
      }
    }
  })

  // Five clicks on the 404's zero, each within 600ms of the last.
  let clicks = 0
  let last = 0
  addEventListener('click', e => {
    const zero = (e.target as HTMLElement | null)?.closest<HTMLElement>(
      '[data-zero]'
    )
    if (!zero) return
    const now = e.timeStamp
    clicks = now - last < 600 ? clicks + 1 : 1
    last = now
    if (clicks === 5) {
      clicks = 0
      zero.classList.remove('spin')
      void zero.offsetWidth // restart the one-turn animation
      zero.classList.add('spin')
      toast('Nothing inside the zero. Try the guides.')
    }
  })

  console.log(
    'Hi, developer. This site is open source: github.com/hackclub/workshops. Try the Konami code, or type "orpheus".'
  )
}

function toast(
  text: string,
  opts: { flag?: boolean; href?: string; link?: string } = {}
) {
  document.querySelector('.toast')?.remove()
  const note = document.createElement('div')
  note.className = 'toast'
  note.setAttribute('role', 'status')
  const src = opts.flag
    ? document.querySelector<HTMLImageElement>('.site-title img')?.src
    : undefined
  if (src) {
    const img = document.createElement('img')
    img.src = src
    img.alt = ''
    note.append(img)
  }
  note.append(text)
  if (opts.href) {
    const a = document.createElement('a')
    a.href = opts.href
    a.textContent = opts.link ?? 'Open'
    note.append(a)
  }
  document.body.append(note)
  setTimeout(
    () => {
      if (!note.isConnected) return
      note.classList.add('leaving')
      note.addEventListener('animationend', () => note.remove(), { once: true })
      // In case animations are off and animationend never comes.
      setTimeout(() => note.remove(), 400)
    },
    opts.href ? 5000 : 3200
  )
}
