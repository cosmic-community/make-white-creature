import type { WeatherKind } from '@/types'

interface WeatherOverlayProps {
  kind: WeatherKind
  density?: number
}

// Deterministic positions to avoid hydration mismatches
function drops(count: number): { left: number; delay: number; duration: number; scale: number }[] {
  return Array.from({ length: count }, (_, i) => ({
    left: (i * 37 + 11) % 100,
    delay: ((i * 53) % 30) / 10,
    duration: 1.2 + ((i * 29) % 15) / 10,
    scale: 0.7 + ((i * 17) % 6) / 10,
  }))
}

export default function WeatherOverlay({ kind, density }: WeatherOverlayProps) {
  if (kind === 'none') return null

  if (kind === 'sunshine') {
    return (
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_10%,rgba(253,224,71,0.55),rgba(251,191,36,0.15)_40%,transparent_70%)] animate-glow" />
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-yellow-300 opacity-80 blur-sm animate-glow md:h-56 md:w-56" />
      </div>
    )
  }

  if (kind === 'rain') {
    return (
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden bg-sky-900/10">
        {drops(density ?? 50).map((d, i) => (
          <span
            key={i}
            className="absolute -top-8 h-6 w-0.5 rounded-full bg-sky-400/70 animate-fall"
            style={{ left: `${d.left}%`, animationDelay: `${d.delay}s`, animationDuration: `${d.duration * 0.6}s` }}
          />
        ))}
      </div>
    )
  }

  // Peanut butter rain
  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden bg-amber-900/5">
      {drops(density ?? 28).map((d, i) => (
        <span
          key={i}
          className="absolute -top-10 animate-fall"
          style={{ left: `${d.left}%`, animationDelay: `${d.delay}s`, animationDuration: `${d.duration + 1.2}s` }}
        >
          <span
            className="block h-5 w-4 rounded-[50%_50%_45%_55%/60%_60%_40%_40%] bg-peanut shadow-[inset_-2px_-3px_0_rgba(0,0,0,0.2)]"
            style={{ transform: `scale(${d.scale})` }}
          >
            <span className="ml-1 mt-1 block h-1.5 w-1 rounded-full bg-peanut-light" />
          </span>
        </span>
      ))}
      <div className="absolute inset-x-0 bottom-0 h-4 rounded-t-full bg-peanut/70" />
    </div>
  )
}