export default function FeatureShowcase(){
  const blocks = [
    {title:'One Click Balance view', text:'Resumo completo do portfólio.'},
    {title:'Expense with Our Limiter', text:'Controle de gastos e metas.'},
    {title:'Custom & Plugin Development', text:'Integrações e relatórios.'},
  ]
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-center text-3xl font-bold">Some of Wonderful Features</h2>
      <div className="mx-auto mt-2 h-1 w-24 rounded bg-mint/60" />
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        {blocks.map((b,i)=>(
          <article key={i} className="rounded-2xl bg-panel border border-white/10 p-6 shadow-soft">
            <div className="h-48 bg-black/20 rounded mb-4" />
            <h3 className="font-semibold">{b.title}</h3>
            <p className="mt-2 text-sm text-gray-300">{b.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
