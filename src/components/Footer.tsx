import Mark from './Mark'
import { useSite } from '../i18n'

export default function Footer() {
  const { c } = useSite()
  return (
    <footer className="relative border-t border-line">
      <div className="page py-10 flex flex-col sm:flex-row gap-4 justify-between text-[14px] text-muted">
        <p className="flex items-center gap-2.5">
          <Mark size={22} />
          <span><span className="text-soft font-medium">DFC Tech Solutions</span> · {c.footer.line}</span>
        </p>
        <p>{c.footer.made} {new Date().getFullYear()}</p>
      </div>
    </footer>
  )
}
