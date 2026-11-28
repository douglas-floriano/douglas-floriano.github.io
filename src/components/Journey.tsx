import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useSite } from '../i18n'


export default function Journey() {
  const { c } = useSite()
  const ENTRIES = c.journey.entries
  const ref = useRef<HTMLOListElement | null>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const h = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section id="trajetoria" data-field="cloud" className="relative py-20 sm:py-24">
      <div className="page">
        <div className="max-w-3xl">
          <p className="kicker">{c.journey.kicker}</p>
          <h2 className="mt-4 h-sec text-[clamp(2.4rem,5vw,4.2rem)]">{c.journey.title}</h2>
        </div>

        <ol ref={ref} className="relative mt-12 ml-2 sm:ml-0">
          <div className="absolute left-[7px] sm:left-[199px] top-2 bottom-2 w-px bg-line" aria-hidden>
            <motion.div style={{ height: h }} className="w-px bg-gradient-to-b from-spark to-signal" />
          </div>
          {ENTRIES.map((e, i) => (
            <motion.li
              key={e.when + e.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15% 0px' }}
              transition={{ duration: 0.6 }}
              className="relative grid sm:grid-cols-[200px_1fr] gap-2 sm:gap-12 pl-8 sm:pl-0 pb-10 last:pb-0"
            >
              <span aria-hidden className={`absolute left-0 sm:left-[192px] top-1.5 w-[15px] h-[15px] rounded-full border-2 ${i === 0 ? 'border-spark bg-spark/30' : 'border-signal bg-night'}`} />
              <p className="text-[15px] text-muted tnum sm:pt-0.5 sm:pr-8 sm:text-right">{e.when}</p>
              <div className="sm:pl-2">
                <h3 className="font-display text-[clamp(1.4rem,2.2vw,1.85rem)] font-semibold leading-tight">{e.title}</h3>
                <p className="mt-1 text-signal text-[15px]">{e.org}</p>
                <p className="mt-3 text-soft max-w-[62ch]">{e.body}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
