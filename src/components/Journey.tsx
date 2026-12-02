import { ArrowUpRight } from 'lucide-react'
import { useSite } from '../i18n'
import { DFC_URL } from '../site'

export default function Journey() {
  const { c } = useSite()
  const j = c.journey
  return (
    <section id="trajetoria" className="relative py-20 sm:py-28 border-t border-line">
      <div className="page">
        <h2 className="h-sec text-[clamp(2.3rem,5vw,4rem)]">{j.title}</h2>

        <ol className="relative mt-14">
          <div aria-hidden className="absolute left-[7px] sm:left-[199px] top-2 bottom-2 w-0.5 bg-line" />
          {j.entries.map((e, i) => (
            <li key={e.when + e.title} className="relative grid sm:grid-cols-[200px_1fr] gap-1.5 sm:gap-12 pl-9 sm:pl-0 pb-12 last:pb-0">
              <span
                aria-hidden
                className={`absolute left-0 sm:left-[192px] top-[5px] w-4 h-4 rounded-full border-2 ${i === 0 ? 'border-ink bg-ipe' : 'border-edge bg-night'}`}
              />
              <p className={`font-display text-[15px] tnum sm:pr-10 sm:text-right ${i === 0 ? 'text-text font-semibold' : 'text-muted'}`}>{e.when}</p>
              <div className="sm:pl-2">
                <h3 className="font-display font-semibold text-[clamp(1.3rem,2.2vw,1.7rem)] leading-tight">{e.title}</h3>
                <p className="mt-1 font-display text-[15px] text-signal">{e.org}</p>
                <p className="mt-3 text-[16.5px] leading-[1.75] text-soft max-w-[62ch]">{e.body}</p>
                {e.link && (
                  <a href={DFC_URL} target="_blank" rel="noopener" className="mt-3 inline-flex items-center gap-1.5 min-h-11 font-display text-[15px] text-signal hover:text-spark underline underline-offset-4 decoration-signal/30">
                    {e.link} <ArrowUpRight size={15} aria-hidden />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
