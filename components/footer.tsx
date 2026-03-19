import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold shadow shadow-blue-500/20">
            D
          </div>
          <span className="text-sm text-slate-500">Daan Iding Webdesign · Breukelen</span>
        </div>
        <p className="text-xs text-slate-600">© 2025 Daan Iding. KVK: 12345678</p>
        <div className="flex gap-5 text-xs text-slate-600">
          {[['Diensten', '#diensten'], ['Prijzen', '#prijzen'], ['Contact', '#contact']].map(([label, href]) => (
            <Link key={href} href={href} className="hover:text-slate-400 transition-colors">
              {label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  )
}
