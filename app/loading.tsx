import CreatureMascot from '@/components/CreatureMascot'

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center py-24">
      <CreatureMascot size={140} />
      <p className="mt-4 font-display text-xl text-ink/60">Loading… hahaha</p>
    </div>
  )
}