'use client'
import { motion } from 'framer-motion'
import { Monitor, Smartphone, Shield, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const diensten = [
  {
    icon: Monitor,
    title: 'Website bouwen',
    desc: 'Een snelle, mobielvriendelijke website die jouw bedrijf professioneel presenteert en gevonden wordt via Google.',
    features: ['Uniek design, jouw huisstijl', 'Mobielvriendelijk & snel', 'SEO-basisoptimalisatie', 'Eigen domein & hosting'],
    iconColor: 'text-blue-400', iconBg: 'bg-blue-500/10',
    gradient: 'from-blue-500/8 to-transparent', hoverBorder: 'hover:border-blue-500/30', hoverGlow: 'hover:shadow-blue-500/8',
  },
  {
    icon: Smartphone,
    title: 'Web app bouwen',
    desc: 'Maatwerk applicaties die jouw bedrijfsproces slimmer maken. Van afsprakensystemen tot klantportalen.',
    features: ['Klantportalen & dashboards', 'Online reserveringen', 'Formulieren & bestellingen', 'API-koppelingen'],
    iconColor: 'text-indigo-400', iconBg: 'bg-indigo-500/10',
    gradient: 'from-indigo-500/8 to-transparent', hoverBorder: 'hover:border-indigo-500/30', hoverGlow: 'hover:shadow-indigo-500/8',
  },
  {
    icon: Shield,
    title: 'Beheer & onderhoud',
    desc: 'Jij focust op je vak, ik zorg dat je site altijd snel, veilig en up-to-date blijft.',
    features: ['Maandelijkse updates & back-ups', 'Snelheidsoptimalisatie', 'Kleine aanpassingen', 'Altijd bereikbaar'],
    iconColor: 'text-sky-400', iconBg: 'bg-sky-500/10',
    gradient: 'from-sky-500/8 to-transparent', hoverBorder: 'hover:border-sky-500/30', hoverGlow: 'hover:shadow-sky-500/8',
  },
]

export default function Diensten() {
  return (
    <section id="diensten" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[400px] bg-blue-600/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-400 mb-4">
            <span className="w-6 h-px bg-blue-400" /> Wat ik doe
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
            Van idee naar{' '}
            <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              online werkelijkheid
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {diensten.map((d, i) => (
            <motion.div
              key={d.title}
              initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.55, delay: i * 0.1 }}
              whileHover={{ y: -6, transition: { type: 'spring', stiffness: 300, damping: 22 } }}
              className={`relative group p-6 rounded-2xl bg-[#0D1526] border border-white/5 ${d.hoverBorder} transition-all duration-300 hover:shadow-2xl ${d.hoverGlow} cursor-default overflow-hidden`}
            >
              {/* Hover gradient overlay */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${d.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              {/* Top line on hover */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative z-10">
                <div className={`inline-flex p-3 rounded-xl ${d.iconBg} mb-5`}>
                  <d.icon className={`w-6 h-6 ${d.iconColor}`} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-display)' }}>
                  {d.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-5">{d.desc}</p>
                <ul className="space-y-2 mb-6">
                  {d.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-slate-400">
                      <span className={`w-1.5 h-1.5 rounded-full bg-current ${d.iconColor} flex-shrink-0`} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="#contact"
                  className={`inline-flex items-center gap-1.5 text-sm font-semibold ${d.iconColor} group-hover:gap-2.5 transition-all duration-200`}
                >
                  Meer info <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
