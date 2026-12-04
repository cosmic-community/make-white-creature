const DEFAULT_COLOR = '#A78BFA'

export function safeColor(value: string): string {
  const v = value.trim()
  return v.length > 0 ? v : DEFAULT_COLOR
}

// Returns a translucent version of a hex color; falls back to soft lilac for non-hex values
export function tint(color: string, alpha: number): string {
  const match = /^#?([0-9a-f]{6})$/i.exec(color.trim())
  const hex = match?.[1]
  if (!hex) return `rgba(167,139,250,${alpha})`
  const r = parseInt(hex.slice(0, 2), 16)
  const g = parseInt(hex.slice(2, 4), 16)
  const b = parseInt(hex.slice(4, 6), 16)
  return `rgba(${r},${g},${b},${alpha})`
}