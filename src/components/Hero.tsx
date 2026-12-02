import type { CSSProperties, MouseEvent } from 'react'
import { Download, Mail } from 'lucide-react'
import { scrollToId } from '../lib/smooth'
import { useSite } from '../i18n'
import { CV_PDF, EMAIL, GITHUB, LINKEDIN } from '../site'
import { GithubIcon, LinkedinIcon } from './icons'

const step = (i: number) => ({ '--i': i }) as CSSProperties

// Retrato redondo em amarelo-ipê. Enquanto não houver foto, mostra as iniciais.
function Portrait({ className = '' }: { className?: string }) {
  const { c } = useSite()
  return (
    <div className={`relative rounded-full bg-ipe text-ink grid place-items-center select-none ${className}`}>
      {/* PREENCHER: foto do Douglas (ex.: public/douglas.webp, quadrada, ~600x600) no lugar das iniciais:
          <img src="/douglas.webp" alt={c.hero.photoAlt} className="absolute inset-0 w-full h-full rounded-full object-cover" /> */}
      <span role="img" aria-label={c.hero.photoAlt} className="font-display font-bold tracking-[-0.06em] leading-none text-[0.42em]">DF</span>
    </div>
  )
}

export default function Hero() {
  const { c } = useSite()
  const h = c.hero
  const toNow = (e: MouseEvent) => { e.preventDefault(); scrollToId('agora') }

  return (
    <section id="inicio" className="on-ink relative bg-ink text-paper overflow-hidden">
      {/* Círculo grande atrás do retrato no desktop: o "sol" do topo. Só decoração. */}
      <div aria-hidden className="hidden lg:block absolute -right-[12vw] top-1/2 -translate-y-1/2 w-[58vw] max-w-[860px] aspect-square rounded-full border border-paper/[0.07]" />

      <div className="page relative pt-28 pb-16 sm:pt-32 sm:pb-20 lg:min-h-[min(100svh,880px)] lg:flex lg:items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center w-full">
          <div className="lg:col-span-8 min-w-0">
            <Portrait className="lg:hidden w-[84px] h-[84px] text-[84px] mb-8" />

            {/* O nome aparece já no HTML, sem animação: é o maior texto da tela e conta para o LCP. */}
            <h1 className="h-mega">
              <span className="block font-display font-medium tracking-[-0.02em] text-[clamp(1.6rem,3.4vw,2.6rem)] text-paper/75 leading-tight">{h.hello}</span>
              <span className="block text-[clamp(4.2rem,18vw,11.5rem)] mt-1">{h.name}</span>
            </h1>

            <p className="rise mt-7 text-[clamp(1.08rem,1.6vw,1.25rem)] leading-[1.7] text-paper/85 max-w-[58ch]" style={step(1)}>{h.intro}</p>

            <p className="rise mt-7 flex gap-3 items-start max-w-[58ch] font-display text-[16.5px] leading-snug" style={step(2)}>
              <span aria-hidden className="mt-[7px] w-2.5 h-2.5 rounded-full bg-ipe shrink-0 pulse-soft" />
              <span>
                {h.now}{' '}
                <a href="#agora" onClick={toNow} className="text-ipe underline decoration-ipe/40 underline-offset-4 hover:decoration-ipe whitespace-nowrap">{h.nowLink}</a>
              </span>
            </p>

            <div className="rise mt-9 flex flex-wrap gap-3" style={step(3)}>
              <a href={LINKEDIN} target="_blank" rel="noreferrer" className="btn btn-ipe"><LinkedinIcon size={16} /> {h.buttons.linkedin}</a>
              <a href={`mailto:${EMAIL}`} className="btn btn-ghost"><Mail size={16} aria-hidden /> {h.buttons.email}</a>
              <a href={GITHUB} target="_blank" rel="noreferrer" className="btn btn-ghost"><GithubIcon size={16} /> {h.buttons.github}</a>
              <a href={CV_PDF} download className="btn btn-ghost"><Download size={16} aria-hidden /> {h.buttons.cv}</a>
            </div>
          </div>

          <div className="hidden lg:flex lg:col-span-4 justify-end">
            <Portrait className="w-full max-w-[340px] aspect-square text-[340px]" />
          </div>
        </div>
      </div>
    </section>
  )
}
