import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
// Fontes servidas pelo próprio site (sem CSS de terceiro bloqueando a primeira pintura).
import '@fontsource-variable/bricolage-grotesque/opsz.css'
import '@fontsource-variable/literata/wght.css'
import './index.css'
import App from './App'
import { SiteProvider, buildSite } from './i18n'
import { matchRoute } from './routes'

const route = matchRoute(window.location.pathname)
// Cada idioma é um pedaço separado do bundle: a página baixa só o seu (o prerender já pré-carrega).
const load = route.locale === 'en' ? import('./content/en') : import('./content/pt')

load.then(({ default: content }) => {
  const app = (
    <StrictMode>
      <SiteProvider value={buildSite(route, content)}>
        <App />
      </SiteProvider>
    </StrictMode>
  )
  const root = document.getElementById('root')!
  // Em produção o HTML já vem pronto e só hidrata; no `vite dev` a raiz chega vazia.
  if (root.firstElementChild) hydrateRoot(root, app)
  else createRoot(root).render(app)
})
