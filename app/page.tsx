import Link from 'next/link'
import { getCharacters, getScenes, toStoryFrame } from '@/lib/cosmic'
import CreatureMascot from '@/components/CreatureMascot'
import WeatherOverlay from '@/components/WeatherOverlay'
import CharacterCard from '@/components/CharacterCard'

export default async function HomePage() {
  const [characters, scenes] = await Promise.all([getCharacters(), getScenes()])
  const frames = scenes.map(toStoryFrame)

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b-4 border-white bg-gradient-to-b from-sky-100 via-cream to-amber-50">
        <WeatherOverlay kind="peanut" density={14} />
        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:py-24">
          <div className="text-center md:text-left">
            <span className="inline-block rounded-full bg-white px-4 py-1 text-sm font-bold text-peanut shadow-soft">
              🥜 A tiny animated tale
            </span>
            <h1 className="mt-5 font-display text-5xl font-bold leading-tight md:text-6xl">
              Meet the <span className="text-sky-500">White Creature</span>
            </h1>
            <p className="mt-5 text-lg text-ink/70">
              A fluffy little friend laughs off the greedy apps, picks Cosmic AI, and then something sticky happens in the sky.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4 md:justify-start">
              <Link href="/story" className="btn-sticker bg-peanut text-white">
                ▶ Start the story
              </Link>
              <Link href="/characters" className="btn-sticker bg-white text-ink">
                Meet the cast
              </Link>
            </div>
          </div>
          <div className="flex justify-center">
            <CreatureMascot size={300} saying="hahaha!" />
          </div>
        </div>
      </section>

      {/* Characters preview */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-bold">The cast 🐾</h2>
          <Link href="/characters" className="font-bold text-sky-600 hover:underline">
            See all →
          </Link>
        </div>
        {characters.length === 0 ? (
          <p className="rounded-3xl bg-white p-8 text-center text-ink/60 shadow-soft">No characters yet.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {characters.slice(0, 3).map((c) => (
              <CharacterCard key={c.id} character={c} />
            ))}
          </div>
        )}
      </section>

      {/* Scene list */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <h2 className="mb-8 font-display text-3xl font-bold">The scenes 🎬</h2>
        {frames.length === 0 ? (
          <p className="rounded-3xl bg-white p-8 text-center text-ink/60 shadow-soft">No scenes yet.</p>
        ) : (
          <ol className="grid gap-4 md:grid-cols-2">
            {frames.map((f) => (
              <li key={f.id}>
                <Link
                  href={`/story?scene=${f.number}`}
                  className="flex items-start gap-4 rounded-3xl border-2 bg-white p-5 shadow-soft transition hover:-translate-y-1"
                  style={{ borderColor: f.character?.color ?? '#E5E7EB' }}
                >
                  <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-cream font-display text-lg font-bold">
                    {f.number}
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-lg font-semibold">{f.title}</p>
                    <p className="line-clamp-2 text-ink/70">
                      {f.character ? <strong>{f.character.name}: </strong> : null}“{f.dialogue || '…'}”
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  )
}