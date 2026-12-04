import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-white bg-cream/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2 font-display text-xl font-bold">
          <span className="text-2xl">☁️</span>
          <span className="hidden sm:inline">Make White Creature</span>
        </Link>
        <div className="flex items-center gap-2 font-bold">
          <Link href="/story" className="rounded-full px-4 py-2 hover:bg-white">
            Story
          </Link>
          <Link href="/characters" className="rounded-full px-4 py-2 hover:bg-white">
            Characters
          </Link>
        </div>
      </nav>
    </header>
  )
}