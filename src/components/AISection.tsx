import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Bot, Headphones, ScanText, AudioWaveform, Gauge, Plug } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useSite } from '../i18n'
import { useIsWide } from '../lib/hooks'
import type { Content } from '../content/types'

type Capability = Content['ai']['caps'][number]
const ICONS: LucideIcon[] = [Bot, Headphones, ScanText, AudioWaveform, Plug, Gauge]


function Panel({ cap, i, n }: { cap: Capability; i: number; n: number }) {
  const { c } = useSite()
  const Icon = ICONS[i]
  return (
    <article className="glass rounded-3xl border border-line/80 p-7 sm:p-9 flex flex-col w-full lg:w-[520px] lg:h-[min(560px,calc(100vh-170px))] lg:overflow-hidden shrink-0">
      <div className="flex items-center justify-between">
        <span className="grid place-items-center w-12 h-12 rounded-2xl bg-signal/12 text-signal border border-signal/30">
          <Icon size={22} aria-hidden />
        </span>
        <span className="text-[14px] text-muted tnum">{c.ai.of(i + 1, n)}</span>
      </div>
      <h3 className="mt-7 h-sec text-[clamp(1.6rem,2.4vw,2.1rem)]">{cap.title}</h3>
      <p className="mt-4 text-soft">{cap.body}</p>
      <div className="mt-auto pt-8">
        <div className="flex flex-wrap items-center gap-y-2">
          {cap.flow.map((f, k) => (
            <span key={f} className="flex items-center">
              <span className={`font-mono text-[12px] px-2.5 py-1 rounded-md border ${k === cap.flow.length - 1 ? 'border-spark/50 text-spark' : 'border-line text-soft'}`}>{f}</span>
              {k < cap.flow.length - 1 && <span aria-hidden className="w-5 h-px bg-signal/50 mx-1" />}
            </span>
          ))}
        </div>
        <p className="mt-5 text-[14px] text-muted">{c.ai.inProduction} <span className="text-text">{cap.where}</span></p>
      </div>
    </article>
  )
}

export default function AISection() {
  const { c } = useSite()
  const CAPS = c.ai.caps
  const wrap = useRef<HTMLElement | null>(null)
  const track = useRef<HTMLDivElement | null>(null)
  const [dist, setDist] = useState(0)
  const wide = useIsWide()

  useLayoutEffect(() => {
    const measure = () => {
      if (track.current && wide) setDist(track.current.scrollWidth - window.innerWidth + 80)
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [wide])

  const { scrollYProgress } = useScroll({ target: wrap, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, -dist])
  const bar = useTransform(scrollYProgress, [0.05, 0.95], [0, 1])

  const intro = (
    <div className="w-full lg:w-[440px] shrink-0 lg:pr-6">
      <p className="kicker">{c.ai.kicker}</p>
      <h2 className="mt-4 h-sec text-[clamp(2.4rem,5vw,4.4rem)]">{c.ai.title}</h2>
      <p className="mt-6 text-soft max-w-[42ch]">{c.ai.intro}</p>
    </div>
  )

  if (!wide) {
    return (
      <section ref={wrap} id="ia" data-field="helix" className="relative py-24">
        <div className="page flex flex-col gap-6">
          {intro}
          {CAPS.map((cap, i) => <Panel key={cap.title} cap={cap} i={i} n={CAPS.length} />)}
        </div>
      </section>
    )
  }

  return (
    <section ref={wrap} id="ia" data-field="helix" className="relative" style={{ height: `calc(100vh + ${dist}px)` }}>
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center pt-16">
        <motion.div ref={track} style={{ x }} className="flex items-center gap-6 pl-[max(40px,calc((100vw-1280px)/2+40px))]">
          {intro}
          {CAPS.map((cap, i) => <Panel key={cap.title} cap={cap} i={i} n={CAPS.length} />)}
        </motion.div>
        <div className="page mt-8" aria-hidden>
          <div className="h-px bg-line relative overflow-hidden rounded">
            <motion.div style={{ scaleX: bar }} className="absolute inset-0 bg-signal origin-left" />
          </div>
        </div>
      </div>
    </section>
  )
}
