export default function Testimonial(){
  return (
    <section className="bg-gradient-to-r from-panel to-ink">
      <div className="mx-auto max-w-6xl px-4 py-16 grid md:grid-cols-[220px_1fr] gap-8 items-center">
        <img className="h-48 w-48 rounded-full object-cover border-4 border-mint/40" src="/assets/user.jpg" />
        <div>
          <p className="text-2xl">“Deoki combines excellent live chat, ticketing and automation that allow us provide quality.”</p>
          <div className="mt-4 flex gap-3">
            <button className="rounded-md bg-mint text-ink font-semibold px-5 py-2">Get Started</button>
            <button className="rounded-md border border-white/20 px-5 py-2">Learn more</button>
          </div>
        </div>
      </div>
    </section>
  )
}
