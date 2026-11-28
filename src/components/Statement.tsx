import { useEffect, useRef, type CSSProperties } from 'react'
import { useSite } from '../i18n'

// As palavras acendem uma a uma e terminam todas brancas antes de a seção sair da tela.
const END = 0.8
// Opacidade mínima: o texto é grande (≥ 30px); no fundo claro, 0,55 ainda passa de 3:1 de contraste.
const MIN = 0.55

export default function Statement() {
  const { c } = useSite()
  const ref = useRef<HTMLElement | null>(null)

  // Um único listener grava o progresso em --p; cada palavra calcula a própria opacidade em CSS.
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const total = r.height - window.innerHeight
      el.style.setProperty('--p', String(total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1))
    }
    const req = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', req, { passive: true })
    window.addEventListener('resize', req)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', req); window.removeEventListener('resize', req) }
  }, [])

  const words = c.statement.text.split(' ')
  const step = END / words.length

  return (
    <section ref={ref} data-field="cloud" className="statement relative h-[170vh]" aria-label={c.statement.label} style={{ '--min': MIN } as CSSProperties}>
      <div className="sticky top-0 h-[100svh] flex items-center">
        <div className="page">
          <p className="h-sec text-[clamp(1.9rem,4.6vw,4.1rem)] max-w-[24ch] text-text">
            {words.map((w, i) => (
              <span key={i} style={{ '--a': i * step, '--k': 1 / (step * 3) } as CSSProperties}>
                {w}
                {i < words.length - 1 ? ' ' : ''}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  )
}
