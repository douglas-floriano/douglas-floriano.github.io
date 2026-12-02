import { useEffect } from 'react'
import { useSite } from '../i18n'
import Nav from '../components/Nav'
import Hero from '../components/Hero'
import About from '../components/About'
import Now from '../components/Now'
import Principles from '../components/Principles'
import Projects from '../components/Projects'
import Stack from '../components/Stack'
import Journey from '../components/Journey'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import { scrollToId } from '../lib/smooth'
import { casePath } from '../routes'
import { SLUGS } from '../data/projects'

// Página pessoal, em primeira pessoa: quem eu sou, o que faço agora, como trabalho, o que construí.
// Produtos e serviços da empresa ficam no site da DFC Tech Solutions.
export default function Home() {
  const { c } = useSite()
  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.slice(1))
    // Links antigos (#projeto/slug) abriam um modal; hoje cada caso tem página própria.
    const legacy = hash.match(/^projeto\/(.+)$/)
    if (legacy && SLUGS.includes(legacy[1])) {
      window.location.replace(casePath('pt', legacy[1]))
      return
    }
    if (hash && document.getElementById(hash)) {
      const id = window.setTimeout(() => scrollToId(hash), 120)
      return () => window.clearTimeout(id)
    }
  }, [])

  return (
    <>
      <a href="#sobre" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] btn btn-main">{c.nav.skip}</a>
      <Nav />
      <main className="relative">
        <Hero />
        <About />
        <Now />
        <Principles />
        <Projects />
        <Stack />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
