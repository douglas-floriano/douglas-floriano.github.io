import { useEffect } from 'react'
import { LazyMotion } from 'framer-motion'
import { startSmoothScroll } from './lib/smooth'
import { useSite } from './i18n'
import Home from './pages/Home'
import CasePage from './pages/CasePage'
import NotFound from './pages/NotFound'

export default function App() {
  const { route } = useSite()

  useEffect(() => {
    const lenis = startSmoothScroll()
    return () => lenis?.destroy()
  }, [])

  const page = route.page === 'case' ? <CasePage slug={route.slug} /> : route.page === 'notfound' ? <NotFound /> : <Home />
  // Componentes `m.*` com os recursos de animação baixados depois; o conteúdo já vem pronto no HTML.
  return <LazyMotion features={loadFeatures} strict>{page}</LazyMotion>
}

const loadFeatures = () => import('./lib/motion-features').then((r) => r.default)
