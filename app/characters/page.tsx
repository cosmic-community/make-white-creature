import { getCharacters } from '@/lib/cosmic'
import CharacterCard from '@/components/CharacterCard'

export const metadata = { title: 'Characters · Make White Creature' }

export default async function CharactersPage() {
  const characters = await getCharacters()

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="text-center font-display text-4xl font-bold md:text-5xl">The Cast 🐾</h1>
      <p className="mx-auto mt-3 max-w-xl text-center text-ink/60">
        Everyone who shows up (and laughs, and gets sticky) in the story.
      </p>
      {characters.length === 0 ? (
        <p className="mt-12 rounded-3xl bg-white p-8 text-center text-ink/60 shadow-soft">No characters yet.</p>
      ) : (
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {characters.map((c) => (
            <CharacterCard key={c.id} character={c} />
          ))}
        </div>
      )}
    </div>
  )
}