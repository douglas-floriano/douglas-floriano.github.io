import { useEffect } from 'react'
import NeuralField from '../components/NeuralField'
import Nav from '../components/Nav'
import Hero from '../components/Hero'
import Statement from '../components/Statement'
import Showcase from '../components/Showcase'
import AISection from '../components/AISection'
import Pipeline from '../components/Pipeline'
import Projects from '../components/Projects'
import Process from '../components/Process'
import Stack from '../components/Stack'
import Journey from '../components/Journey'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import { scrollToId } from '../lib/smooth'
import { casePath } from '../routes'
import { SLUGS } from '../data/projects'

export default function Home() {
  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.slice(1))
    // Links antigos (#projeto/slug) abriam um modal; hoje cada caso tem página própria.
    const legacy = hash.match(/^projeto\/(.+)$/)
    if (legacy && SLUGS.includes(legacy[1])) {
      window.location.replace(casePath('pt', legacy[1]))
      return
    }
    // Depois de hidratar, algumas seções trocam de altura (versões largas no desktop).
    // Reposiciona na âncora pedida para não cair no lugar errado.
    if (hash && document.getElementById(hash)) {
      const id = window.setTimeout(() => scrollToId(hash), 120)
      return () => window.clearTimeout(id)
    }
  }, [])

  return (
    <>
      <NeuralField />
      <div aria-hidden className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,rgba(46,139,255,0.10),transparent_60%)]" />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <Showcase />
        <Statement />
        <AISection />
        <Pipeline />
        <Projects />
        <Process />
        <Stack />
        <Journey />
        <Contact />
      </main>
      <div className="relative z-10"><Footer /></div>
    </>
  )
}
