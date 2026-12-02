import { useSite } from '../i18n'
import { HTML_LANG, LOCALES, pathOf, withLocale } from '../routes'

// PT | EN. O idioma atual fica marcado; o outro é um link para a mesma página no outro idioma.
// tone="ink" quando está sobre o fundo anil do topo.
export default function LangSwitch({ tone = 'light' }: { tone?: 'light' | 'ink' }) {
  const { c, route } = useSite()
  const ink = tone === 'ink'
  return (
    <div className={`flex items-center rounded-full border p-0.5 font-display text-[13px] font-semibold ${ink ? 'border-paper/30' : 'border-line'}`}>
      {LOCALES.map((l) =>
        l === route.locale ? (
          <span key={l} aria-current="true" className={`min-w-9 h-8 px-2.5 grid place-items-center rounded-full ${ink ? 'bg-paper/15 text-paper' : 'bg-deep2 text-text'}`}>
            {l.toUpperCase()}
          </span>
        ) : (
          <a
            key={l}
            href={pathOf(withLocale(route, l))}
            hrefLang={HTML_LANG[l]}
            lang={HTML_LANG[l]}
            aria-label={c.langSwitch.label}
            className={`min-w-9 h-8 px-2.5 grid place-items-center rounded-full transition-colors ${ink ? 'text-paper/70 hover:text-paper' : 'text-muted hover:text-text'}`}
          >
            {l.toUpperCase()}
          </a>
        ),
      )}
    </div>
  )
}
