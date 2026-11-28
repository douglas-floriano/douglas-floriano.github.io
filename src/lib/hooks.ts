import { useEffect, useLayoutEffect, useState } from 'react'

// No servidor não há layout; no cliente roda antes da pintura.
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

// false no HTML gerado e na hidratação; true logo depois. Evita divergência entre servidor e cliente.
export function useMounted() {
  const [mounted, setMounted] = useState(false)
  useIsoLayoutEffect(() => setMounted(true), [])
  return mounted
}

// Layout largo só depois de hidratar: o HTML estático sempre traz a versão empilhada, que funciona sem JS.
export function useIsWide(min = 1024) {
  const [wide, setWide] = useState(false)
  useIsoLayoutEffect(() => {
    const update = () => setWide(window.innerWidth >= min)
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [min])
  return wide
}
