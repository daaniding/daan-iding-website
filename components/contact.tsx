'use client'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { MapPin, Mail, Phone, Clock, Send } from 'lucide-react'

const inputClass =
  'w-full px-4 py-3 rounded-xl bg-[#0A1020] border border-white/8 focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/10 text-white placeholder:text-slate-600 text-sm outline-none transition-all duration-200'

export default function Contact() {
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    setTimeout(() => { setSending(false); setSent(true) }, 1500)
  }

  return (
    <section id="contact" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-0 w-[500px] h-[400px] bg-blue-600/5 rounded-full blur-[100px]" />
        <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-indigo-600/5 rounded-full blur-[80px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-400 mb-4">
            <span className="w-6 h-px bg-blue-400" /> Contact
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
            Laten we{' '}
            <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              kennismaken
            </span>
          </h2>
          <p className="mt-3 text-slate-400 text-sm max-w-md">
            Stuur een bericht en ik reageer binnen één werkdag. Liever bellen? Dat kan ook gewoon.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="lg:col-span-3 space-y-4"
          >
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Naam</label>
                <input type="text" required placeholder="Jan de Bakker" className={inputClass} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">E-mail</label>
                <input type="email" required placeholder="jan@bedrijf.nl" className={inputClass} />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Bedrijfsnaam</label>
              <input type="text" placeholder="Optioneel" className={inputClass} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Wat zoek je?</label>
              <select className={inputClass + ' appearance-none'}>
                <option value="">Kies een optie</option>
                <option>Website – Starter (€449)</option>
                <option>Website – Business (€895)</option>
                <option>Maatwerk / Web app</option>
                <option>Beheer & onderhoud</option>
                <option>Nog niet zeker</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Vertel me over je project</label>
              <textarea
                rows={4}
                placeholder="Ik heb een bakkerij en zoek een website met online bestellen..."
                className={inputClass + ' resize-none'}
              />
            </div>
            <button
              type="submit"
              disabled={sending || sent}
              className="flex items-center gap-2.5 px-6 py-3 rounded-xl bg-blue-500 hover:bg-blue-400 disabled:opacity-70 text-white font-semibold text-sm transition-all duration-200 shadow-lg shadow-blue-500/20 hover:shadow-blue-400/30 hover:-translate-y-0.5 active:translate-y-0"
            >
              {sent ? (
                <>✓ Verzonden! Ik reageer snel.</>
              ) : sending ? (
                <>
                  <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  Versturen...
                </>
              ) : (
                <><Send className="w-4 h-4" /> Verstuur bericht</>
              )}
            </button>
          </motion.form>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-2 space-y-3"
          >
            {[
              { icon: MapPin, label: 'Locatie', value: 'Breukelen, Utrecht' },
              { icon: Mail, label: 'E-mail', value: 'hallo@daaniding.nl', href: 'mailto:hallo@daaniding.nl' },
              { icon: Phone, label: 'Telefoon', value: '+31 6 12 34 56 78', href: 'tel:+31612345678' },
              { icon: Clock, label: 'Reactietijd', value: 'Binnen één werkdag' },
            ].map((item) => (
              <div
                key={item.label}
                className="flex gap-3 p-4 rounded-xl bg-[#0D1526] border border-white/5 hover:border-blue-500/15 transition-colors group"
              >
                <div className="w-9 h-9 rounded-lg bg-blue-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-500/15 transition-colors">
                  <item.icon className="w-4 h-4 text-blue-400" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-0.5">{item.label}</div>
                  {item.href ? (
                    <a href={item.href} className="text-sm text-slate-300 hover:text-blue-400 transition-colors">
                      {item.value}
                    </a>
                  ) : (
                    <div className="text-sm text-slate-300">{item.value}</div>
                  )}
                </div>
              </div>
            ))}
            <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/10">
              <p className="text-sm text-slate-400 leading-relaxed">
                <span className="text-white font-semibold">Geen verkoopgesprek.</span> Ik luister naar wat
                je nodig hebt en geef eerlijk advies — ook als dat betekent dat ik niet de beste keuze ben.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
