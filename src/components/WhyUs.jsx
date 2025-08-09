export default function WhyUs(){
  const cards = [
    {title:'Lots Choices', desc:'Vários tipos de investimentos.'},
    {title:'Minimal Risk', desc:'Gestão de risco e limite.'},
    {title:'High Profit', desc:'Foco em retorno consistente.'},
    {title:'Legal', desc:'Conformidade e auditoria.'},
  ]
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/10 rounded-xl overflow-hidden border border-white/10">
        {cards.map((c,i)=>(
          <div key={i} className="p-6 bg-panel/60">
            <h4 className="font-semibold">{c.title}</h4>
            <p className="mt-2 text-sm text-gray-300">{c.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
