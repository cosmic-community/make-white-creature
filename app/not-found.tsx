import Link from 'next/link'
import CreatureMascot from '@/components/CreatureMascot'

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-6 py-20 text-center">
      <CreatureMascot size={200} saying="huh?" />
      <h1 className="mt-6 font-display text-4xl font-bold">Lost in the peanut butter</h1>
      <p className="mt-3 text-ink/60">This page got too sticky to find.</p>
      <Link href="/" className="btn-sticker mt-8 bg-peanut text-white">
        Go home
      </Link>
    </div>
  )
}