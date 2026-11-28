import { startTransition, useEffect, useLayoutEffect, useState } from 'react'

// No servidor não há layout; no cliente roda antes da pintura.
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

// false no HTML gerado e na hidratação; true logo depois. Evita divergência entre servidor e cliente.
export function useMounted() {
  const [mounted, setMounted] = useState(false)
  useIsoLayoutEffect(() => startTransition(() => setMounted(true)), [])
  return mounted
}

// Layout largo só depois de hidratar: o HTML estático sempre traz a versão empilhada, que funciona sem JS.
export function useIsWide(min = 1024) {
  const [wide, setWide] = useState(false)
  useIsoLayoutEffect(() => {
    // Transição: o React monta a versão larga em pedaços, sem travar a página logo depois de hidratar.
    const update = () => startTransition(() => setWide(window.innerWidth >= min))
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [min])
  return wide
}
