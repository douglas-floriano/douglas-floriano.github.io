# Portfólio de Douglas Floriano Costa

Desenvolvedor full stack sênior e especialista em IA aplicada. Site pessoal em português e inglês, com estudos de caso dos projetos e telas reais.

Online: https://douglas-floriano.github.io (PT) e https://douglas-floriano.github.io/en/ (EN)

## Stack

- React 19, Vite e TypeScript, com HTML estático gerado no build (prerender próprio, sem framework)
- Tailwind CSS 3 com tokens próprios (`tailwind.config.js`)
- Framer Motion (`LazyMotion`, recursos carregados à parte) e Lenis para a rolagem
- Canvas 2D para o campo neural do fundo (`src/components/NeuralField.tsx`)
- Fontes self-hosted via Fontsource (Inter no texto, Fraunces nos títulos, JetBrains Mono)
- Visual "Editorial" (papel claro, terracota): cores, raios e fontes são variáveis CSS em `src/index.css`

## Rodar

```bash
npm install
npm run dev      # http://localhost:5173 (renderiza só no cliente)
npm run build    # dist/ com uma página HTML por rota + sitemap.xml
npm run preview  # serve o dist/ (a 404 do preview não é a do GitHub Pages)
```

## Como o build funciona

1. `vite build` gera o bundle do cliente (`src/entry-client.tsx`).
2. `vite build --ssr src/entry-server.tsx` gera o renderizador.
3. `scripts/prerender.mjs` renderiza cada rota de `allRoutes()` (`src/routes.ts`) em `dist/<rota>/index.html`, com `<head>` próprio (`src/head.ts`: título, description, canonical, hreflang, Open Graph, JSON-LD Person), além de `404.html` e `sitemap.xml`.

Rotas: `/` e `/projetos/<slug>/` em português; `/en/` e `/en/projects/<slug>/` em inglês.

O HTML gerado traz todo o conteúdo, legível sem JavaScript. Seções com layout que depende da largura da tela (vitrine, IA, fluxo) saem na versão empilhada e trocam depois de hidratar (`useIsWide`, `useMounted` em `src/lib/hooks.ts`).

## Onde mexer

- Texto do site: `src/content/pt/index.ts` e `src/content/en/index.ts` (mesmo formato, tipado em `src/content/types.ts`).
- Estudos de caso: `src/content/<idioma>/projects.ts` (contexto, papel, requisitos, decisões, IA, resultados). As legendas das telas seguem a ordem de `shots`.
- Dados que não mudam com o idioma (slug, stack, telas, logo, destaque): `src/data/projects.ts`.
- Telas: `public/projects/<slug>/NN-nome.webp`. Capturas em 1440x900 (desktop) ou 390x844 (celular), convertidas com `cwebp -q 80`.
- Forma do fundo por seção: atributo `data-field` (`sphere`, `helix`, `grid`, `cloud`, `torus`) em cada `<section>`.

## Marcadores [PREENCHER]

Onde falta número ou fato real, o texto leva `[PREENCHER: ...]`.

- **Em desenvolvimento** (`npm run dev`) o marcador aparece destacado em âmbar.
- **No site publicado** (`npm run build`) o trecho some e itens que ficaram vazios saem da página (resultado sem número, trade-off sem texto, seção de resultados vazia).
- `npm run faltando` lista o que ainda falta preencher.
- `VITE_PLACEHOLDERS=1 npm run build` gera o HTML com os marcadores visíveis, para revisar.

## Deploy

Push na `main` dispara `.github/workflows/deploy.yml` e publica no GitHub Pages.
