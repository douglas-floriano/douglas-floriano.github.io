import { useSite } from '../i18n'

const MARQUEE = ['Laravel', 'React', 'Claude', 'TypeScript', 'AWS', 'Expo', 'OpenAI', 'MCP', 'Node.js', 'MySQL', 'Docker', 'Python', 'Next.js', 'RAG', 'PHP', 'FastAPI']

export default function Stack() {
  const { c } = useSite()
  const s = c.skills
  return (
    <section id="competencias" data-field="cloud" className="relative py-20 sm:py-24 overflow-hidden">
      <div className="page">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="kicker">{s.kicker}</p>
            <h2 className="mt-4 h-sec text-[clamp(2.4rem,5vw,4.2rem)]">{s.title}</h2>
          </div>
          <p className="lg:col-span-5 text-soft">{s.intro}</p>
        </div>

        <div className="mt-12">
          <h3 className="text-[15px] text-muted">{s.keywordsTitle}</h3>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {s.keywords.map((k) => (
              <li key={k} className="rounded-full border border-signal/40 bg-signal/[0.08] px-4 py-2 font-display text-[16px] font-medium text-text">{k}</li>
            ))}
          </ul>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-line rounded-3xl overflow-hidden border border-line">
          {s.groups.map((g) => (
            <div key={g.title} className={`p-7 sm:p-8 ${g.hot ? 'bg-[#141821]' : 'bg-deep'}`}>
              <h3 className={`font-display text-[1.35rem] font-semibold ${g.hot ? 'text-spark' : ''}`}>{g.title}</h3>
              <p className="mt-1 text-[14px] text-muted">{g.note}</p>
              <ul className="mt-5 space-y-2">
                {g.items.map((it) => (
                  <li key={it} className="text-soft text-[15.5px] flex gap-3">
                    <span aria-hidden className={`mt-[10px] w-1 h-1 rounded-full shrink-0 ${g.hot ? 'bg-spark' : 'bg-signal'}`} />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 select-none" aria-hidden>
        <div className="marquee flex w-max">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0">
              {MARQUEE.map((m) => (
                <span key={m + k} className="h-mega text-[clamp(3rem,8vw,6.5rem)] px-8 text-transparent [-webkit-text-stroke:1px_#2A3242]">{m}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
