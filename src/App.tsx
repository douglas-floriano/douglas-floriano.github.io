import { useEffect } from 'react'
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

  if (route.page === 'case') return <CasePage slug={route.slug} />
  if (route.page === 'notfound') return <NotFound />
  return <Home />
}
