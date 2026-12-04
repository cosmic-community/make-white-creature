'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import type { StoryFrame } from '@/types'
import WeatherOverlay from '@/components/WeatherOverlay'
import SpeechBubble from '@/components/SpeechBubble'
import CreatureMascot from '@/components/CreatureMascot'

interface StoryPlayerProps {
  frames: StoryFrame[]
  initialIndex?: number
}

export default function StoryPlayer({ frames, initialIndex = 0 }: StoryPlayerProps) {
  const total = frames.length
  const [index, setIndex] = useState<number>(Math.min(Math.max(initialIndex, 0), Math.max(total - 1, 0)))

  const goNext = useCallback(() => setIndex((i) => Math.min(i + 1, total - 1)), [total])
  const goPrev = useCallback(() => setIndex((i) => Math.max(i - 1, 0)), [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        goNext()
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        goPrev()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [goNext, goPrev])

  const frame = frames[index]
  if (!frame) {
    return (
      <div className="flex flex-col items-center rounded-[2.5rem] bg-white p-12 text-center shadow-soft">
        <CreatureMascot size={160} saying="no scenes!" />
        <p className="mt-6 text-ink/60">Add some scenes in Cosmic to start the story.</p>
      </div>
    )
  }

  const color = frame.character?.color ?? '#A78BFA'
  const isLast = index === total - 1

  return (
    <div>
      {/* Stage */}
      <div
        className="relative min-h-[420px] overflow-hidden rounded-[2.5rem] border-4 bg-gradient-to-b from-sky-100 to-amber-50 shadow-soft md:aspect-[16/9] md:min-h-0"
        style={{ borderColor: color }}
      >
        {frame.backgroundUrl ? (
          <img
            key={`bg-${frame.id}`}
            src={`${frame.backgroundUrl}?w=1600&h=900&fit=crop&auto=format,compress`}
            alt={frame.title}
            className="absolute inset-0 h-full w-full animate-pop object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center opacity-60">
            <CreatureMascot size={220} />
          </div>
        )}

        <WeatherOverlay kind={frame.weather} />

        <span className="absolute left-4 top-4 z-20 rounded-full bg-white px-4 py-1 font-display font-bold shadow-soft">
          Scene {frame.number} / {frames[total - 1]?.number ?? total}
        </span>
        <span className="absolute right-4 top-4 z-20 rounded-full bg-white/90 px-3 py-1 text-xs font-bold">
          {frame.weatherLabel}
        </span>

        <div key={frame.id} className="absolute inset-x-0 bottom-0 z-20 flex animate-pop items-end gap-3 p-4 md:gap-5 md:p-8">
          <div className="flex flex-none flex-col items-center">
            <div
              className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-4 bg-white animate-wobble md:h-28 md:w-28"
              style={{ borderColor: color }}
            >
              {frame.character?.avatarUrl ? (
                <img
                  src={`${frame.character.avatarUrl}?w=240&h=240&fit=crop&auto=format,compress`}
                  alt={frame.character.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <CreatureMascot size={80} />
              )}
            </div>
            {frame.character && (
              <Link
                href={`/characters/${frame.character.slug}`}
                className="mt-2 rounded-full px-3 py-0.5 text-xs font-bold text-white md:text-sm"
                style={{ backgroundColor: color }}
              >
                {frame.character.name}
              </Link>
            )}
          </div>
          <SpeechBubble text={frame.dialogue || '…'} color={color} />
        </div>
      </div>

      {frame.notes && <p className="mt-4 text-center text-sm italic text-ink/50">🎞️ {frame.notes}</p>}

      {/* Controls */}
      <div className="mt-6 flex items-center justify-between gap-4">
        <button onClick={goPrev} disabled={index === 0} className="btn-sticker bg-white text-ink disabled:opacity-40">
          ← Prev
        </button>
        <div className="flex flex-wrap justify-center gap-2">
          {frames.map((f, i) => (
            <button
              key={f.id}
              onClick={() => setIndex(i)}
              aria-label={`Go to scene ${f.number}`}
              className={`h-3 rounded-full transition-all ${i === index ? 'w-8' : 'w-3 bg-ink/20'}`}
              style={i === index ? { backgroundColor: color } : undefined}
            />
          ))}
        </div>
        {isLast ? (
          <button onClick={() => setIndex(0)} className="btn-sticker bg-peanut text-white">
            ↺ Again
          </button>
        ) : (
          <button onClick={goNext} className="btn-sticker bg-peanut text-white">
            Next →
          </button>
        )}
      </div>
    </div>
  )
}