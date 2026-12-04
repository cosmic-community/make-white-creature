export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t-2 border-white bg-cream py-8 text-center text-sm text-ink/50">
      <p>© {year} Make White Creature · No greedy apps were harmed. 🥜</p>
    </footer>
  )
}