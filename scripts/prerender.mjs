// Gera o HTML estático de cada página depois do `vite build`.
// Entrada: dist/ (build do cliente) e dist-ssr/entry-server.js (build SSR).
import fs from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = process.cwd()
const dist = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')

const template = await fs.readFile(path.join(dist, 'index.html'), 'utf8')
const manifest = JSON.parse(await fs.readFile(path.join(dist, '.vite/manifest.json'), 'utf8'))
const { render, allRoutes, pathOf, alternatesOf, SITE_URL } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)

// Pré-carrega o pedaço do bundle com o texto do idioma da página, que o cliente importa antes de hidratar.
function preloadFor(locale) {
  const seen = new Set()
  const walk = (key) => {
    const chunk = manifest[key]
    if (!chunk || seen.has(chunk.file)) return
    seen.add(chunk.file)
    for (const k of chunk.imports ?? []) walk(k)
  }
  walk(`src/content/${locale}/index.ts`)
  return [...seen].map((f) => `<link rel="modulepreload" href="/${f}" />`).join('\n    ')
}

// Pré-carrega as fontes latinas do título e do texto, que pintam o LCP.
const fonts = (await fs.readdir(path.join(dist, 'assets')))
  .filter((f) => /^(bricolage-grotesque-latin-opsz|literata-latin-wght)-normal-.*\.woff2$/.test(f))
  .map((f) => `<link rel="preload" as="font" type="font/woff2" href="/assets/${f}" crossorigin />`)
  .join('\n    ')

const pages = [...allRoutes(), { locale: 'pt', page: 'notfound' }]
const marks = []

for (const route of pages) {
  const { html, head, lang } = render(route)
  const out = template
    .replace('<html lang="pt-BR">', `<html lang="${lang}">`)
    .replace('<!--app-head-->', `${head}\n    ${fonts}\n    ${preloadFor(route.locale)}`)
    .replace('<!--app-html-->', html)
  const rel = route.page === 'notfound' ? '404.html' : path.join(pathOf(route).slice(1), 'index.html')
  await fs.mkdir(path.dirname(path.join(dist, rel)), { recursive: true })
  await fs.writeFile(path.join(dist, rel), out)
  const n = (html.match(/\[PREENCHER/g) ?? []).length
  if (n) marks.push([pathOf(route), n])
}

const today = new Date().toISOString().slice(0, 10)
const urls = allRoutes().map((r) => {
  const alt = alternatesOf(r).map((a) => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`).join('\n')
  return `  <url>\n    <loc>${SITE_URL}${pathOf(r)}</loc>\n    <lastmod>${today}</lastmod>\n${alt}\n  </url>`
})
await fs.writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`,
)

await fs.rm(ssrDir, { recursive: true, force: true })
await fs.rm(path.join(dist, '.vite'), { recursive: true, force: true })

console.log(`prerender: ${pages.length} páginas + sitemap.xml (${allRoutes().length} URLs)`)
if (marks.length) {
  const total = marks.reduce((s, [, n]) => s + n, 0)
  console.warn(`\n⚠ ${total} marcadores [PREENCHER] em ${marks.length} páginas:`)
  for (const [p, n] of marks) console.warn(`  ${String(n).padStart(3)}  ${p}`)
  // Os [PREENCHER] dos projetos já saem no build; se algum chegou ao HTML, vazou de um texto não filtrado. No CI (deploy) isso bloqueia; ALLOW_PLACEHOLDERS=1 libera.
  if (process.env.CI && !process.env.ALLOW_PLACEHOLDERS) {
    console.error('\nBuild bloqueado: preencha os [PREENCHER] ou rode com ALLOW_PLACEHOLDERS=1.')
    process.exit(1)
  }
}
