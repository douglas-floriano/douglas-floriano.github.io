import { useSite } from '../i18n'

export default function Principles() {
  const { c } = useSite()
  const p = c.principles
  return (
    <section id="jeito" className="relative py-20 sm:py-28 bg-deep2/60 border-y border-line">
      <div className="page">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <h2 className="lg:col-span-7 h-sec text-[clamp(2.3rem,5vw,4rem)]">{p.title}</h2>
          <p className="lg:col-span-5 text-soft text-[17px]">{p.intro}</p>
        </div>

        <ul className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
          {p.items.map((it) => (
            <li key={it.title} className="pt-6 border-t-2 border-text">
              <h3 className="font-display font-semibold text-[1.3rem] leading-[1.2] tracking-[-0.01em]">{it.title}</h3>
              <p className="mt-3 text-[16px] leading-[1.75] text-soft">{it.body}</p>
              <p className="mt-4 text-[14.5px] leading-relaxed text-muted">
                <span className="font-display font-semibold text-text">{p.proofLabel}</span> {it.proof}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
