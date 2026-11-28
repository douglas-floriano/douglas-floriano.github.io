import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useSite } from '../i18n'
import type { Content } from '../content/types'

type Step = Content['how']['steps'][number]

function StepItem({ s, i, total, proofLabel }: { s: Step; i: number; total: number; proofLabel: string }) {
  const ref = useRef<HTMLLIElement | null>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'start 35%'] })
  const opacity = useTransform(scrollYProgress, [0, 1], [0.25, 1])
  const x = useTransform(scrollYProgress, [0, 1], [24, 0])
  const width = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  return (
    <motion.li ref={ref} style={{ opacity, x }} className="relative py-7">
      <div className="absolute top-0 inset-x-0 h-px bg-line" aria-hidden>
        <motion.div style={{ width }} className="h-px bg-signal" />
      </div>
      <div className="grid sm:grid-cols-[88px_1fr] gap-3 sm:gap-6">
        <span className="font-display text-[2.6rem] leading-none font-semibold text-signal tnum" aria-hidden>{i + 1}<span className="text-muted text-lg">/{total}</span></span>
        <div>
          <h3 className="font-display text-[clamp(1.4rem,2.2vw,1.9rem)] font-semibold leading-tight">{s.title}</h3>
          <p className="mt-3 text-soft max-w-[60ch]">{s.body}</p>
          <p className="mt-4 text-[15px] text-muted max-w-[60ch] border-l-2 border-spark/50 pl-4">
            <span className="text-spark">{proofLabel}</span> {s.proof}
          </p>
        </div>
      </div>
    </motion.li>
  )
}

export default function Process() {
  const { c } = useSite()
  return (
    <section id="processo" data-field="cloud" className="relative py-20 sm:py-24">
      <div className="page grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="kicker">{c.how.kicker}</p>
            <h2 className="mt-4 h-sec text-[clamp(2.4rem,4.6vw,3.9rem)]">{c.how.title}</h2>
            <p className="mt-6 text-soft max-w-[40ch]">{c.how.intro}</p>
          </div>
        </div>
        <ol className="lg:col-span-8">
          {c.how.steps.map((s, i) => <StepItem key={s.title} s={s} i={i} total={c.how.steps.length} proofLabel={c.how.proofLabel} />)}
        </ol>
      </div>
    </section>
  )
}
