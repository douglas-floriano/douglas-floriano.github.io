import { Sparkles } from 'lucide-react'
import type { Org, Project } from '../data/types'
import { useSite } from '../i18n'
import { casePath } from '../routes'

function Row({ p }: { p: Project }) {
  const { c, route } = useSite()
  const cover = p.shots.find((s) => !s.mobile) ?? p.shots[0]
  return (
    <li>
      <a
        href={casePath(route.locale, p.slug)}
        aria-label={`${p.name}: ${c.projects.seeCase}`}
        className="group grid grid-cols-[96px_1fr] sm:grid-cols-[148px_1fr] gap-4 sm:gap-6 items-start rounded-2xl p-3 -mx-3 hover:bg-deep transition-colors"
      >
        <div className={`aspect-[16/10] rounded-xl overflow-hidden border grid place-items-center ${cover ? 'border-line bg-deep' : 'border-ink bg-ink'}`}>
          {cover ? (
            <img
              src={cover.src}
              alt=""
              width={cover.mobile ? 390 : 1440}
              height={cover.mobile ? 844 : 900}
              loading="lazy"
              decoding="async"
              className={`w-full h-full ${cover.mobile ? 'object-contain py-1.5' : 'object-cover object-top'}`}
            />
          ) : p.logo ? (
            <img src={p.logo} alt="" loading="lazy" className={`max-w-[64%] max-h-[56%] object-contain ${p.logoLight ? 'bg-white rounded-md p-1.5' : ''}`} />
          ) : null}
        </div>
        <div className="min-w-0">
          <h4 className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-display font-semibold text-[1.2rem] sm:text-[1.3rem] leading-tight group-hover:text-signal transition-colors">
            {p.name}
            {p.ai && (
              <span className="inline-flex items-center gap-1 rounded-full bg-ipe/25 px-2 py-0.5 text-[12px] font-medium text-ink">
                <Sparkles size={11} aria-hidden /> {c.projects.usesAI}
              </span>
            )}
          </h4>
          <p className="mt-1.5 text-[15.5px] leading-[1.6] text-soft">{p.tagline}</p>
          <p className="mt-2 font-display text-[13.5px] text-muted">{p.period}, {p.status}</p>
        </div>
      </a>
    </li>
  )
}

export default function Projects() {
  const { c, projects } = useSite()
  const groups = (['own', 'ib'] as Org[]).map((org) => ({ org, ...c.projects.groups[org], items: projects.filter((p) => p.org === org) }))

  return (
    <section id="projetos" className="relative py-20 sm:py-28">
      <div className="page">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <h2 className="lg:col-span-7 h-sec text-[clamp(2.3rem,5vw,4rem)]">{c.projects.title}</h2>
          <p className="lg:col-span-5 text-soft text-[17px]">{c.projects.intro}</p>
        </div>

        {groups.map((g) => (
          <div key={g.org} id={`projetos-${g.org}`} className="mt-16 scroll-mt-20">
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-x-6 gap-y-2 pb-5 border-b border-line">
              <h3 className="font-display font-semibold text-[clamp(1.5rem,2.6vw,2rem)] tracking-tight shrink-0">
                {g.title} <span className="text-muted font-medium tnum">{g.items.length}</span>
              </h3>
              <p className="text-[15.5px] text-muted max-w-[70ch]">{g.intro}</p>
            </div>
            <ul className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-x-10 gap-y-4">
              {g.items.map((p) => <Row key={p.slug} p={p} />)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
