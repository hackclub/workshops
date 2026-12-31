// A simple picture for every guide that has none of its own: the topic's colour, a few soft shapes
// placed from the guide's name (so each guide gets its own and it never changes), and the topic's
// Kubai icon on a white disc. Served as /covers/<guide>.svg (src/app/covers/[file]/route.ts) and
// drawn into each page's share picture (src/lib/og.ts).
import { toSvg, type KubaiIconData } from 'kubai-icons'
import {
  BookOpen,
  Bot,
  CircuitBoard,
  Code,
  Cpu,
  Cube,
  Gamepad,
  Globe,
  Sparkles,
  SquareTerminal,
  Toolbox,
  Users
} from 'kubai-icons/line'

// Hack Club's palette, per topic: the plate, a deeper shade for the gradient and an accent for one shape.
const look: Record<
  string,
  { bg: string; deep: string; accent: string; icon: KubaiIconData }
> = {
  web: { bg: '#338eda', deep: '#1f6fb5', accent: '#5bc0de', icon: Globe },
  games: { bg: '#a633d6', deep: '#7d22a6', accent: '#ec3750', icon: Gamepad },
  hardware: { bg: '#ec3750', deep: '#c42540', accent: '#ff8c37', icon: Cpu },
  cad: { bg: '#ff8c37', deep: '#e06a12', accent: '#f1c40f', icon: Cube },
  bots: { bg: '#2fa8c7', deep: '#1d84a1', accent: '#33d6a6', icon: Bot },
  terminal: {
    bg: '#21b58b',
    deep: '#148a68',
    accent: '#17171d',
    icon: SquareTerminal
  },
  ai: { bg: '#e8b10b', deep: '#c48f00', accent: '#ff8c37', icon: Sparkles },
  clubs: { bg: '#3c4858', deep: '#273240', accent: '#ec3750', icon: Users },
  software: { bg: '#e2475f', deep: '#b93049', accent: '#338eda', icon: Code },
  pcb: {
    bg: '#2c8c5a',
    deep: '#1c6a42',
    accent: '#f1c40f',
    icon: CircuitBoard
  },
  tools: { bg: '#8492a6', deep: '#5f6b7c', accent: '#338eda', icon: Toolbox }
}
const fallback = {
  bg: '#8492a6',
  deep: '#5f6b7c',
  accent: '#ec3750',
  icon: BookOpen
}
// Pages that aren't a guide (home, programs, docs) use Hack Club red.
const brand = {
  bg: '#ec3750',
  deep: '#a8233a',
  accent: '#ff8c37',
  icon: BookOpen
}
export const lookFor = (topic: string) =>
  topic === '' ? brand : (look[topic.toLowerCase()] ?? fallback)

// A small seeded random generator (mulberry32), seeded from the guide's id.
function rng(seed: string) {
  let h = 1779033703 ^ seed.length
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353)
    h = (h << 13) | (h >>> 19)
  }
  return () => {
    h = (h + 0x6d2b79f5) | 0
    let t = Math.imul(h ^ (h >>> 15), 1 | h)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const W = 800
const H = 450
const kinds = ['circle', 'square', 'triangle', 'ring', 'pill'] as const

export function coverSvg(id: string, topic: string) {
  const t = lookFor(topic)
  const r = rng(id)
  const shapes: string[] = []
  // Five shapes towards the edges, never under the icon in the middle.
  for (let i = 0; i < 5; i++) {
    const side = i % 2 ? 1 : -1
    const x = Math.round(W / 2 + side * (170 + r() * 230))
    const y = Math.round(40 + r() * (H - 80))
    const s = Math.round(50 + r() * 110)
    const rot = Math.round(r() * 90)
    const fill = i === 2 ? t.accent : '#ffffff'
    const op = i === 2 ? '0.9' : (0.1 + r() * 0.12).toFixed(2)
    const kind = kinds[Math.floor(r() * kinds.length)]
    const tf = `transform="translate(${x} ${y}) rotate(${rot})"`
    if (kind === 'circle')
      shapes.push(`<circle ${tf} r="${s / 2}" fill="${fill}" opacity="${op}"/>`)
    else if (kind === 'square')
      shapes.push(
        `<rect ${tf} x="${-s / 2}" y="${-s / 2}" width="${s}" height="${s}" rx="${s / 5}" fill="${fill}" opacity="${op}"/>`
      )
    else if (kind === 'triangle')
      shapes.push(
        `<path ${tf} d="M0 ${-s / 1.8}L${s / 2} ${s / 3.2}L${-s / 2} ${s / 3.2}Z" fill="${fill}" stroke="${fill}" stroke-width="${s / 8}" stroke-linejoin="round" opacity="${op}"/>`
      )
    else if (kind === 'ring')
      shapes.push(
        `<circle ${tf} r="${s / 2.4}" fill="none" stroke="${fill}" stroke-width="${s / 7}" opacity="${op}"/>`
      )
    else
      shapes.push(
        `<rect ${tf} x="${-s / 1.4}" y="${-s / 5}" width="${s * 1.4}" height="${s / 2.5}" rx="${s / 5}" fill="${fill}" opacity="${op}"/>`
      )
  }
  const icon = toSvg(t.icon, { size: 92, color: t.bg, strokeWidth: 1.7 })
    .replace(/ class="[^"]*"| aria-hidden="true"/g, '')
    .replace('<svg ', `<svg x="${W / 2 - 46}" y="${H / 2 - 46}" `)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<defs>
<linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t.bg}"/><stop offset="1" stop-color="${t.deep}"/></linearGradient>
<pattern id="d" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="#fff" opacity="0.16"/></pattern>
</defs>
<rect width="${W}" height="${H}" fill="url(#g)"/>
<rect width="${W}" height="${H}" fill="url(#d)"/>
${shapes.join('\n')}
<circle cx="${W / 2 + 6}" cy="${H / 2 + 10}" r="86" fill="#000" opacity="0.12"/>
<circle cx="${W / 2}" cy="${H / 2}" r="86" fill="#fff"/>
${icon}
</svg>
`
}
