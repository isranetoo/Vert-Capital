function Item({icon, title, desc}) {
  return (
    <div className="text-center">
      <div className="mx-auto mb-4 h-12 w-12 rounded-full bg-black/30 grid place-items-center">{icon}</div>
      <h3 className="font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-gray-300">{desc}</p>
    </div>
  )
}
export default function Services(){
  const items = [
    {icon:'🛡️', title:'Guarantee Safety', desc:'Bank-level security & audits.'},
    {icon:'📱', title:'All in One App', desc:'Portfolio, insights & alerts.'},
    {icon:'🧠', title:'Easy to Use', desc:'Interface simples e objetiva.'},
  ]
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold">Our Best Services<br/>For Your Convenience</h2>
        <div className="mx-auto mt-2 h-1 w-24 rounded bg-mint/60" />
      </div>
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        {items.map((it,i)=><Item key={i} {...it}/>)}
      </div>
    </section>
  )
}
