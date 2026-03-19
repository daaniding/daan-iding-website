'use client'
import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { Zap, CheckCircle, Star } from 'lucide-react'

function Counter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let current = 0
    const step = target / 40
    const timer = setInterval(() => {
      current += step
      if (current >= target) { setCount(target); clearInterval(timer) }
      else setCount(Math.floor(current))
    }, 28)
    return () => clearInterval(timer)
  }, [inView, target])

  return <span ref={ref}>{count}{suffix}</span>
}

const usps = [
  { icon: Zap, title: 'Razendsnel geregeld', desc: 'Gemiddeld binnen twee weken live. Geen maandenlange trajecten.' },
  { icon: CheckCircle, title: "Vaste prijs, niks extra's", desc: 'Je weet van tevoren wat je betaalt. Geen verrassende facturen achteraf.' },
  { icon: Star, title: 'Lokaal & persoonlijk', desc: 'Ik ken de regio. Jij hebt altijd direct contact met mij — geen tussenpersoon.' },
]

const stats = [
  { value: 12, suffix: '+', label: 'Tevreden klanten' },
  { value: 2, suffix: ' wkn', label: 'Gem. oplevering' },
  { value: 100, suffix: '%', label: 'Vaste prijs' },
  { value: 3, suffix: '+', label: 'Jaar ervaring' },
]

export default function Over() {
  return (
    <section id="over" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Stats + quote */}
          <motion.div
            initial={{ opacity: 0, x: -32 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="grid grid-cols-2 gap-4 mb-6">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="p-5 rounded-2xl bg-[#0D1526] border border-white/5 hover:border-blue-500/20 transition-colors group"
                >
                  <div
                    className="text-4xl font-bold bg-gradient-to-br from-blue-400 to-indigo-400 bg-clip-text text-transparent mb-1 group-hover:from-blue-300 group-hover:to-indigo-300 transition-all"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    <Counter target={s.value} suffix={s.suffix} />
                  </div>
                  <div className="text-sm text-slate-500">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="p-5 rounded-2xl bg-blue-500/5 border border-blue-500/10">
              <p className="text-slate-300 text-sm leading-relaxed italic">
                &ldquo;Ik zag hoeveel lokale bedrijven geen fatsoenlijke website hadden. Dat is zonde.
                Een goede website hoeft niet duur of ingewikkeld te zijn.&rdquo;
              </p>
              <div className="flex items-center gap-3 mt-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold">
                  D
                </div>
                <span className="text-sm font-semibold text-white">Daan Iding</span>
              </div>
            </div>
          </motion.div>

          {/* Copy + USPs */}
          <motion.div
            initial={{ opacity: 0, x: 32 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-400 mb-4">
              <span className="w-6 h-px bg-blue-400" /> Over mij
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-6" style={{ fontFamily: 'var(--font-display)' }}>
              Hoi, ik ben Daan.{' '}
              <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                Lokaal, snel en eerlijk.
              </span>
            </h2>
            <div className="text-slate-400 leading-relaxed space-y-3 mb-8 text-sm">
              <p>
                Ik ben Daan Iding, webdeveloper uit Breukelen. Ik help kleine ondernemers en ZZP&apos;ers
                om professioneel online te staan — zonder dat je er zelf veel aan hoeft te doen.
              </p>
              <p>
                Je hebt altijd direct contact met mij — geen tussenpersoon, geen groot bureau.
                Ik woon om de hoek en ben snel bereikbaar.
              </p>
            </div>

            <div className="space-y-3">
              {usps.map((u, i) => (
                <motion.div
                  key={u.title}
                  initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.1 + 0.3 }}
                  className="flex gap-3 p-4 rounded-xl bg-[#0D1526] border border-white/5 hover:border-blue-500/20 transition-all duration-200 group hover:-translate-x-0.5"
                >
                  <div className="w-9 h-9 rounded-lg bg-blue-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-500/18 transition-colors">
                    <u.icon className="w-4 h-4 text-blue-400" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-0.5">{u.title}</h4>
                    <p className="text-xs text-slate-400">{u.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
