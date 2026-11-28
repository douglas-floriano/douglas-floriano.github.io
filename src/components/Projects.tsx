import { ArrowUpRight, Sparkles } from 'lucide-react'
import type { Org, Project } from '../data/types'
import { scrollToId } from '../lib/smooth'
import { useSite } from '../i18n'
import { casePath } from '../routes'

function IndexCard({ p }: { p: Project }) {
  const { c, route } = useSite()
  const cover = p.shots.find((s) => !s.mobile) ?? p.shots[0]
  return (
    <a
      href={casePath(route.locale, p.slug)}
      className="group text-left rounded-3xl border border-line bg-deep/70 hover:border-signal/60 transition-colors overflow-hidden flex flex-col"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-night border-b border-line">
        {cover ? (
          <img
            src={cover.src}
            alt=""
            width={cover.mobile ? 390 : 1440}
            height={cover.mobile ? 844 : 900}
            loading="lazy"
            decoding="async"
            className={`w-full h-full transition-transform duration-700 group-hover:scale-[1.04] ${cover.mobile ? 'object-contain py-4' : 'object-cover object-top'}`}
          />
        ) : p.logo ? (
          <div className="w-full h-full grid place-items-center">
            <img src={p.logo} alt="" loading="lazy" className={`max-w-[45%] max-h-[45%] object-contain ${p.logoLight ? 'bg-white rounded-xl p-4' : 'opacity-90'}`} />
          </div>
        ) : null}
        {p.ai && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full glass border border-spark/40 px-3 py-1 text-[12.5px] text-spark">
            <Sparkles size={13} aria-hidden /> {c.nav.usesAI}
          </span>
        )}
      </div>
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-3 text-[13.5px] text-muted">
          <span>{p.period}</span>
          <span className="truncate">{p.status}</span>
        </div>
        <h4 className="mt-3 font-display text-[1.45rem] font-semibold leading-tight">{p.name}</h4>
        <p className="mt-2 text-soft text-[15.5px] leading-relaxed">{p.tagline}</p>
        <span className="mt-auto pt-5 inline-flex items-center gap-1.5 text-[14.5px] text-signal group-hover:text-spark transition-colors">
          {c.projects.seeCase} <ArrowUpRight size={15} aria-hidden />
        </span>
      </div>
    </a>
  )
}

export default function Projects() {
  const { c, projects } = useSite()
  const groups = (['ib', 'own'] as Org[]).map((org) => ({ org, ...c.projects.groups[org], items: projects.filter((p) => p.org === org) }))

  return (
    <section id="projetos" data-field="grid" className="relative py-20 sm:py-24">
      <div className="page">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="kicker">{c.projects.kicker}</p>
            <h2 className="mt-4 h-sec text-[clamp(2.4rem,5vw,4.4rem)]">{c.projects.title}</h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-soft">{c.projects.intro}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {groups.map((g) => (
                <a
                  key={g.org}
                  href={`#projetos-${g.org}`}
                  onClick={(e) => { e.preventDefault(); scrollToId(`projetos-${g.org}`) }}
                  className="btn btn-line !py-2.5 !px-5"
                >
                  {g.title} <span className="tnum text-muted">{g.items.length}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {groups.map((g) => (
          <div key={g.org} id={`projetos-${g.org}`} className="mt-16 scroll-mt-20">
            <div className="rounded-3xl border border-line bg-deep/60 p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-7">
                <h3 className="h-sec text-[clamp(2.2rem,4.6vw,3.8rem)]">{g.title}</h3>
                <p className="mt-3 text-soft max-w-[56ch]">{g.intro}</p>
              </div>
              <dl className="lg:col-span-5 grid grid-cols-3 gap-4">
                {[
                  { n: g.items.length, label: c.projects.stats.projects, ai: false },
                  { n: g.items.filter((p) => p.featured).length, label: c.projects.stats.featured, ai: false },
                  { n: g.items.filter((p) => p.ai).length, label: c.projects.stats.withAI, ai: true },
                ].map((s) => (
                  <div key={s.label} className={`flex flex-col-reverse border-l pl-4 ${s.ai ? 'border-spark/50' : 'border-signal/40'}`}>
                    <dt className="mt-1.5 text-[13.5px] text-muted">{s.label}</dt>
                    <dd className={`font-display text-[1.9rem] font-semibold leading-none tnum ${s.ai ? 'text-spark' : ''}`}>{s.n}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {g.items.map((p) => <IndexCard key={p.slug} p={p} />)}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
