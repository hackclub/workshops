// A plain picture for every guide that has none of its own: the topic's Kubai icon on a quiet tint of the topic's
// colour. Many of these sit side by side on the home page, so they stay in the background and leave the attention to
// real pictures. Served as /covers/<guide>.svg (src/app/covers/[file]/route.ts) and drawn into each page's share
// picture (src/lib/og.ts).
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

// Hack Club's palette, per topic: its colour, and a deeper shade for the share picture.
const look: Record<string, { bg: string; deep: string; icon: KubaiIconData }> =
  {
    web: { bg: '#338eda', deep: '#1f6fb5', icon: Globe },
    games: { bg: '#a633d6', deep: '#7d22a6', icon: Gamepad },
    hardware: { bg: '#ec3750', deep: '#c42540', icon: Cpu },
    cad: { bg: '#ff8c37', deep: '#e06a12', icon: Cube },
    bots: { bg: '#2fa8c7', deep: '#1d84a1', icon: Bot },
    terminal: {
      bg: '#21b58b',
      deep: '#148a68',
      icon: SquareTerminal
    },
    ai: { bg: '#e8b10b', deep: '#c48f00', icon: Sparkles },
    clubs: { bg: '#3c4858', deep: '#273240', icon: Users },
    software: { bg: '#e2475f', deep: '#b93049', icon: Code },
    pcb: {
      bg: '#2c8c5a',
      deep: '#1c6a42',
      icon: CircuitBoard
    },
    tools: { bg: '#8492a6', deep: '#5f6b7c', icon: Toolbox }
  }
const fallback = {
  bg: '#8492a6',
  deep: '#5f6b7c',
  icon: BookOpen
}
// Pages that aren't a guide (home, programs, docs) use Hack Club red.
const brand = {
  bg: '#ec3750',
  deep: '#a8233a',
  icon: BookOpen
}
export const lookFor = (topic: string) =>
  topic === '' ? brand : (look[topic.toLowerCase()] ?? fallback)

const W = 800
const H = 450

/** `part` of one colour in another, both as #rrggbb. */
const mix = (color: string, base: string, part: number) =>
  '#' +
  [1, 3, 5]
    .map(i => {
      const [a, b] = [color, base].map(c => parseInt(c.slice(i, i + 2), 16))
      return Math.round(a * part + b * (1 - part))
        .toString(16)
        .padStart(2, '0')
    })
    .join('')

export function coverSvg(topic: string) {
  const t = lookFor(topic)
  const icon = toSvg(t.icon, { size: 104, color: t.bg, strokeWidth: 1.5 })
    .replace(/ class="[^"]*"| aria-hidden="true"/g, '')
    .replaceAll(t.bg, 'currentColor')
    .replace('<svg ', `<svg x="${W / 2 - 52}" y="${H / 2 - 52}" `)
  const [dark, light] = [
    { plate: mix(t.bg, '#23242d', 0.16), icon: mix(t.bg, '#ffffff', 0.75) },
    { plate: mix(t.bg, '#ffffff', 0.14), icon: mix(t.bg, '#17171d', 0.85) }
  ]
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" color="${dark.icon}">
<style>@media (prefers-color-scheme: light) { svg { color: ${light.icon} } .plate { fill: ${light.plate} } }</style>
<rect class="plate" width="${W}" height="${H}" fill="${dark.plate}"/>
${icon}
</svg>
`
}
