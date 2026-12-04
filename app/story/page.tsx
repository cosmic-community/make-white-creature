import { getScenes, toStoryFrame } from '@/lib/cosmic'
import StoryPlayer from '@/components/StoryPlayer'

export const metadata = { title: 'The Story · Make White Creature' }

export default async function StoryPage({ searchParams }: { searchParams: Promise<{ scene?: string }> }) {
  const { scene } = await searchParams
  const scenes = await getScenes()
  const frames = scenes.map(toStoryFrame)
  const wanted = Number(scene)
  const found = Number.isFinite(wanted) ? frames.findIndex((f) => f.number === wanted) : -1

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 md:px-6">
      <h1 className="mb-2 text-center font-display text-4xl font-bold">The Story 🎬</h1>
      <p className="mb-8 text-center text-ink/60">Use the buttons or your ← → arrow keys.</p>
      <StoryPlayer frames={frames} initialIndex={found >= 0 ? found : 0} />
    </div>
  )
}