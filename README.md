# Portfólio de Douglas Floriano Costa

Página pessoal, em primeira pessoa: quem eu sou, o que faço agora, como trabalho, trajetória, stack e projetos (com estudos de caso e telas reais). Em português e inglês.

Produtos e serviços da empresa ficam no site da DFC Tech Solutions (https://dfctech.com.br); aqui ela aparece só no bloco "Agora", na trajetória, no contato e no rodapé.

Online: https://douglas-floriano.github.io (PT) e https://douglas-floriano.github.io/en/ (EN)

## Stack

- React 19, Vite e TypeScript, com HTML estático gerado no build (prerender próprio, sem framework)
- Tailwind CSS 3 com tokens próprios (`tailwind.config.js`)
- Framer Motion (`LazyMotion`, recursos carregados à parte, usado nas páginas de caso) e Lenis para a rolagem
- Fontes self-hosted via Fontsource (Bricolage Grotesque nos títulos e na interface, Literata no texto corrido)
- Visual "Anil e ipê": fundo cal frio, texto e blocos em anil, destaque amarelo-ipê. Cores, raios e fontes são variáveis CSS em `src/index.css`
- Home: `Hero` (topo anil com retrato), `About`, `Now` (DFC e dia a dia), `Principles`, `Projects`, `Stack`, `Journey`, `Contact`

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

O HTML gerado traz todo o conteúdo, legível sem JavaScript.

## Onde mexer

- Texto do site: `src/content/pt/index.ts` e `src/content/en/index.ts` (mesmo formato, tipado em `src/content/types.ts`).
- Estudos de caso: `src/content/<idioma>/projects.ts` (contexto, papel, requisitos, decisões, IA, resultados). As legendas das telas seguem a ordem de `shots`.
- Dados que não mudam com o idioma (slug, stack, telas, logo, destaque): `src/data/projects.ts`.
- Telas: `public/projects/<slug>/NN-nome.webp`. Capturas em 1440x900 (desktop) ou 390x844 (celular), convertidas com `cwebp -q 80`.
- Foto: o retrato do topo mostra as iniciais até existir uma foto (ver o comentário `PREENCHER` em `src/components/Hero.tsx`).

## Marcadores [PREENCHER]

Onde falta número ou fato real nos estudos de caso, o texto leva `[PREENCHER: ...]`. Na home (texto pessoal), o que falta fica como comentário `// PREENCHER:` em `src/content/<idioma>/index.ts` ou `{/* PREENCHER: ... */}` nos componentes, com um texto neutro provisório no lugar.

- **Em desenvolvimento** (`npm run dev`) o marcador aparece destacado em âmbar.
- **No site publicado** (`npm run build`) o trecho some e itens que ficaram vazios saem da página (resultado sem número, trade-off sem texto, seção de resultados vazia).
- `npm run faltando` lista o que ainda falta preencher.
- `VITE_PLACEHOLDERS=1 npm run build` gera o HTML com os marcadores visíveis, para revisar.

## Deploy

Push na `main` dispara `.github/workflows/deploy.yml` e publica no GitHub Pages.
