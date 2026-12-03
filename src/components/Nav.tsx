import { useEffect, useState, type MouseEvent } from 'react'
import { Menu, X } from 'lucide-react'
import { scrollToId } from '../lib/smooth'
import Mark from './Mark'
import LangSwitch from './LangSwitch'
import { useSite } from '../i18n'

// Sobre o topo anil a barra é anil quase opaco com desfoque (o texto do topo não aparece por trás dela ao rolar);
// depois do topo ela vira vidro claro.
export default function Nav() {
  const { c } = useSite()
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    c.nav.links.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    const hero = document.getElementById('inicio')
    const onScroll = () => setSolid(window.scrollY > (hero ? hero.offsetHeight - 64 : 40))
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      obs.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [c])

  // Âncoras funcionam sem JS; com JS, a rolagem fica suave.
  const go = (id: string) => (e: MouseEvent) => { e.preventDefault(); setOpen(false); scrollToId(id) }
  const light = solid || open
  const links = c.nav.links.filter((l) => l.id !== 'contato')

  return (
    <header className={`fixed top-0 inset-x-0 z-50 ${light ? '' : 'on-ink'}`}>
      <div className={`transition-colors duration-300 ${light ? 'glass border-b border-line/70 text-text' : 'bg-ink/90 backdrop-blur-md border-b border-paper/10 text-paper'}`}>
        <div className="page flex items-center justify-between h-16">
          <a href="#inicio" onClick={go('inicio')} className="flex items-center gap-3 group min-h-11" aria-label={c.nav.home}>
            <Mark size={32} />
            <span className="font-display font-semibold text-[17px] tracking-tight">Douglas Floriano</span>
          </a>

          <nav className="hidden lg:flex items-center gap-1 font-display" aria-label={c.nav.sections}>
            {links.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={go(id)}
                aria-current={active === id ? 'true' : undefined}
                className={`px-3.5 py-2 rounded-full text-[15px] transition-colors ${
                  active === id
                    ? light ? 'bg-deep2 text-text' : 'bg-paper/10 text-paper'
                    : light ? 'text-muted hover:text-text' : 'text-paper/75 hover:text-paper'
                }`}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <LangSwitch tone={light ? 'light' : 'ink'} />
            <a href="#contato" onClick={go('contato')} className={`hidden sm:inline-flex btn !py-2.5 !px-5 ${light ? 'btn-main' : 'btn-ipe'}`}>
              {c.nav.cta}
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className={`lg:hidden w-11 h-11 grid place-items-center rounded-full border ${light ? 'border-line' : 'border-paper/30'}`}
              aria-label={open ? c.nav.closeMenu : c.nav.openMenu}
              aria-expanded={open}
              aria-controls="menu-celular"
            >
              {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div id="menu-celular" className="lg:hidden glass border-b border-line max-h-[calc(100svh-64px)] overflow-y-auto text-text" data-lenis-prevent>
          <nav className="page py-3 flex flex-col" aria-label={c.nav.sections}>
            {c.nav.links.map(({ id, label }) => (
              <a key={id} href={`#${id}`} onClick={go(id)} className="py-3 text-lg font-display border-b border-line/60 last:border-0">
                {label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
