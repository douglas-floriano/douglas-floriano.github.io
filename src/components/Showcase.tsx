import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useSpring, useTransform, type MotionValue } from 'framer-motion'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import type { Project } from '../data/types'
import { scrollToY } from '../lib/smooth'
import { useSectionProgress } from '../lib/useSectionProgress'
import { useIsWide } from '../lib/hooks'
import { useSite } from '../i18n'
import { casePath } from '../routes'
import Rich from './Rich'

/*
  Vitrine 3D dos projetos em destaque. As telas reais giram em profundidade
  conforme a página rola, e o texto ao lado acompanha o projeto da frente.
*/

function Screen({ p, lazy }: { p: Project; lazy?: boolean }) {
  const desk = p.shots.find((s) => !s.mobile)
  const phones = p.shots.filter((s) => s.mobile).slice(0, 2)
  if (desk) {
    return (
      <div className="shot-frame">
        <div className="flex items-center gap-1.5 px-3.5 h-8 border-b border-[#262E3C] bg-[#10141C]">
          <span className="w-2.5 h-2.5 rounded-full bg-[#2A3242]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#2A3242]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#2A3242]" />
          <span className="ml-3 text-[12px] text-muted truncate">{p.url ? p.url.replace(/^https?:\/\//, '') : p.slug}</span>
        </div>
        <img src={desk.src} alt={desk.caption} width={1440} height={900} loading={lazy ? 'lazy' : undefined} decoding="async" className="w-full aspect-[16/10] object-cover object-top" />
      </div>
    )
  }
  return (
    <div className="flex justify-center items-end gap-6 h-full">
      {phones.map((s, i) => (
        <div key={s.src} className={`w-[42%] max-w-[250px] rounded-[2.2rem] border border-[#262E3C] bg-[#0E1118] p-2 shadow-[0_40px_80px_-30px_rgba(5, 7, 11,.9)] ${i === 1 ? 'translate-y-8' : ''}`}>
          <img src={s.src} alt={s.caption} width={390} height={844} loading={lazy ? 'lazy' : undefined} decoding="async" className="rounded-[1.7rem] w-full aspect-[390/844] object-cover object-top" />
        </div>
      ))}
    </div>
  )
}

function Card({ p, k, a, href, label }: { p: Project; k: number; a: MotionValue<number>; href: string; label: string }) {
  const x = useTransform(a, (v) => `${(k - v) * 62}%`)
  const z = useTransform(a, (v) => -Math.abs(k - v) * 420)
  const rotateY = useTransform(a, (v) => (v - k) * 30)
  // a tela que sai some rápido; as próximas ficam visíveis ao fundo
  const opacity = useTransform(a, (v) => Math.max(0, k < v ? 1 - (v - k) * 1.8 : 1 - (k - v) * 0.5))
  const zIndex = useTransform(a, (v) => 100 - Math.round(Math.abs(k - v) * 10))
  return (
    <motion.a
      href={href}
      aria-label={label}
      className="absolute inset-0 m-auto w-full h-fit [transform-style:preserve-3d] cursor-pointer"
      style={{ x, z, rotateY, opacity, zIndex }}
    >
      <Screen p={p} />
    </motion.a>
  )
}

function Info({ p, still }: { p: Project; still?: boolean }) {
  const { c, route } = useSite()
  return (
    <motion.div
      key={p.slug}
      initial={still ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.35 }}
    >
      <p className="text-[14px] text-muted">{c.orgs[p.org]}, {p.period}</p>
      <h3 className="mt-3 h-mega text-[clamp(2.8rem,5vw,4.6rem)]">{p.name}</h3>
      <p className="mt-4 font-display text-[1.3rem] leading-snug text-soft max-w-[34ch]">{p.tagline}</p>
      {p.ai && (
        <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-spark/40 bg-spark/[0.07] px-3.5 py-1.5 text-[13.5px] text-spark">
          <Sparkles size={14} aria-hidden /> {c.nav.usesAI}
        </p>
      )}
      {/* só números reais na vitrine; os marcadores ficam no estudo de caso */}
      <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5 max-w-md">
        {p.results.filter((m) => !m.value.startsWith('[PREENCHER')).slice(0, 4).map((m) => (
          <div key={m.label} className="border-l border-signal/40 pl-4 flex flex-col-reverse">
            <dt className="mt-1.5 text-[13.5px] text-muted leading-snug"><Rich text={m.label} /></dt>
            <dd className="font-display text-[1.7rem] font-semibold leading-none tnum">{m.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={casePath(route.locale, p.slug)} className="btn btn-main">{c.showcase.readCase}</a>
        {p.url && <a href={p.url} target="_blank" rel="noreferrer" className="btn btn-line">{c.showcase.open} {p.name} <ArrowUpRight size={16} aria-hidden /></a>}
      </div>
    </motion.div>
  )
}

export default function Showcase() {
  const { c, route, projects } = useSite()
  const FEATURED = projects.filter((p) => p.featured)
  const F = FEATURED.length
  const ref = useRef<HTMLElement | null>(null)
  const p = useSectionProgress(ref)
  // cada projeto para na frente por boa parte da rolagem; a troca acontece no meio do trecho
  const raw = useTransform(p, (v) => {
    const t = Math.min(F - 1, Math.max(0, ((v - 0.03) / 0.94) * (F - 1)))
    const base = Math.floor(t)
    const f = Math.min(1, Math.max(0, (t - base - 0.32) / 0.36))
    return base + f * f * (3 - 2 * f)
  })
  const a = useSpring(raw, { stiffness: 140, damping: 26, mass: 0.6 })
  const [active, setActive] = useState(0)
  const wide = useIsWide()
  useMotionValueEvent(raw, 'change', (v) => setActive(Math.min(F - 1, Math.max(0, Math.round(v)))))

  // inclinação leve seguindo o mouse
  const tiltX = useSpring(0, { stiffness: 80, damping: 20 })
  const tiltY = useSpring(0, { stiffness: 80, damping: 20 })
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      tiltY.set((e.clientX / window.innerWidth - 0.5) * 10)
      tiltX.set(-(e.clientY / window.innerHeight - 0.5) * 6)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [tiltX, tiltY])

  const goTo = (k: number) => {
    const el = ref.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    const total = el.offsetHeight - window.innerHeight
    scrollToY(top + total * (0.04 + (k / (F - 1)) * 0.92))
  }

  const header = (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div>
        <p className="kicker">{c.showcase.kicker}</p>
        <h2 className="mt-2 h-sec text-[clamp(1.9rem,3.4vw,2.8rem)]">{c.showcase.title}</h2>
      </div>
      <p className="text-soft text-[15px] max-w-[46ch]">{wide ? c.showcase.hintWide : c.showcase.hintNarrow}</p>
    </div>
  )

  if (!wide) {
    return (
      <section id="destaques" data-field="torus" className="relative py-20">
        <div className="page">
          {header}
          <div className="mt-10 flex flex-col gap-14">
            {FEATURED.map((proj) => (
              <article key={proj.slug}>
                <a href={casePath(route.locale, proj.slug)} className="block w-full" aria-label={c.showcase.openAria(proj.name)}><Screen p={proj} lazy /></a>
                <div className="mt-6"><Info p={proj} still /></div>
              </article>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section ref={ref} id="destaques" data-field="torus" className="relative" style={{ height: `${F * 85 + 60}vh` }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden flex flex-col pt-24 pb-8">
        <div className="page w-full">{header}</div>

        <div className="page w-full flex-1 min-h-0 grid grid-cols-12 gap-10 items-center">
          <div className="col-span-5 relative">
            <AnimatePresence mode="wait">
              <Info p={FEATURED[active]} />
            </AnimatePresence>
          </div>

          <div className="col-span-7 h-full relative [perspective:1800px] [clip-path:inset(-30%_-60%_-30%_0)]">
            <motion.div className="absolute inset-0 [transform-style:preserve-3d]" style={{ rotateX: tiltX, rotateY: tiltY }}>
              {FEATURED.map((proj, k) => <Card key={proj.slug} p={proj} k={k} a={a} href={casePath(route.locale, proj.slug)} label={c.showcase.openAria(proj.name)} />)}
            </motion.div>
          </div>
        </div>

        <div className="page w-full">
          <div className="flex items-center gap-2 flex-wrap">
            {FEATURED.map((proj, k) => (
              <button
                key={proj.slug}
                type="button"
                onClick={() => goTo(k)}
                className={`relative px-4 py-2 rounded-full text-[14px] border transition-colors ${k === active ? 'bg-text text-night border-text' : 'border-line text-soft hover:border-signal'}`}
              >
                <span className="tnum opacity-60 mr-2">{String(k + 1).padStart(2, '0')}</span>{proj.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
