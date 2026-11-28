import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion'
import { ChevronDown, Menu, Sparkles, X } from 'lucide-react'
import { scrollToId } from '../lib/smooth'
import Mark from './Mark'
import LangSwitch from './LangSwitch'
import { useSite } from '../i18n'
import { casePath } from '../routes'
import type { Project } from '../data/types'

type Column = { title: string; items: Project[] }

function ProjectList({ columns, compact, onPick }: { columns: Column[]; compact?: boolean; onPick: () => void }) {
  const { c, route } = useSite()
  return (
    <div className={compact ? 'flex flex-col gap-6' : 'grid grid-cols-3 gap-8'}>
      {columns.map((col) => (
        <div key={col.title}>
          <p className="text-[13px] text-muted mb-2">{col.title}</p>
          <ul className="flex flex-col">
            {col.items.map((p) => (
              <li key={p.slug}>
                <a
                  href={casePath(route.locale, p.slug)}
                  onClick={onPick}
                  className="group block rounded-xl px-3 py-2 -mx-3 hover:bg-deep2 focus-visible:bg-deep2 transition-colors"
                >
                  <span className="flex items-center gap-2 font-display text-[16px] font-medium text-text group-hover:text-spark transition-colors">
                    {p.name}
                    {p.ai && <Sparkles size={13} className="text-spark/80" aria-label={c.nav.usesAI} />}
                  </span>
                  {!compact && <span className="block text-[13.5px] text-muted leading-snug line-clamp-1">{p.tagline}</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

export default function Nav() {
  const { c, projects } = useSite()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)
  const [mega, setMega] = useState(false)
  const [mobileProjects, setMobileProjects] = useState(false)
  const [solid, setSolid] = useState(false)
  const closeTimer = useRef<number | null>(null)
  const headerRef = useRef<HTMLElement | null>(null)

  const own = projects.filter((p) => p.org === 'own')
  const columns: Column[] = [
    { title: c.nav.columns[0], items: projects.filter((p) => p.org === 'ib') },
    { title: c.nav.columns[1], items: own.filter((p) => p.kind === 'ia') },
    { title: c.nav.columns[2], items: own.filter((p) => p.kind !== 'ia') },
  ]

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    c.nav.links.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    const onScroll = () => setSolid(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { obs.disconnect(); window.removeEventListener('scroll', onScroll) }
  }, [c])

  useEffect(() => {
    if (!mega) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMega(false)
    const onDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setMega(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onDown)
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('pointerdown', onDown) }
  }, [mega])

  const close = () => { setOpen(false); setMega(false) }
  // Âncoras funcionam sem JS; com JS, a rolagem fica suave.
  const go = (id: string) => (e: MouseEvent) => { e.preventDefault(); close(); scrollToId(id) }

  const enter = () => { if (closeTimer.current) window.clearTimeout(closeTimer.current); setMega(true) }
  const leave = () => { closeTimer.current = window.setTimeout(() => setMega(false), 180) }

  return (
    <header ref={headerRef} className="fixed top-0 inset-x-0 z-50">
      <div className={`transition-colors duration-300 ${solid || mega ? 'glass border-b border-line/70' : ''}`}>
        <div className="page flex items-center justify-between h-16">
          <a href="#inicio" onClick={go('inicio')} className="flex items-center gap-3 group" aria-label={c.nav.home}>
            <Mark />
            <span className="font-display font-semibold text-[17px] tracking-tight">Douglas Floriano</span>
          </a>

          <nav className="hidden lg:flex items-center gap-1" aria-label={c.nav.sections}>
            {c.nav.links.map(({ id, label }) =>
              id === 'projetos' ? (
                <div key={id} onMouseEnter={enter} onMouseLeave={leave}>
                  <button
                    type="button"
                    onClick={() => setMega((v) => !v)}
                    aria-expanded={mega}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[15px] transition-colors ${active === id || mega ? 'text-text bg-deep2' : 'text-muted hover:text-text'}`}
                  >
                    {label}
                    <ChevronDown size={15} aria-hidden className={`transition-transform ${mega ? 'rotate-180' : ''}`} />
                  </button>
                </div>
              ) : (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={go(id)}
                  className={`px-3.5 py-2 rounded-full text-[15px] transition-colors ${active === id ? 'text-text bg-deep2' : 'text-muted hover:text-text'}`}
                >
                  {label}
                </a>
              ),
            )}
          </nav>

          <div className="flex items-center gap-2">
            <LangSwitch />
            <a href="#contato" onClick={go('contato')} className="hidden sm:inline-flex btn btn-main !py-2.5 !px-5">
              {c.nav.cta}
            </a>
            <button type="button" onClick={() => setOpen((v) => !v)} className="lg:hidden w-11 h-11 grid place-items-center rounded-full border border-line" aria-label={open ? c.nav.closeMenu : c.nav.openMenu} aria-expanded={open}>
              {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mega && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              onMouseEnter={enter}
              onMouseLeave={leave}
              className="hidden lg:block border-t border-line/70 max-h-[calc(100vh-64px)] overflow-y-auto"
              data-lenis-prevent
            >
              <div className="page py-6">
                <ProjectList columns={columns} onPick={close} />
                <div className="mt-6 pt-5 border-t border-line/70 flex items-center justify-between text-[14.5px]">
                  <span className="text-muted">{c.nav.projectsCount(projects.length)}</span>
                  <a href="#projetos" onClick={go('projetos')} className="text-signal hover:text-spark transition-colors">{c.nav.seeSection}</a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div aria-hidden className="h-px bg-gradient-to-r from-signal via-signal to-spark origin-left" style={{ scaleX: progress }} />
      </div>

      {open && (
        <div className="lg:hidden glass border-b border-line max-h-[calc(100svh-64px)] overflow-y-auto" data-lenis-prevent>
          <nav className="page py-4 flex flex-col" aria-label={c.nav.sections}>
            {c.nav.links.map(({ id, label }) =>
              id === 'projetos' ? (
                <div key={id} className="border-b border-line/60">
                  <button
                    type="button"
                    onClick={() => setMobileProjects((v) => !v)}
                    aria-expanded={mobileProjects}
                    className="w-full flex items-center justify-between py-3 text-lg font-display"
                  >
                    {label}
                    <ChevronDown size={18} aria-hidden className={`transition-transform ${mobileProjects ? 'rotate-180' : ''}`} />
                  </button>
                  {mobileProjects && (
                    <div className="pb-4 pl-3">
                      <ProjectList columns={columns} compact onPick={close} />
                      <a href="#projetos" onClick={go('projetos')} className="mt-4 inline-block text-signal text-[15px]">{c.nav.seeSection}</a>
                    </div>
                  )}
                </div>
              ) : (
                <a key={id} href={`#${id}`} onClick={go(id)} className="py-3 text-lg font-display border-b border-line/60 last:border-0">
                  {label}
                </a>
              ),
            )}
          </nav>
        </div>
      )}
    </header>
  )
}
