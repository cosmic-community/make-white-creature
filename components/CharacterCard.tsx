import Link from 'next/link'
import type { Character } from '@/types'
import { getCharacterName, getImageUrl, getMetafieldValue } from '@/lib/cosmic'
import { safeColor, tint } from '@/lib/colors'
import CreatureMascot from '@/components/CreatureMascot'

export default function CharacterCard({ character }: { character: Character }) {
  const name = getCharacterName(character)
  const color = safeColor(getMetafieldValue(character.metadata?.signature_color))
  const avatar = getImageUrl(character.metadata?.avatar)
  const personality = getMetafieldValue(character.metadata?.personality)

  return (
    <Link
      href={`/characters/${character.slug}`}
      className="group flex flex-col items-center rounded-[2rem] border-4 bg-white p-6 text-center shadow-soft transition hover:-translate-y-1 hover:rotate-1"
      style={{ borderColor: color, backgroundColor: tint(color, 0.06) }}
    >
      <div
        className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border-4 bg-white group-hover:animate-wobble"
        style={{ borderColor: color }}
      >
        {avatar ? (
          <img src={`${avatar}?w=256&h=256&fit=crop&auto=format,compress`} alt={name} width={128} height={128} className="h-full w-full object-cover" />
        ) : (
          <CreatureMascot size={100} />
        )}
      </div>
      <h3 className="mt-4 font-display text-2xl font-bold" style={{ color }}>
        {name}
      </h3>
      <span className="mt-2 h-1.5 w-12 rounded-full" style={{ backgroundColor: color }} />
      <p className="mt-3 line-clamp-3 text-ink/70">{personality || 'Full of surprises.'}</p>
    </Link>
  )
}