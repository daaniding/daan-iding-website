import type { Metadata } from "next"
import { Space_Grotesk, DM_Sans } from "next/font/google"
import "./globals.css"
import Cursor from "@/components/cursor"
import ScrollProgress from "@/components/scroll-progress"
import NeuralBackground from "@/components/ui/flow-field-background"

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
})

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Daan Iding – Websites voor Lokale Ondernemers | Breukelen",
  description: "Professionele websites en webapps voor kleine ondernemers en ZZP'ers in Breukelen en omgeving. Snel, persoonlijk en betaalbaar.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className={`${spaceGrotesk.variable} ${dmSans.variable}`}>
      <body className="bg-[#050B18] text-slate-100 antialiased overflow-x-hidden" style={{ fontFamily: "var(--font-body)" }}>
        <Cursor />
        <ScrollProgress />
        <div className="fixed inset-0 pointer-events-none z-0">
          <NeuralBackground
            color="#3b82f6"
            trailOpacity={0.08}
            particleCount={500}
            speed={0.7}
          />
        </div>
        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  )
}
