import { SLUGS } from './data/projects'

export type Locale = 'pt' | 'en'
export const LOCALES: Locale[] = ['pt', 'en']
export const HTML_LANG: Record<Locale, string> = { pt: 'pt-BR', en: 'en' }
export const OG_LOCALE: Record<Locale, string> = { pt: 'pt_BR', en: 'en_US' }

export type Route =
  | { locale: Locale; page: 'home' }
  | { locale: Locale; page: 'case'; slug: string }
  | { locale: Locale; page: 'notfound' }

export const homePath = (l: Locale) => (l === 'pt' ? '/' : '/en/')
export const casePath = (l: Locale, slug: string) => (l === 'pt' ? `/projetos/${slug}/` : `/en/projects/${slug}/`)

export function pathOf(r: Route): string {
  if (r.page === 'case') return casePath(r.locale, r.slug)
  if (r.page === 'notfound') return '/404.html'
  return homePath(r.locale)
}

export function withLocale(r: Route, l: Locale): Route {
  return r.page === 'case' ? { ...r, locale: l } : r.page === 'home' ? { locale: l, page: 'home' } : { locale: l, page: 'notfound' }
}

export function matchRoute(pathname: string): Route {
  const p = pathname.replace(/index\.html$/, '').replace(/\/?$/, '/')
  if (p === '/') return { locale: 'pt', page: 'home' }
  if (p === '/en/') return { locale: 'en', page: 'home' }
  const pt = p.match(/^\/projetos\/([^/]+)\/$/)
  if (pt && SLUGS.includes(pt[1])) return { locale: 'pt', page: 'case', slug: pt[1] }
  const en = p.match(/^\/en\/projects\/([^/]+)\/$/)
  if (en && SLUGS.includes(en[1])) return { locale: 'en', page: 'case', slug: en[1] }
  // Uma 404 só (404.html, em português com link para o inglês): o GitHub Pages serve o mesmo arquivo para todo endereço inexistente.
  return { locale: 'pt', page: 'notfound' }
}

// Todas as páginas geradas no build.
export function allRoutes(): Route[] {
  return LOCALES.flatMap((locale) => [
    { locale, page: 'home' } as Route,
    ...SLUGS.map((slug) => ({ locale, page: 'case', slug }) as Route),
  ])
}
