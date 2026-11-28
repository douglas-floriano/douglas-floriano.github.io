/* eslint-disable react-refresh/only-export-components -- entrada do build SSR, nunca passa pelo fast refresh */
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import { SiteProvider, buildSite } from './i18n'
import { HTML_LANG, LOCALES, allRoutes, pathOf, withLocale, type Route } from './routes'
import { headFor } from './head'
import pt from './content/pt'
import en from './content/en'
import { SITE_URL } from './site'

const CONTENT = { pt, en }

export { allRoutes, pathOf, SITE_URL }

// Versões da mesma página em cada idioma, para o sitemap.
export const alternatesOf = (route: Route) => LOCALES.map((l) => ({ hreflang: HTML_LANG[l], href: SITE_URL + pathOf(withLocale(route, l)) }))

export function render(route: Route) {
  const site = buildSite(route, CONTENT[route.locale])
  const html = renderToString(
    <StrictMode>
      <SiteProvider value={site}>
        <App />
      </SiteProvider>
    </StrictMode>,
  )
  return { html, head: headFor(site), lang: HTML_LANG[route.locale] }
}
