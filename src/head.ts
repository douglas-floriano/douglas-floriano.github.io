import type { Site } from './i18n'
import { HTML_LANG, LOCALES, OG_LOCALE, homePath, pathOf, withLocale } from './routes'
import { EMAIL, GITHUB, LINKEDIN, OG_IMAGE, PERSON_NAME, SITE_URL } from './site'

const attr = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
// JSON dentro de <script>: impede que um "</script>" no texto feche a tag.
const json = (o: unknown) => JSON.stringify(o).replace(/</g, '\\u003c')
const meta = (k: 'name' | 'property', key: string, value: string) => `<meta ${k}="${key}" content="${attr(value)}" />`

// <head> de cada página: título, descrição, canonical, hreflang, Open Graph, Twitter e JSON-LD.
export function headFor({ c, route, projects }: Site): string {
  const project = route.page === 'case' ? projects.find((p) => p.slug === route.slug) : undefined
  const notFound = route.page === 'notfound'
  const title = project ? c.meta.caseTitle(project.name) : notFound ? `${c.meta.notFoundTitle} · Douglas Floriano` : c.meta.homeTitle
  const description = project ? c.meta.caseDescription(project.name, project.tagline) : c.meta.homeDescription
  const url = SITE_URL + pathOf(route)
  const image = SITE_URL + OG_IMAGE
  const lang = HTML_LANG[route.locale]

  const person = {
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: PERSON_NAME,
    alternateName: 'Douglas Floriano',
    jobTitle: c.meta.jobTitle,
    url: SITE_URL + homePath(route.locale),
    email: `mailto:${EMAIL}`,
    worksFor: [
      { '@type': 'Organization', name: 'DFC Tech Solutions' },
      { '@type': 'Organization', name: 'IB System' },
    ],
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'FATEC Franca' },
    address: { '@type': 'PostalAddress', addressLocality: 'Itirapuã', addressRegion: 'SP', addressCountry: 'BR' },
    knowsAbout: c.skills.keywords,
    sameAs: [GITHUB, LINKEDIN],
  }
  const page = project
    ? {
        '@type': 'CreativeWork',
        '@id': `${url}#case`,
        name: project.name,
        headline: title,
        description,
        url,
        inLanguage: lang,
        author: { '@id': person['@id'] },
        keywords: project.stack.join(', '),
        ...(project.shots[0] ? { image: SITE_URL + project.shots[0].src } : {}),
      }
    : { '@type': 'ProfilePage', '@id': `${url}#page`, name: title, url, inLanguage: lang, mainEntity: { '@id': person['@id'] } }

  const tags = [
    `<title>${attr(title)}</title>`,
    meta('name', 'description', description),
    meta('name', 'robots', notFound ? 'noindex, follow' : 'index, follow'),
  ]
  if (!notFound) {
    tags.push(`<link rel="canonical" href="${url}" />`)
    for (const l of LOCALES) tags.push(`<link rel="alternate" hreflang="${HTML_LANG[l]}" href="${SITE_URL + pathOf(withLocale(route, l))}" />`)
    tags.push(`<link rel="alternate" hreflang="x-default" href="${SITE_URL + pathOf(withLocale(route, 'pt'))}" />`)
  }
  tags.push(
    meta('property', 'og:type', project ? 'article' : 'website'),
    meta('property', 'og:site_name', 'Douglas Floriano'),
    meta('property', 'og:title', title),
    meta('property', 'og:description', description),
    meta('property', 'og:url', url),
    meta('property', 'og:locale', OG_LOCALE[route.locale]),
    ...LOCALES.filter((l) => l !== route.locale).map((l) => meta('property', 'og:locale:alternate', OG_LOCALE[l])),
    meta('property', 'og:image', image),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('property', 'og:image:alt', c.meta.ogImageAlt),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', title),
    meta('name', 'twitter:description', description),
    meta('name', 'twitter:image', image),
    `<script type="application/ld+json">${json({ '@context': 'https://schema.org', '@graph': [person, page] })}</script>`,
  )
  return tags.join('\n    ')
}
