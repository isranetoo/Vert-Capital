export default function CTA(){
  return (
    <section className="mx-auto max-w-5xl px-4 py-14">
      <div className="rounded-2xl bg-panel border border-white/10 p-8 md:p-12 text-center shadow-soft">
        <h3 className="text-2xl font-bold">New user? Start your free trial now.</h3>
        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
          <input className="rounded-md bg-black/30 border border-white/10 px-4 py-3 w-full sm:w-80" placeholder="Enter your email" />
          <button className="rounded-md bg-mint text-ink font-semibold px-6 py-3">Get Started</button>
        </div>
      </div>
    </section>
  )
}
