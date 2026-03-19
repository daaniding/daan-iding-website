'use client'
import { motion } from 'framer-motion'

const stappen = [
  { num: '01', title: 'Kennismaking', desc: 'We bellen of spreken af in Breukelen. Jij vertelt wat je wilt, ik stel de juiste vragen. Geen kosten, geen verplichtingen.' },
  { num: '02', title: 'Ontwerp & akkoord', desc: 'Ik maak een eerste opzet en stuur een heldere offerte. Pas als jij groen licht geeft, beginnen we.' },
  { num: '03', title: 'Bouwen', desc: 'Ik bouw de site met tussentijdse updates. Gemiddeld binnen twee weken klaar voor oplevering.' },
  { num: '04', title: 'Live & uitleg', desc: 'Je site gaat online en ik leg alles rustig uit. Daarna hoef je nergens aan te denken.' },
]

export default function Werkwijze() {
  return (
    <section id="werkwijze" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-400 mb-4">
            <span className="w-6 h-px bg-blue-400" /> Hoe we werken
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
            Van gesprek naar{' '}
            <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              live in 4 stappen
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Animated connecting line */}
          <div className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-px overflow-hidden">
            <motion.div
              initial={{ scaleX: 0, originX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="h-full bg-gradient-to-r from-blue-500/0 via-blue-500/50 to-blue-500/0"
            />
          </div>

          {stappen.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.12 }}
              className="relative group"
            >
              <div className="relative z-10 w-16 h-16 rounded-full bg-[#0D1526] border border-blue-500/20 flex items-center justify-center mb-5 mx-auto lg:mx-0 group-hover:border-blue-400/50 group-hover:shadow-lg group-hover:shadow-blue-500/15 transition-all duration-300">
                <span
                  className="text-xl font-bold bg-gradient-to-br from-blue-400 to-indigo-400 bg-clip-text text-transparent"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {s.num}
                </span>
              </div>
              <div className="text-center lg:text-left">
                <h3 className="text-lg font-bold text-white mb-2" style={{ fontFamily: 'var(--font-display)' }}>
                  {s.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
