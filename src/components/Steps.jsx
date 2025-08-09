const steps = [
  {title:'Crie sua conta', desc:'Registro rápido e verificado.'},
  {title:'Gerencie seu dashboard', desc:'Acompanhe KPIs e metas.'},
  {title:'Comece a investir', desc:'Execute com segurança.'},
]
export default function Steps(){
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="grid md:grid-cols-3 gap-6">
        {steps.map((s,i)=>(
          <div key={i} className="rounded-xl bg-panel border border-white/10 p-6">
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded bg-black/30">{i+1}</div>
            <h4 className="font-semibold">{s.title}</h4>
            <p className="mt-2 text-sm text-gray-300">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
