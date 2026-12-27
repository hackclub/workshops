// One Kubai icon (https://icons.kubai.design, MIT), drawn on the server, so it shows before any script runs.
// Line icons follow the text colour; the full-colour ones are tinted, in Hack Club red unless told otherwise.
// src/components/IconMotion.tsx makes them move when their button or link is hovered.
import { toSvg, type KubaiIconData } from 'kubai-icons'

type Props = {
  icon: KubaiIconData
  size?: number
  strokeWidth?: number
  color?: string
  className?: string
}

export function Icon({
  icon,
  size = 20,
  strokeWidth,
  color,
  className
}: Props) {
  const line = icon.style === 'line'
  const tint = color ?? (line ? undefined : 'var(--hc-red)')
  const svg = toSvg(icon, {
    size,
    ...(tint && { color: tint }),
    ...(strokeWidth && { strokeWidth })
  })
  const [, attributes, inner] = svg.match(/^<svg ([^>]*)>([\s\S]*)<\/svg>$/)!
  const get = (name: string) =>
    attributes.match(new RegExp(`${name}="([^"]*)"`))?.[1]
  return (
    <svg
      viewBox={get('viewBox')}
      width={size}
      height={size}
      fill="none"
      overflow="visible"
      className={`${className ? `${className} ` : ''}${get('class')}`}
      style={tint ? { color: tint } : undefined}
      aria-hidden="true"
      data-ki={`${line ? 'line' : 'layered'}:${icon.name}`}
      dangerouslySetInnerHTML={{ __html: inner }}
    />
  )
}
