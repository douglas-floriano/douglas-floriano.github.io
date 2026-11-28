import { useState } from 'react'
import { Check, Copy, Download, MessageCircle, Mail } from 'lucide-react'
import { useSite } from '../i18n'
import { CV_PDF, EMAIL, GITHUB, LINKEDIN, WHATSAPP } from '../site'
import { GithubIcon, LinkedinIcon } from './icons'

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
    <section id="contato" data-field="torus" className="relative flex items-center py-24 sm:py-28">
      <div className="page">
        <div className="max-w-4xl mx-auto text-center">
          <p className="kicker">{k.kicker}</p>
          <h2 className="mt-5 h-mega text-[clamp(3rem,9vw,7.5rem)]">{k.title}</h2>
          <p className="mt-8 text-soft text-lg max-w-[56ch] mx-auto">{k.text}</p>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${EMAIL}`} className="btn btn-main"><Mail size={17} aria-hidden /> {k.email}</a>
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn btn-line"><MessageCircle size={17} aria-hidden /> {k.whatsapp}</a>
          </div>

          <button type="button" onClick={copy} className="mt-8 inline-flex items-center gap-2 min-h-11 text-[15px] text-muted hover:text-text transition-colors">
            {copied ? <Check size={15} className="text-mint" aria-hidden /> : <Copy size={15} aria-hidden />}
            <span aria-live="polite">{copied ? k.copied : EMAIL}</span>
          </button>

          <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3 text-[15px]">
            <a href={GITHUB} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 min-h-11 text-soft hover:text-signal"><GithubIcon /> GitHub</a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 min-h-11 text-soft hover:text-signal"><LinkedinIcon /> LinkedIn</a>
            <a href={CV_PDF} download className="inline-flex items-center gap-2 min-h-11 text-soft hover:text-signal"><Download size={17} aria-hidden /> {k.cv}</a>
          </div>
        </div>
      </div>
    </section>
  )
}
