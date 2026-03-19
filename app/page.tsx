import Nav from '@/components/nav'
import Hero from '@/components/hero'
import Diensten from '@/components/diensten'
import Werkwijze from '@/components/werkwijze'
import Prijzen from '@/components/prijzen'
import Over from '@/components/over'
import Contact from '@/components/contact'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Diensten />
        <Werkwijze />
        <Prijzen />
        <Over />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
