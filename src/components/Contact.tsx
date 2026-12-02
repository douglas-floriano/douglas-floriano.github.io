import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Download, Mail, MessageCircle } from 'lucide-react'
import { useSite } from '../i18n'
import { CV_PDF, DFC_URL, EMAIL, LINKEDIN, WHATSAPP } from '../site'
import { LinkedinIcon } from './icons'

export default function Contact() {
  const { c } = useSite()
  const k = c.contact
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <section id="contato" className="on-ink relative bg-ink text-paper py-20 sm:py-28 overflow-hidden">
      <div aria-hidden className="absolute -left-[18vw] -bottom-[30vw] w-[70vw] max-w-[900px] aspect-square rounded-full border border-paper/[0.07]" />
      <div className="page relative">
        <div>
          <h2 className="h-mega text-[clamp(3rem,9vw,6.5rem)]">{k.title}</h2>
          <p className="mt-7 text-[clamp(1.08rem,1.6vw,1.25rem)] leading-[1.7] text-paper/85 max-w-[56ch]">{k.text}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href={`mailto:${EMAIL}`} className="btn btn-ipe"><Mail size={17} aria-hidden /> {k.email}</a>
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn btn-ghost"><MessageCircle size={17} aria-hidden /> {k.whatsapp}</a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer" className="btn btn-ghost"><LinkedinIcon size={16} /> LinkedIn</a>
            <a href={CV_PDF} download className="btn btn-ghost"><Download size={16} aria-hidden /> {k.cv}</a>
          </div>

          <button type="button" onClick={copy} className="mt-6 inline-flex items-center gap-2 min-h-11 font-display text-[15px] text-paper/70 hover:text-paper transition-colors" aria-label={copied ? k.copied : `${k.copy}: ${EMAIL}`}>
            {copied ? <Check size={15} className="text-ipe" aria-hidden /> : <Copy size={15} aria-hidden />}
            <span aria-live="polite">{copied ? k.copied : EMAIL}</span>
          </button>
        </div>

        <div className="mt-16 pt-8 border-t border-paper/15 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 justify-between">
          <p className="text-paper/80 text-[16.5px] max-w-[52ch]">{k.company}</p>
          <a href={DFC_URL} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 min-h-11 font-display font-semibold text-[15.5px] text-ipe hover:text-paper transition-colors shrink-0">
            {k.companyLink} <ArrowUpRight size={16} aria-hidden />
          </a>
        </div>
      </div>
    </section>
  )
}
