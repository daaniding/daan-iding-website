'use client'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import Link from 'next/link'

const plannen = [
  {
    name: 'Starter', price: '449', suffix: 'eenmalig',
    desc: "Perfect voor ZZP'ers die professioneel online willen staan.",
    features: ["Tot 5 pagina's", 'Uniek ontwerp', 'Mobielvriendelijk', 'Contactformulier', 'Oplevering binnen 2 weken'],
    cta: 'Stuur een bericht', featured: false,
  },
  {
    name: 'Business', price: '895', suffix: 'eenmalig', badge: 'Meest gekozen',
    desc: "Voor ondernemers die écht willen opvallen en meer klanten binnenhalen.",
    features: ["Tot 10 pagina's", 'Premium ontwerp & animaties', 'SEO-optimalisatie', 'Google Analytics', '1 maand gratis support', 'Oplevering binnen 3 weken'],
    cta: 'Plan een gratis gesprek', featured: true,
  },
  {
    name: 'Maatwerk', price: '—', suffix: 'op aanvraag',
    desc: 'Webapplicaties, klantportalen en complexere projecten.',
    features: ['Web app / klantportaal', 'Online reserveringen', 'API-koppelingen', 'Volledig op maat', 'Heldere offerte vooraf'],
    cta: 'Vertel me je idee', featured: false,
  },
]

export default function Prijzen() {
  return (
    <section id="prijzen" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-600/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-400 mb-4">
            <span className="w-6 h-px bg-blue-400" /> Tarieven <span className="w-6 h-px bg-blue-400" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
            Transparante prijzen,{' '}
            <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              geen verrassingen
            </span>
          </h2>
          <p className="mt-4 text-slate-400 max-w-md mx-auto text-sm">
            Alle pakketten zijn eenmalig. Geen verborgen kosten, geen abonnement tenzij je dat wilt.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {plannen.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.55, delay: i * 0.1 }}
              className={`relative rounded-2xl p-6 border transition-all duration-300 hover:-translate-y-1 ${
                p.featured
                  ? 'bg-gradient-to-b from-blue-600/12 to-[#0D1526] border-blue-500/40 shadow-2xl shadow-blue-500/10'
                  : 'bg-[#0D1526] border-white/5 hover:border-blue-500/20'
              }`}
            >
              {/* Animated gradient border on featured */}
              {p.featured && <div className="animated-border" />}

              {p.badge && (
                <div className="inline-block px-3 py-1 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-400 text-xs font-bold uppercase tracking-wider mb-4">
                  {p.badge}
                </div>
              )}

              <div className="mb-5">
                <h3 className="text-xl font-bold text-white mb-1" style={{ fontFamily: 'var(--font-display)' }}>
                  {p.name}
                </h3>
                <p className="text-sm text-slate-400">{p.desc}</p>
              </div>

              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-bold text-white" style={{ fontFamily: 'var(--font-display)' }}>
                  {p.price !== '—' ? `€${p.price}` : '—'}
                </span>
                <span className="text-sm text-slate-500">{p.suffix}</span>
              </div>

              <ul className="space-y-3 mb-8">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <Check className={`w-4 h-4 flex-shrink-0 mt-0.5 ${p.featured ? 'text-blue-400' : 'text-slate-500'}`} />
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                href="#contact"
                className={`block w-full text-center px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 ${
                  p.featured
                    ? 'bg-blue-500 hover:bg-blue-400 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-400/35'
                    : 'bg-white/5 hover:bg-white/8 border border-white/10 hover:border-white/20 text-slate-300 hover:text-white'
                }`}
              >
                {p.cta}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
