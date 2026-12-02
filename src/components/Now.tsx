import { ArrowUpRight } from 'lucide-react'
import { useSite } from '../i18n'
import { DFC_URL } from '../site'
import Mark from './Mark'

// "Agora": a DFC em destaque (só a menção, os produtos ficam no site dela) e o resto do dia a dia.
export default function Now() {
  const { c } = useSite()
  const n = c.now
  return (
    <section id="agora" className="relative py-20 sm:py-28 border-t border-line">
      <div className="page">
        <h2 className="h-sec text-[clamp(2.3rem,5vw,4rem)] max-w-[18ch]">{n.title}</h2>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-7 rounded-3xl bg-deep border border-line p-7 sm:p-10 shadow-deep">
            <div className="flex items-center gap-3">
              <Mark size={44} />
              <span className="font-display font-semibold text-[1.2rem] tracking-tight">DFC Tech Solutions</span>
            </div>
            <p className="mt-6 text-[18px] leading-[1.75] text-soft max-w-[56ch]">{n.dfc.body}</p>
            <a href={DFC_URL} target="_blank" rel="noopener" className="mt-8 btn btn-main">
              {n.dfc.link} <ArrowUpRight size={16} aria-hidden />
            </a>
            <p className="mt-3 font-display text-[14px] text-muted">dfctech.com.br</p>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            {n.others.map((o) => (
              <div key={o.title} className="py-6 first:pt-0 lg:first:pt-2 border-t border-line first:border-t-0">
                <h3 className="font-display font-semibold text-[1.35rem] leading-tight">{o.title}</h3>
                <p className="mt-2.5 text-[16.5px] leading-[1.75] text-soft">{o.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
