import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, Download, Mail, MessageCircle } from 'lucide-react'
import { scrollToId } from '../lib/smooth'
import { useSite } from '../i18n'
import { CV_PDF, EMAIL, LINKEDIN, WHATSAPP } from '../site'
import { LinkedinIcon } from './icons'

function AgentConsole() {
  const { c } = useSite()
  const story = c.hero.story
  // O HTML gerado traz a história inteira (legível sem JS); depois de hidratar, ela passa a aparecer passo a passo.
  const [count, setCount] = useState(story.length)
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Troca intencional depois da hidratação: o HTML estático mostra tudo, o navegador anima.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAnimate(true)
    setCount(1)
  }, [])

  useEffect(() => {
    if (!animate) return
    const delay = count >= story.length ? 5200 : 1700
    const id = window.setTimeout(() => setCount((n) => (n >= story.length ? 1 : n + 1)), delay)
    return () => window.clearTimeout(id)
  }, [count, animate, story.length])

  const tone = (t?: string) => (t === 'spark' ? 'text-spark' : t === 'mint' ? 'text-mint' : t === 'signal' ? 'text-signal' : 'text-soft')

  return (
    <div className="glass rounded-2xl border border-line/80 overflow-hidden shadow-[0_30px_80px_-30px_rgba(0,0,0,.8)]">
      <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-line/70">
        <span className="text-[14px] text-text font-medium">{c.hero.consoleTitle}</span>
        <span className="text-[13px] text-muted tnum shrink-0">{c.hero.consoleStep(count, story.length)}</span>
      </div>
      <ol className="px-5 py-4 flex flex-col gap-2.5 min-h-[318px]">
        {story.slice(0, count).map((l, i) => (
          <motion.li
            key={`${l.tag}-${i}`}
            initial={animate ? { opacity: 0, y: 6 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-[78px_1fr] gap-3 items-baseline"
          >
            <span className="font-mono text-[12px] text-muted">{l.tag}</span>
            <span className={`text-[14.5px] leading-snug ${tone(l.tone)}`}>{l.text}</span>
          </motion.li>
        ))}
      </ol>
      <p className="px-5 py-3 border-t border-line/70 text-[12.5px] text-muted">{c.hero.consoleNote}</p>
    </div>
  )
}

export default function Hero() {
  const { c } = useSite()
  const h = c.hero
  const ref = useRef<HTMLElement | null>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, -120])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section ref={ref} id="inicio" data-field="sphere" className="relative min-h-[100svh] flex flex-col justify-center pt-28 pb-16">
      <motion.div style={{ y, opacity: fade }} className="page relative">
        <p className="inline-flex items-center gap-2.5 rounded-full border border-mint/40 bg-deep/70 px-4 py-1.5 text-[14px] text-text">
          <span className="w-2 h-2 rounded-full bg-mint pulse-soft" aria-hidden />
          {h.availability}
        </p>

        {/* O nome aparece já no HTML: é o maior texto da tela e conta para o LCP, então não começa escondido. */}
        <h1 className="mt-6 lg:mt-8 h-mega text-[clamp(3.6rem,min(13vw,15.5vh),11rem)]">
          <span className="block">Douglas</span>
          <span className="block text-soft">Floriano</span>
        </h1>

        <div className="mt-8 lg:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-6 min-w-0">
            <p className="font-display text-[clamp(1.35rem,2.4vw,1.9rem)] leading-snug font-medium text-text max-w-[32ch]">{h.role}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {h.facts.map((f) => <li key={f} className="chip">{f}</li>)}
            </ul>
            <p className="mt-5 text-soft max-w-[56ch]">{h.text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={CV_PDF} download className="btn btn-main"><Download size={16} aria-hidden /> {h.buttons.cv}</a>
              <a href={LINKEDIN} target="_blank" rel="noreferrer" className="btn btn-line"><LinkedinIcon size={16} /> {h.buttons.linkedin}</a>
              <a href={`mailto:${EMAIL}`} className="btn btn-line"><Mail size={16} aria-hidden /> {h.buttons.email}</a>
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn btn-line"><MessageCircle size={16} aria-hidden /> {h.buttons.whatsapp}</a>
            </div>
            <a
              href="#destaques"
              onClick={(e) => { e.preventDefault(); scrollToId('destaques') }}
              className="mt-6 inline-flex items-center gap-2 text-[15px] text-signal hover:text-spark transition-colors"
            >
              {h.seeProjects} <ArrowDown size={15} aria-hidden />
            </a>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 min-w-0">
            <AgentConsole />
          </div>
        </div>
      </motion.div>

      <motion.div
        style={{ opacity: fade }}
        aria-hidden
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-[13px] text-muted"
      >
        {h.scrollHint}
        <span className="w-px h-10 bg-gradient-to-b from-signal to-transparent" />
      </motion.div>
    </section>
  )
}
