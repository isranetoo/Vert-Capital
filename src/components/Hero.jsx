export default function Hero() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
          We make it easy for <br /> everyone to invest
        </h1>
        <p className="mt-4 text-gray-300 max-w-2xl mx-auto">
          A clean platform to manage, monitor and grow your investments with safety and clarity.
        </p>

        <div className="mt-8 flex items-center justify-center gap-3">
          <button className="rounded-md bg-mint text-ink font-semibold px-5 py-3">Get Started</button>
          <button className="rounded-md border border-white/20 px-5 py-3">Watch Demo</button>
        </div>

        {/* mockups: cards do dashboard */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[1,2,3].map(i => (
            <div key={i} className="rounded-xl bg-panel/70 border border-white/10 p-4 shadow-soft">
              <div className="h-28 bg-black/20 rounded-md" />
              <p className="mt-3 text-sm text-gray-300">Small metric/graph</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
