import { startTransition, useEffect, useLayoutEffect, useState } from 'react'

// No servidor não há layout; no cliente roda antes da pintura.
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

// false no HTML gerado e na hidratação; true logo depois. Evita divergência entre servidor e cliente.
export function useMounted() {
  const [mounted, setMounted] = useState(false)
  useIsoLayoutEffect(() => startTransition(() => setMounted(true)), [])
  return mounted
}
