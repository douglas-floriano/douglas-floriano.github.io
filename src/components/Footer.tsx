import Mark from './Mark'
import { useSite } from '../i18n'
import { DFC_URL } from '../site'

export default function Footer() {
  const { c } = useSite()
  return (
    <footer className="relative border-t border-line bg-night">
      <div className="page py-8 flex flex-col sm:flex-row gap-3 sm:gap-6 justify-between font-display text-[14px] text-muted">
        <p>{c.footer.line}</p>
        <a href={DFC_URL} target="_blank" rel="noopener" className="inline-flex items-center gap-2.5 min-h-11 sm:min-h-0 hover:text-text transition-colors">
          <Mark size={20} />
          <span>{c.footer.founder} <span className="text-soft font-semibold">DFC Tech Solutions</span></span>
        </a>
      </div>
    </footer>
  )
}
