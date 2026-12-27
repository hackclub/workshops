// The icons that move, loaded once the page has settled (src/components/IconMotion.tsx). An icon that isn't in this
// list still shows, it just stays still.
import {
  animate,
  bindTrigger,
  triggerHost,
  type KubaiIconData
} from 'kubai-icons'
import {
  Award,
  Certificate,
  Clapperboard,
  GitBranch,
  Globe,
  HandHeart,
  PartyPopper,
  Presentation,
  Users
} from 'kubai-icons'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bot,
  Braces,
  Check,
  ChevronDown,
  CircuitBoard,
  Clock,
  ClockAlert,
  Code,
  Cpu,
  Cube,
  ExternalLink,
  FlagTriangleRight,
  Gamepad,
  Gauge,
  Globe as GlobeLine,
  Hourglass,
  Laptop,
  Live,
  MessageCircleQuestion,
  Moon,
  Pencil,
  Search,
  Sidebar,
  Sparkles,
  SquareTerminal,
  Sun,
  Toolbox,
  Users as UsersLine,
  X
} from 'kubai-icons/line'

const icons = new Map<string, KubaiIconData>([
  ...[
    Award,
    Certificate,
    Clapperboard,
    GitBranch,
    Globe,
    HandHeart,
    PartyPopper,
    Presentation,
    Users
  ].map(i => [`layered:${i.name}`, i] as const),
  ...[
    ArrowRight,
    ArrowUpRight,
    BookOpen,
    Bot,
    Braces,
    Check,
    ChevronDown,
    CircuitBoard,
    Clock,
    ClockAlert,
    Code,
    Cpu,
    Cube,
    ExternalLink,
    FlagTriangleRight,
    Gamepad,
    Gauge,
    GlobeLine,
    Hourglass,
    Laptop,
    Live,
    MessageCircleQuestion,
    Moon,
    Pencil,
    Search,
    Sidebar,
    Sparkles,
    SquareTerminal,
    Sun,
    Toolbox,
    UsersLine,
    X
  ].map(i => [`line:${i.name}`, i] as const)
])

const awake = new WeakSet<Element>()

/** Wakes the icons in a button or link the first time someone reaches it, just before its own hover event. */
export function wake(e: Event) {
  const host = (e.target as Element | null)?.closest?.(
    'a, button, label, summary'
  )
  if (!host) return
  for (const svg of host.querySelectorAll<SVGSVGElement>('svg[data-ki]')) {
    if (awake.has(svg)) continue
    awake.add(svg)
    const icon = icons.get(svg.dataset.ki ?? '')
    const target = icon && triggerHost(svg, icon, 'auto')
    if (icon && target) bindTrigger(target, animate(svg, icon), icon)
  }
}
