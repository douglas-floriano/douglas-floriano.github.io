import { useSite } from '../i18n'
import { HTML_LANG, LOCALES, pathOf, withLocale } from '../routes'

// PT | EN. O idioma atual fica marcado; o outro é um link para a mesma página no outro idioma.
export default function LangSwitch() {
  const { c, route } = useSite()
  return (
    <div className="flex items-center rounded-full border border-line p-0.5 text-[13px] font-semibold">
      {LOCALES.map((l) =>
        l === route.locale ? (
          <span key={l} aria-current="true" className="min-w-9 h-8 px-2.5 grid place-items-center rounded-full bg-deep2 text-text">
            {l.toUpperCase()}
          </span>
        ) : (
          <a
            key={l}
            href={pathOf(withLocale(route, l))}
            hrefLang={HTML_LANG[l]}
            lang={HTML_LANG[l]}
            aria-label={c.langSwitch.label}
            className="min-w-9 h-8 px-2.5 grid place-items-center rounded-full text-muted hover:text-text transition-colors"
          >
            {l.toUpperCase()}
          </a>
        ),
      )}
    </div>
  )
}
