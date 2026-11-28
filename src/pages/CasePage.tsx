import { useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Maximize2, ShieldCheck, Sparkles } from 'lucide-react'
import type { Project, Shot } from '../data/types'
import { useSite } from '../i18n'
import { casePath, homePath } from '../routes'
import Lightbox from '../components/Lightbox'
import LangSwitch from '../components/LangSwitch'
import Rich from '../components/Rich'
import Footer from '../components/Footer'

const size = (s: Shot) => (s.mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 })

// Capa do caso: a tela principal em perspectiva, ou dois celulares quando o projeto é mobile.
function Cover({ p, onZoom }: { p: Project; onZoom: (i: number) => void }) {
  const { c } = useSite()
  const desk = p.shots.find((s) => !s.mobile)
  const phones = p.shots.filter((s) => s.mobile).slice(0, 2)
  if (desk) {
    return (
      <button type="button" onClick={() => onZoom(p.shots.indexOf(desk))} className="group block w-full [perspective:1600px]" aria-label={c.case.zoom(desk.caption)}>
        <div className="shot-frame transition-transform duration-700 [transform:rotateY(-9deg)_rotateX(4deg)] group-hover:[transform:rotateY(0deg)_rotateX(0deg)]">
          <div className="flex items-center gap-1.5 px-3.5 h-8 border-b border-[#262E3C] bg-[#10141C]" aria-hidden>
            <span className="w-2.5 h-2.5 rounded-full bg-[#2A3242]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#2A3242]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#2A3242]" />
            <span className="ml-3 text-[12px] text-muted truncate">{p.url ? p.url.replace(/^https?:\/\//, '') : p.slug}</span>
          </div>
          <img src={desk.src} alt={desk.caption} {...size(desk)} fetchPriority="high" className="w-full aspect-[16/10] object-cover object-top" />
        </div>
      </button>
    )
  }
  if (phones.length) {
    return (
      <div className="flex justify-center items-end gap-6 [perspective:1600px]">
        {phones.map((s, i) => (
          <button type="button" key={s.src} onClick={() => onZoom(p.shots.indexOf(s))} aria-label={c.case.zoom(s.caption)}
            className={`w-[44%] max-w-[260px] rounded-[2.4rem] border border-[#262E3C] bg-[#0E1118] p-2 shadow-[0_50px_100px_-30px_rgba(5,7,11,.95)] transition-transform duration-700 hover:-translate-y-2 ${i === 0 ? '[transform:rotateY(12deg)]' : '[transform:rotateY(-12deg)] translate-y-10'}`}>
            <img src={s.src} alt={s.caption} {...size(s)} fetchPriority={i === 0 ? 'high' : undefined} className="rounded-[1.9rem] w-full aspect-[390/844] object-cover object-top" />
          </button>
        ))}
      </div>
    )
  }
  return p.logo ? (
    <div className="aspect-[16/10] rounded-3xl border border-line bg-deep grid place-items-center">
      <img src={p.logo} alt={c.case.logoAlt(p.name)} className={`max-w-[45%] max-h-[40%] object-contain ${p.logoLight ? 'bg-white rounded-2xl p-6' : ''}`} />
    </div>
  ) : null
}

function Thumb({ s, i, big, onZoom }: { s: Shot; i: number; big?: boolean; onZoom: (i: number) => void }) {
  const { c } = useSite()
  return (
    <figure>
      <button type="button" onClick={() => onZoom(i)} className="group relative block w-full overflow-hidden rounded-2xl border border-line bg-night" aria-label={c.case.zoom(s.caption)}>
        <img src={s.src} alt="" {...size(s)} loading="lazy" decoding="async" className={`w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03] ${s.mobile ? 'aspect-[390/844]' : big ? 'aspect-[16/9]' : 'aspect-[16/10]'}`} />
        <span aria-hidden className="absolute top-3 right-3 grid place-items-center w-9 h-9 rounded-full glass border border-line opacity-0 group-hover:opacity-100 transition-opacity"><Maximize2 size={15} /></span>
      </button>
      <figcaption className="mt-3 text-[14px] text-muted leading-snug">{s.caption}</figcaption>
    </figure>
  )
}

function Gallery({ shots, onZoom }: { shots: Shot[]; onZoom: (i: number) => void }) {
  const desk = shots.map((s, i) => ({ s, i })).filter(({ s }) => !s.mobile)
  const mob = shots.map((s, i) => ({ s, i })).filter(({ s }) => s.mobile)
  return (
    <div className="flex flex-col gap-10">
      {desk[0] && <Thumb s={desk[0].s} i={desk[0].i} big onZoom={onZoom} />}
      {desk.length > 1 && (
        <div className="grid sm:grid-cols-2 gap-8">
          {desk.slice(1).map(({ s, i }) => <Thumb key={s.src} s={s} i={i} onZoom={onZoom} />)}
        </div>
      )}
      {mob.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {mob.map(({ s, i }) => <Thumb key={s.src} s={s} i={i} onZoom={onZoom} />)}
        </div>
      )}
    </div>
  )
}

// Uma etapa do estudo de caso: número e título à esquerda, conteúdo à direita.
function Part({ n, title, children, id }: { n: number; title: string; children: ReactNode; id: string }) {
  return (
    <section aria-labelledby={id} className="page py-12 sm:py-14 border-t border-line grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
      <div className="lg:col-span-4">
        <p className="font-display text-[15px] text-signal tnum" aria-hidden>{String(n).padStart(2, '0')}</p>
        <h2 id={id} className="mt-2 h-sec text-[clamp(1.6rem,2.6vw,2.2rem)]">{title}</h2>
      </div>
      <div className="lg:col-span-8 min-w-0">{children}</div>
    </section>
  )
}

export default function CasePage({ slug }: { slug: string }) {
  const { c, route, projects } = useSite()
  const L = route.locale
  const idx = projects.findIndex((p) => p.slug === slug)
  const p = projects[idx]
  const prev = projects[(idx - 1 + projects.length) % projects.length]
  const next = projects[(idx + 1) % projects.length]
  const [shot, setShot] = useState<number | null>(null)
  const S = c.case.sections
  const nextCover = next.shots.find((s) => !s.mobile) ?? next.shots[0]

  return (
    <div className="relative min-h-screen bg-night">
      <div aria-hidden className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top_right,rgba(46,139,255,0.16),transparent_55%)]" />

      <header className="sticky top-0 z-20 glass border-b border-line/70">
        <div className="page h-16 flex items-center justify-between gap-4">
          <a href={`${homePath(L)}#projetos`} className="inline-flex items-center gap-2 min-h-11 text-[15px] text-soft hover:text-text">
            <ArrowLeft size={17} aria-hidden /> <span className="sr-only sm:not-sr-only">{c.case.back}</span>
          </a>
          <span className="hidden md:block font-display font-semibold truncate" aria-hidden>{p.name}</span>
          <nav className="flex items-center gap-2" aria-label={c.nav.sections}>
            <LangSwitch />
            <a href={casePath(L, prev.slug)} className="w-11 h-11 grid place-items-center rounded-full border border-line hover:border-signal" aria-label={c.case.prev(prev.name)}><ArrowLeft size={17} aria-hidden /></a>
            <a href={casePath(L, next.slug)} className="w-11 h-11 grid place-items-center rounded-full border border-line hover:border-signal" aria-label={c.case.next(next.name)}><ArrowRight size={17} aria-hidden /></a>
          </nav>
        </div>
      </header>

      <main className="relative">
        <article>
          {/* abertura */}
          <header className="page pt-14 pb-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="flex flex-wrap gap-2">
                <span className="chip">{c.orgs[p.org]}</span>
                <span className="chip">{c.kinds[p.kind]}</span>
                <span className="chip">{p.period}</span>
              </div>
              <h1 className={`mt-7 h-mega ${p.name.length > 9 ? 'text-[clamp(2.6rem,4.6vw,4.4rem)]' : 'text-[clamp(3rem,6.5vw,5.8rem)]'} [hyphens:none]`}>{p.name}</h1>
              <p className="mt-5 font-display text-[clamp(1.25rem,1.9vw,1.6rem)] leading-snug text-soft">{p.tagline}</p>
              <p className="mt-6 inline-flex items-center gap-2 text-[15px] text-mint"><span aria-hidden className="w-1.5 h-1.5 rounded-full bg-mint" />{p.status}</p>
              {p.url && (
                <div><a href={p.url} target="_blank" rel="noreferrer" className="mt-8 btn btn-main">{c.case.openSystem} <ArrowUpRight size={16} aria-hidden /></a></div>
              )}
            </div>
            <div className="lg:col-span-7">
              <Cover p={p} onZoom={setShot} />
            </div>
          </header>

          <Part n={1} id="contexto" title={S.context}>
            <p className="font-display text-[clamp(1.2rem,1.9vw,1.55rem)] leading-[1.5] text-text max-w-[60ch]"><Rich text={p.context} /></p>
          </Part>

          <Part n={2} id="papel" title={S.role}>
            <p className="text-[17.5px] leading-[1.75] text-soft max-w-[62ch]"><Rich text={p.role} /></p>
          </Part>

          <Part n={3} id="requisitos" title={S.requirements}>
            <ul className="grid sm:grid-cols-2 gap-3">
              {p.requirements.map((r) => (
                <li key={r} className="rounded-2xl border border-line bg-deep/60 p-4 flex gap-3">
                  <span aria-hidden className="grid place-items-center w-6 h-6 rounded-md bg-signal/15 text-signal shrink-0 mt-0.5"><Check size={14} /></span>
                  <span className="text-[15.5px] text-soft leading-snug"><Rich text={r} /></span>
                </li>
              ))}
            </ul>
            <h3 className="mt-8 text-[15px] text-spark">{S.discovery}</h3>
            <p className="mt-2 text-[16.5px] leading-[1.7] text-soft max-w-[62ch]"><Rich text={p.discovery} /></p>
          </Part>

          <Part n={4} id="decisoes" title={S.decisions}>
            <ol className="flex flex-col gap-4">
              {p.decisions.map((d) => (
                <li key={d.decision} className="rounded-2xl border border-line bg-deep/60 p-6">
                  <p className="font-display text-[17.5px] leading-snug text-text"><Rich text={d.decision} /></p>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-soft"><span className="text-muted">{S.tradeoff}: </span><Rich text={d.tradeoff} /></p>
                </li>
              ))}
            </ol>
          </Part>

          <Part n={5} id="ia" title={S.ai}>
            {p.ai ? (
              <div className="relative overflow-hidden rounded-[2rem] border border-spark/30 bg-gradient-to-br from-spark/[0.10] via-deep to-deep p-7 sm:p-10">
                <Sparkles aria-hidden size={140} className="absolute -right-6 -top-6 text-spark/10" />
                <p className="relative font-display text-[clamp(1.05rem,1.7vw,1.35rem)] leading-[1.6] text-text max-w-[62ch]"><Rich text={p.ai.usage} /></p>
                <h3 className="relative mt-8 inline-flex items-center gap-2 text-spark text-[15px]"><ShieldCheck size={17} aria-hidden /> {S.limits}</h3>
                <ul className="relative mt-4 flex flex-col gap-2.5">
                  {p.ai.limits.map((l) => (
                    <li key={l} className="flex gap-3 text-[15.5px] text-soft leading-snug">
                      <span aria-hidden className="mt-[9px] w-1.5 h-1.5 rounded-full bg-spark shrink-0" />
                      <span><Rich text={l} /></span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="text-[16.5px] text-muted">{S.noAI}</p>
            )}
          </Part>

          <Part n={6} id="resultados" title={S.results}>
            <dl className="grid grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
              {p.results.map((m) => (
                <div key={m.label} className="flex flex-col-reverse border-l border-signal/40 pl-5">
                  <dt className="mt-2.5 text-[15px] text-muted max-w-[24ch]"><Rich text={m.label} /></dt>
                  <dd className="font-display font-semibold text-[clamp(2rem,3.4vw,3rem)] leading-none tnum"><Rich text={m.value} /></dd>
                </div>
              ))}
            </dl>
          </Part>

          <Part n={7} id="stack" title={S.stack}>
            <ul className="flex flex-wrap gap-2.5">
              {p.stack.map((s) => <li key={s} className="rounded-full border border-line bg-deep/60 px-4 py-2 text-[15px] text-soft">{s}</li>)}
            </ul>
          </Part>

          {p.shots.length > 0 && (
            <section aria-labelledby="telas" className="page py-14 border-t border-line">
              <div className="flex items-end justify-between gap-4">
                <h2 id="telas" className="h-sec text-[clamp(1.9rem,3.2vw,2.8rem)]">{c.case.shots}</h2>
                <span className="text-muted text-[15px] tnum">{c.case.shotsCount(p.shots.length)}</span>
              </div>
              <div className="mt-8"><Gallery shots={p.shots} onZoom={setShot} /></div>
            </section>
          )}
        </article>

        {/* próximo */}
        <a href={casePath(L, next.slug)} className="group block border-t border-line">
          <div className="page py-16 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-6">
              <p className="text-muted text-[15px]">{c.case.nextProject}</p>
              <p className="mt-3 h-mega text-[clamp(2.6rem,5.5vw,5rem)] group-hover:text-spark transition-colors">{next.name}</p>
              <p className="mt-3 text-soft max-w-[44ch]">{next.tagline}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-signal group-hover:text-spark">{c.case.seeCase} <ArrowRight size={17} aria-hidden className="transition-transform group-hover:translate-x-1" /></span>
            </div>
            <div className="md:col-span-6">
              {nextCover ? (
                <div className="rounded-2xl overflow-hidden border border-line bg-night">
                  <img src={nextCover.src} alt="" {...size(nextCover)} loading="lazy" decoding="async" className={`w-full aspect-[16/9] transition-transform duration-700 group-hover:scale-[1.04] ${nextCover.mobile ? 'object-contain py-4' : 'object-cover object-top'}`} />
                </div>
              ) : next.logo ? (
                <div className="aspect-[16/9] rounded-2xl border border-line bg-deep grid place-items-center">
                  <img src={next.logo} alt="" loading="lazy" className={`max-w-[40%] max-h-[40%] object-contain ${next.logoLight ? 'bg-white rounded-xl p-4' : ''}`} />
                </div>
              ) : null}
            </div>
          </div>
        </a>
      </main>
      <Footer />
      <Lightbox shots={p.shots} index={shot} onChange={setShot} title={p.name} />
    </div>
  )
}
