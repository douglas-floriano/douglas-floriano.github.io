import { useSite } from '../i18n'

export default function About() {
  const { c } = useSite()
  const a = c.about
  return (
    <section id="sobre" className="relative py-20 sm:py-28">
      <div className="page grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
        <div className="lg:col-span-7">
          <h2 className="h-sec text-[clamp(2.3rem,5vw,4rem)]">{a.title}</h2>
          {/* PREENCHER: como o Douglas começou a programar e algo de fora do código. Ver os comentários em src/content/<idioma>/index.ts (about.paragraphs). */}
          <div className="mt-8 flex flex-col gap-5 text-[17px] sm:text-[18px] leading-[1.8] text-soft max-w-[62ch]">
            {a.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>

        <aside className="lg:col-span-4 lg:col-start-9">
          <div className="lg:sticky lg:top-24 rounded-3xl bg-deep border border-line p-6 sm:p-8">
            <h3 className="font-display font-semibold text-[1.15rem]">{a.factsTitle}</h3>
            <dl className="mt-5 flex flex-col">
              {a.facts.map((f) => (
                <div key={f.label} className="py-3.5 border-t border-line first:border-t-0 first:pt-0">
                  <dt className="font-display text-[13.5px] text-muted">{f.label}</dt>
                  <dd className="mt-0.5 text-[16px] leading-snug text-text">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </div>
    </section>
  )
}
