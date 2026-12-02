import { useSite } from '../i18n'

export default function Stack() {
  const { c } = useSite()
  const s = c.skills
  return (
    <section id="stack" className="relative py-20 sm:py-28 border-t border-line">
      <div className="page">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <h2 className="lg:col-span-7 h-sec text-[clamp(2.3rem,5vw,4rem)]">{s.title}</h2>
          <p className="lg:col-span-5 text-soft text-[17px]">{s.intro}</p>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
          {s.groups.map((g) => (
            <div key={g.title}>
              <h3 className="font-display font-semibold text-[1.2rem] pb-3 border-b border-line">{g.title}</h3>
              <ul className="mt-4 flex flex-col gap-1.5">
                {g.items.map((it) => <li key={it} className="text-[16px] leading-[1.6] text-soft">{it}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
