export default function Footer(){
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-10 grid md:grid-cols-4 gap-8 text-sm text-gray-300">
        <div>
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded bg-teal" /><span className="font-semibold text-white">Investobull</span>
          </div>
          <p className="mt-3">The new way of cashless payment.</p>
        </div>
        {['Company','Product','Support'].map((h,i)=>(
          <div key={i}>
            <h5 className="font-semibold text-white">{h}</h5>
            <ul className="mt-3 space-y-2">
              <li><a className="hover:text-white">About</a></li>
              <li><a className="hover:text-white">Blog</a></li>
              <li><a className="hover:text-white">Contact</a></li>
            </ul>
          </div>
        ))}
      </div>
      <div className="py-6 text-center text-xs text-gray-400">© {new Date().getFullYear()} Investobull. All rights reserved.</div>
    </footer>
  )
}
