'use client'
import { motion } from 'framer-motion'
import { SplineScene } from '@/components/ui/splite'
import { Spotlight } from '@/components/ui/spotlight'
import Link from 'next/link'

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number]

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: EASE },
})

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-[700px] h-[700px] bg-blue-600/8 rounded-full blur-[130px]" />
        <div className="absolute -top-20 right-0 w-[600px] h-[600px] bg-indigo-600/6 rounded-full blur-[110px]" />
        <div className="absolute bottom-0 left-1/2 w-[500px] h-[400px] bg-blue-400/5 rounded-full blur-[100px]" />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
      </div>

      <Spotlight className="-top-40 left-0 md:left-40 md:-top-20" fill="rgba(96,165,250,0.55)" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center pt-24 pb-16 min-h-screen">
        {/* LEFT — copy */}
        <div>
          <motion.div
            {...fadeUp(0.1)}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            Beschikbaar voor nieuwe projecten
          </motion.div>

          <motion.h1
            {...fadeUp(0.2)}
            className="text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-tight mb-6"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Websites die{' '}
            <span className="relative">
              <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
                mensen
              </span>
              <motion.span
                className="absolute -bottom-1 left-0 right-0 h-px bg-gradient-to-r from-blue-400 to-indigo-400"
                initial={{ scaleX: 0, originX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 1.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              />
            </span>{' '}
            bijblijven.
          </motion.h1>

          <motion.p {...fadeUp(0.3)} className="text-lg text-slate-400 leading-relaxed max-w-md mb-8">
            Ik bouw razendsnel websites en webapps voor ondernemers in Breukelen en omgeving.
            Modern, interactief en betaalbaar — zonder technisch gedoe voor jou.
          </motion.p>

          <motion.div {...fadeUp(0.4)} className="flex flex-wrap gap-3">
            <Link
              href="#contact"
              className="group flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm transition-all duration-300 shadow-lg shadow-blue-600/25 hover:shadow-blue-500/40 hover:-translate-y-0.5 active:translate-y-0"
            >
              Gratis gesprek inplannen
              <svg
                width="16" height="16" viewBox="0 0 16 16" fill="none"
                className="group-hover:translate-x-0.5 transition-transform"
                aria-hidden="true"
              >
                <path d="M3 8h10M8 3l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Link
              href="#prijzen"
              className="px-6 py-3 rounded-xl border border-white/10 hover:border-blue-500/30 text-slate-300 hover:text-white font-semibold text-sm transition-all duration-200 hover:bg-blue-500/5 hover:-translate-y-0.5 active:translate-y-0"
            >
              Bekijk tarieven
            </Link>
          </motion.div>

          {/* Quick stats */}
          <motion.div {...fadeUp(0.55)} className="flex gap-8 mt-10 pt-8 border-t border-white/5">
            {[
              ['12+', 'Tevreden klanten'],
              ['2 wkn', 'Gem. oplevering'],
              ['100%', 'Vaste prijs'],
            ].map(([num, label]) => (
              <div key={label}>
                <div
                  className="text-2xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {num}
                </div>
                <div className="text-xs text-slate-500 mt-0.5">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* RIGHT — Spline 3D */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-[520px] lg:h-[640px] hidden lg:block"
        >
          {/* Frame */}
          <div className="absolute inset-0 rounded-3xl border border-blue-500/10 bg-gradient-to-br from-blue-500/5 to-indigo-500/5" />

          <SplineScene
            scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
            className="w-full h-full rounded-3xl"
          />

          {/* Glow beneath */}
          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-2/3 h-16 bg-blue-500/20 blur-3xl rounded-full pointer-events-none" />

          {/* Floating badge */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            className="absolute bottom-8 left-4 px-3 py-2 rounded-xl bg-[#0D1526]/90 border border-blue-500/20 backdrop-blur-sm flex items-center gap-2 shadow-xl"
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs text-slate-300 font-medium">Interactief 3D model</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600"
      >
        <span className="text-[10px] tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-slate-600 to-transparent"
        />
      </motion.div>
    </section>
  )
}
