import type { CSSProperties, MouseEvent } from 'react'
import { ArrowDown, BriefcaseBusiness, Download, Mail } from 'lucide-react'
import { scrollToId } from '../lib/smooth'
import { useSite } from '../i18n'
import { CV_PDF, EMAIL, GITHUB, LINKEDIN } from '../site'
import { GithubIcon, LinkedinIcon } from './icons'
import Mark from './Mark'

const step = (i: number) => ({ '--i': i }) as CSSProperties

// Retrato redondo com aro amarelo-ipê (foto do LinkedIn, public/douglas.webp 600x600, descida ~11% com o topo
// escurecido pra cabeça não encostar no aro). Aro em px: padding em % seria relativo à largura do pai.
function Portrait({ className = '' }: { className?: string }) {
  const { c } = useSite()
  return (
    <div className={`relative rounded-full bg-ipe select-none ${className}`}>
      <img src="/douglas.webp" alt={c.hero.photoAlt} width={600} height={600} className="w-full h-full rounded-full object-cover" />
    </div>
  )
}

// Topo: nome, uma frase e os dois papéis na ordem de prioridade. O primeiro (IB System, trabalho principal) vem
// destacado em amarelo-ipê; o segundo (DFC, horas vagas) fica mais discreto.
export default function Hero() {
  const { c } = useSite()
  const h = c.hero
  const toNow = (e: MouseEvent) => { e.preventDefault(); scrollToId('agora') }
  const [main, side] = h.roles

  return (
    <section id="inicio" className="on-ink relative bg-ink text-paper overflow-hidden">
      {/* Círculo grande atrás do retrato no desktop: o "sol" do topo. Só decoração. */}
      <div aria-hidden className="hidden lg:block absolute -right-[10vw] top-[44%] -translate-y-1/2 w-[52vw] max-w-[820px] aspect-square rounded-full border border-paper/[0.07]" />

      <div className="page relative pt-[84px] pb-12 sm:pt-32 sm:pb-20 lg:min-h-[min(100svh,900px)] lg:flex lg:items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center w-full">
          <div className="lg:col-span-8 min-w-0">
            {/* Celular: retrato pequeno ao lado da saudação, e tudo mais compacto pra os dois cartões caberem na primeira tela */}
            <div className="flex items-center gap-3.5 sm:gap-4">
              <Portrait className="lg:hidden w-[60px] h-[60px] sm:w-[72px] sm:h-[72px] p-[3px] shrink-0" />
              <p className="font-display font-medium tracking-[-0.02em] text-[clamp(1.25rem,3.2vw,2.4rem)] text-paper/75 leading-tight">{h.hello}</p>
            </div>

            {/* O nome aparece já no HTML, sem animação: é o maior texto da tela e conta para o LCP. */}
            <h1 className="h-mega text-[clamp(3.6rem,16vw,10.5rem)] mt-1.5 lg:mt-3">{h.name}</h1>

            <p className="rise mt-4 sm:mt-6 text-[15.5px] leading-[1.6] sm:text-[clamp(1.05rem,1.5vw,1.2rem)] sm:leading-[1.7] text-paper/80 max-w-[60ch]" style={step(1)}>{h.intro}</p>

            <div className="rise mt-5 sm:mt-8 grid grid-cols-2 gap-2.5 sm:gap-3 sm:grid-cols-[1.15fr_1fr] max-w-[760px]" style={step(2)}>
              <div className="rounded-2xl bg-paper/[0.07] ring-1 ring-ipe/55 p-3.5 sm:p-5">
                <p className="flex items-center gap-1.5 sm:gap-2 font-display text-[10.5px] sm:text-[12.5px] font-semibold uppercase tracking-[0.07em] sm:tracking-[0.12em] whitespace-nowrap text-ipe">
                  <span aria-hidden className="hidden sm:inline-block w-2 h-2 rounded-full bg-ipe pulse-soft" />{main.tag}
                </p>
                <p className="mt-2 sm:mt-3 flex items-center gap-2 sm:gap-2.5 font-display font-semibold text-[1.12rem] sm:text-[1.45rem] leading-tight tracking-tight">
                  <BriefcaseBusiness size={18} aria-hidden className="text-paper/70" /> {main.org}
                </p>
                <p className="mt-1 font-display text-[13.5px] sm:text-[15.5px] leading-snug text-paper/90">{main.role}</p>
                <p className="hidden sm:block mt-2 text-[14.5px] leading-snug text-paper/65">{main.note}</p>
              </div>

              <div className="rounded-2xl ring-1 ring-paper/15 p-3.5 sm:p-5">
                <p className="font-display text-[10.5px] sm:text-[12.5px] font-semibold uppercase tracking-[0.07em] sm:tracking-[0.12em] whitespace-nowrap text-paper/55">{side.tag}</p>
                <p className="mt-2 sm:mt-3 flex items-center gap-2 sm:gap-2.5 font-display font-semibold text-[1.02rem] sm:text-[1.2rem] leading-tight tracking-tight">
                  <Mark size={20} /> {side.org}
                </p>
                <p className="mt-1 font-display text-[13.5px] sm:text-[15px] leading-snug text-paper/80">{side.role}</p>
                <p className="hidden sm:block mt-2 text-[14.5px] leading-snug text-paper/60">{side.note}</p>
              </div>
            </div>

            <a href="#agora" onClick={toNow} className="rise mt-3.5 sm:mt-4 inline-flex items-center gap-1.5 font-display text-[15px] text-ipe underline decoration-ipe/40 underline-offset-4 hover:decoration-ipe" style={step(3)}>
              {h.nowLink} <ArrowDown size={15} aria-hidden />
            </a>

            <div className="rise mt-8 flex flex-wrap gap-3" style={step(4)}>
              <a href={LINKEDIN} target="_blank" rel="noreferrer" className="btn btn-ipe"><LinkedinIcon size={16} /> {h.buttons.linkedin}</a>
              <a href={`mailto:${EMAIL}`} className="btn btn-ghost"><Mail size={16} aria-hidden /> {h.buttons.email}</a>
              <a href={GITHUB} target="_blank" rel="noreferrer" className="btn btn-ghost"><GithubIcon size={16} /> {h.buttons.github}</a>
              <a href={CV_PDF} download className="btn btn-ghost"><Download size={16} aria-hidden /> {h.buttons.cv}</a>
            </div>
          </div>

          <div className="hidden lg:flex lg:col-span-4 justify-end">
            <Portrait className="w-full max-w-[320px] aspect-square p-[10px]" />
          </div>
        </div>
      </div>
    </section>
  )
}
