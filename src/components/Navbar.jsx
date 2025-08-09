export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 bg-ink/70 backdrop-blur border-b border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded bg-teal" />
          <span className="font-semibold">Investobull</span>
        </div>
        <nav className="hidden md:flex gap-6 text-sm text-gray-300">
          <a className="hover:text-white">About</a>
          <a className="hover:text-white">Features</a>
          <a className="hover:text-white">Pricing</a>
          <a className="hover:text-white">Support</a>
        </nav>
        <button className="rounded-md bg-mint text-ink font-semibold px-4 py-2">
          Comece Grátis
        </button>
      </div>
    </header>
  )
}
