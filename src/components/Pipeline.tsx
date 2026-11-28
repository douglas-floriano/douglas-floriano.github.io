import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { MessageCircle, Filter, Database, Cpu, UserCheck, Rocket } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useSite } from '../i18n'
import { useMounted } from '../lib/hooks'

const ICONS: LucideIcon[] = [MessageCircle, Filter, Database, Cpu, UserCheck, Rocket]

// Sem JS (e até hidratar): todas as etapas em lista, com o texto completo no HTML.
function StaticSteps() {
  const { c } = useSite()
  const STEPS = c.pipeline.steps
  return (
    <ol className="mt-10 grid gap-5 lg:grid-cols-2">
      {STEPS.map((s, i) => {
        const Icon = ICONS[i]
        return (
          <li key={s.name} className="glass rounded-3xl border border-line/80 p-7">
            <p className="flex items-center gap-3 text-[14px] text-spark tnum">
              <span className="grid place-items-center w-10 h-10 rounded-full bg-deep2 text-signal border border-signal/60"><Icon size={17} aria-hidden /></span>
              {c.pipeline.step(i + 1, STEPS.length)} · {s.name}
            </p>
            <h3 className="mt-4 h-sec text-[clamp(1.4rem,2.2vw,1.9rem)]">{s.title}</h3>
            <p className="mt-3 text-soft">{s.body}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {s.detail.map((d) => <li key={d} className="chip">{d}</li>)}
            </ul>
          </li>
        )
      })}
    </ol>
  )
}

export default function Pipeline() {
  const { c } = useSite()
  const STEPS = c.pipeline.steps
  const mounted = useMounted()
  const ref = useRef<HTMLElement | null>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [active, setActive] = useState(0)
  const fill = useTransform(scrollYProgress, [0.02, 0.95], [0, 1])

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const i = Math.min(STEPS.length - 1, Math.max(0, Math.floor(v * STEPS.length * 1.02)))
    setActive(i)
  })

  const step = STEPS[active]
  const heading = (
    <div className="max-w-3xl">
      <p className="kicker">{c.pipeline.kicker}</p>
      <h2 className="mt-4 h-sec text-[clamp(2.1rem,4.4vw,3.8rem)]">{c.pipeline.title}</h2>
    </div>
  )

  if (!mounted) {
    return (
      <section ref={ref} data-field="helix" className="relative py-24" aria-label={c.pipeline.label}>
        <div className="page">{heading}<StaticSteps /></div>
      </section>
    )
  }

  return (
    <section ref={ref} data-field="helix" className="relative" style={{ height: `${STEPS.length * 45 + 60}vh` }} aria-label={c.pipeline.label}>
      <div className="sticky top-0 min-h-[100svh] flex items-center pt-20 pb-10">
        <div className="page w-full">
          {heading}

          <div className="mt-8 lg:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
            <ol className="lg:col-span-5 relative flex justify-between lg:block">
              <div className="hidden lg:block absolute left-[23px] top-6 bottom-6 w-px bg-line" aria-hidden>
                <motion.div style={{ scaleY: fill }} className="absolute inset-0 bg-gradient-to-b from-signal to-spark origin-top" />
              </div>
              {STEPS.map((s, i) => {
                const Icon = ICONS[i]
                const on = i <= active
                const cur = i === active
                return (
                  <li key={s.name} className="relative flex items-center gap-5 lg:py-2.5">
                    <span className={`relative z-10 grid place-items-center w-12 h-12 rounded-full border transition-colors duration-300 ${cur ? 'bg-spark text-night border-spark' : on ? 'bg-deep2 text-signal border-signal/60' : 'bg-night text-muted border-line'}`}>
                      <Icon size={19} aria-hidden />
                    </span>
                    <span className={`hidden lg:inline font-display text-[clamp(1.1rem,1.6vw,1.35rem)] transition-colors duration-300 ${cur ? 'text-text' : on ? 'text-soft' : 'text-muted'}`}>
                      {s.name}
                    </span>
                  </li>
                )
              })}
            </ol>

            <div className="lg:col-span-7 relative min-h-[330px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                  className="glass rounded-3xl border border-line/80 p-7 sm:p-10"
                >
                  <p className="text-[14px] text-spark tnum">{c.pipeline.step(active + 1, STEPS.length)}</p>
                  <h3 className="mt-3 h-sec text-[clamp(1.5rem,2.6vw,2.3rem)]">{step.title}</h3>
                  <p className="mt-4 text-soft text-[16px] sm:text-[17px]">{step.body}</p>
                  <ul className="mt-7 grid sm:grid-cols-3 gap-3">
                    {step.detail.map((d) => (
                      <li key={d} className="rounded-xl border border-line bg-night/40 px-4 py-3 text-[14px] text-soft">{d}</li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
