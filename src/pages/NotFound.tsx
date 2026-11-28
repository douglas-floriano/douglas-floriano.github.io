import { useSite } from '../i18n'
import { homePath } from '../routes'
import Mark from '../components/Mark'

export default function NotFound() {
  const { c } = useSite()
  return (
    <main className="min-h-screen grid place-items-center px-5">
      <div className="text-center max-w-md">
        <Mark size={56} />
        <h1 className="mt-8 h-mega text-[clamp(2.6rem,8vw,4.5rem)]">404</h1>
        <p className="mt-4 font-display text-xl text-text">{c.meta.notFoundTitle}</p>
        <p className="mt-2 text-soft">{c.meta.notFoundText}</p>
        <div className="mt-8 flex justify-center gap-3">
          <a href={homePath('pt')} className="btn btn-main">{c.meta.notFoundBack}</a>
          <a href={homePath('en')} lang="en" className="btn btn-line">English</a>
        </div>
      </div>
    </main>
  )
}
