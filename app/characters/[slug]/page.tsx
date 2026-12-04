// app/characters/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  getCharacter,
  getCharacterName,
  getImageUrl,
  getMetafieldValue,
  getScenesForCharacter,
  toStoryFrame,
} from '@/lib/cosmic'
import { safeColor, tint } from '@/lib/colors'
import CreatureMascot from '@/components/CreatureMascot'

export default async function CharacterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const character = await getCharacter(slug)
  if (!character) notFound()

  const scenes = await getScenesForCharacter(character.id)
  const frames = scenes.map(toStoryFrame)
  const name = getCharacterName(character)
  const color = safeColor(getMetafieldValue(character.metadata?.signature_color))
  const avatar = getImageUrl(character.metadata?.avatar)
  const personality = getMetafieldValue(character.metadata?.personality)

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <meta name="cosmic-context" content={JSON.stringify({ object_id: character.id, object_type: character.type })} />
      <Link href="/characters" className="font-bold text-sky-600 hover:underline">
        ← All characters
      </Link>

      <section
        className="mt-6 flex flex-col items-center gap-8 rounded-[2.5rem] border-4 bg-white p-8 shadow-soft md:flex-row"
        style={{ borderColor: color, backgroundColor: tint(color, 0.08) }}
      >
        <div
          className="flex h-48 w-48 flex-none items-center justify-center overflow-hidden rounded-full border-4 bg-white animate-float"
          style={{ borderColor: color }}
        >
          {avatar ? (
            <img src={`${avatar}?w=400&h=400&fit=crop&auto=format,compress`} alt={name} width={192} height={192} className="h-full w-full object-cover" />
          ) : (
            <CreatureMascot size={150} />
          )}
        </div>
        <div className="text-center md:text-left">
          <h1 className="font-display text-4xl font-bold md:text-5xl" style={{ color }}>
            {name}
          </h1>
          <p className="mt-4 text-lg text-ink/75">{personality || 'A mysterious personality.'}</p>
        </div>
      </section>

      <h2 className="mb-6 mt-14 font-display text-3xl font-bold">Appears in {frames.length} scene{frames.length === 1 ? '' : 's'}</h2>
      {frames.length === 0 ? (
        <p className="rounded-3xl bg-white p-8 text-center text-ink/60 shadow-soft">Not in any scenes yet.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2">
          {frames.map((f) => (
            <Link
              key={f.id}
              href={`/story?scene=${f.number}`}
              className="group overflow-hidden rounded-3xl border-2 bg-white shadow-soft transition hover:-translate-y-1"
              style={{ borderColor: color }}
            >
              <div className="relative h-40 bg-gradient-to-br from-sky-100 to-amber-50">
                {f.backgroundUrl && (
                  <img src={`${f.backgroundUrl}?w=800&h=320&fit=crop&auto=format,compress`} alt={f.title} className="h-full w-full object-cover" />
                )}
                <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 font-display text-sm font-bold shadow-soft">
                  Scene {f.number}
                </span>
                <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold">
                  {f.weatherLabel}
                </span>
              </div>
              <div className="p-5">
                <p className="font-display text-lg font-semibold group-hover:underline">{f.title}</p>
                <p className="mt-1 line-clamp-2 text-ink/70">“{f.dialogue || '…'}”</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}