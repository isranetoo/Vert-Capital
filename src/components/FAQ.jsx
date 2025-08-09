import { useState } from 'react'
function Item({q,a}) {
  const [open,setOpen]=useState(false)
  return (
    <div className="border-b border-white/10">
      <button onClick={()=>setOpen(!open)} className="w-full flex items-center justify-between py-4 text-left">
        <span className="font-medium">{q}</span>
        <span className="text-mint">{open ? '–' : '+'}</span>
      </button>
      {open && <p className="pb-4 text-sm text-gray-300">{a}</p>}
    </div>
  )
}
export default function FAQ(){
  const faqs = [
    {q:'Lorem ipsum dolor sit amet consectetur?', a:'Resposta curta com detalhes do produto...'},
    {q:'Como funciona o limite de despesas?', a:'Você define metas e alertas...'},
  ]
  return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      <h2 className="text-center text-3xl font-bold">Frequently Asked Question</h2>
      <div className="mx-auto mt-2 h-1 w-24 rounded bg-mint/60" />
      <div className="mt-6 rounded-xl bg-panel border border-white/10 p-2">
        {faqs.map((f,i)=><Item key={i} {...f} />)}
      </div>
    </section>
  )
}
