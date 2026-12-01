import type { ProjectBase } from './types'

// Parte dos projetos que não muda com o idioma. O texto fica em src/content/<idioma>/projects.ts,
// e as legendas das telas seguem a mesma ordem de `shots`.
const P = '/projects/'
const d = (src: string) => ({ src: P + src })
const m = (src: string) => ({ src: P + src, mobile: true })

export const PROJECTS_BASE: ProjectBase[] = [
  // IB System
  {
    slug: 'loteia', kind: 'ia', org: 'ib', featured: true,
    stack: ['Expo SDK 57', 'React Native', 'TypeScript', 'Swift (CallKit)', 'Kotlin', 'Laravel', 'Claude', 'Qwen local', 'Qdrant', 'Whisper'],
    shots: ['03-chat-inadimplentes', '05-cartao-de-sim', '04-espelho-de-lotes', '06-agentes', '01-boas-vindas', '02-inicio', '07-avisos-dos-agentes', '08-relatorio-pdf', '09-anexos', '10-conversa-por-voz'].map((s) => m(`loteia/${s}.webp`)),
  },
  {
    slug: 'ib-dispatch', kind: 'ia', org: 'ib', featured: true,
    stack: ['Laravel 13', 'PHP 8.4', 'React 19', 'Inertia', 'Three.js', 'React Three Fiber', 'Reverb', 'MCP', 'Node.js', 'PWA'],
    shots: [d('ib-dispatch/escritorio.webp')],
  },
  {
    slug: 'lotemobile', kind: 'saas', org: 'ib', logo: P + 'logos/lotemobile.png',
    stack: ['Laravel 10', 'PHP 8.2', 'React', 'MariaDB', 'AWS ECS', 'Horizon', 'Claude', 'OpenAI', 'MCP', 'Meta Cloud API'],
    shots: [],
  },
  {
    slug: 'ibticket', kind: 'saas', org: 'ib', logo: P + 'logos/ibticket.webp', logoLight: true,
    stack: ['Laravel 11', 'MySQL 8', 'Redis', 'React', 'Vite', 'Expo', 'React Native', 'AWS', 'Meta Cloud API'],
    shots: [],
  },
  {
    slug: 'ibcore', kind: 'saas', org: 'ib',
    stack: ['Laravel 10', 'React 19', 'Vite', 'Expo', 'MySQL', 'AWS ECS Fargate', 'CloudFront', 'GitHub Actions'],
    shots: ['01-visao-geral', '03-editor-site', '04-site-publico', '02-add-ons'].map((s) => d(`ibcore/${s}.webp`)),
  },
  {
    slug: 'hrtinvest', kind: 'saas', org: 'ib', logo: P + 'logos/hrtinvest.png',
    stack: ['Laravel 10', 'Next.js 15', 'React Native', 'Expo', 'AWS'],
    shots: [],
  },
  {
    slug: 'ib3capital', kind: 'saas', org: 'ib', logo: P + 'logos/ib3capital.png',
    stack: ['Laravel', 'React', 'MySQL', 'AWS', 'Docker'],
    shots: [],
  },
  // Projetos próprios
  {
    slug: 'zap-tarefas', kind: 'ia', org: 'own', featured: true,
    stack: ['Node.js 22', 'SQLite', 'Claude Code', 'Evolution GO', 'GitHub CLI', 'AWS CLI', 'Cloudflare Tunnel'],
    shots: [d('zap-tarefas/02-painel-geral.webp'), d('zap-tarefas/03-tarefa.webp')],
  },
  {
    slug: 'claude-usage', kind: 'ia', org: 'own',
    stack: ['Node.js', 'HTML', 'CSS', 'JavaScript'],
    shots: ['01-visao-geral', '03-modelos-projetos-ferramentas', '04-automacoes-claude-p', '05-sessoes', '02-visao-geral-claro-90d'].map((s) => d(`claude-usage/${s}.webp`)),
  },
  {
    slug: 'transcritor-musical', kind: 'ia', org: 'own',
    stack: ['Python 3.11', 'PyTorch', 'Demucs', 'CREPE', 'librosa', 'LilyPond', 'FastAPI'],
    shots: [...['02-resultado', '04-arranjo-partitura-tablatura', '03-melodia-cifra', '05-fidelidade', '01-inicio'].map((s) => d(`transcritor-musical/${s}.webp`)), m('transcritor-musical/06-mobile.webp')],
  },
  {
    slug: 'domi-agenda', kind: 'saas', org: 'own', featured: true, logo: P + 'logos/domi-agenda.svg', url: 'https://domiagenda.com.br',
    stack: ['Laravel 13', 'PHP 8.4', 'PostgreSQL 16', 'React 19', 'Vite', 'Tailwind v4', 'Evolution GO (fork próprio)', 'Mercado Pago', 'Docker', 'GitHub Actions'],
    shots: [d('domi-agenda/landing.webp'), m('domi-agenda/agendar-servicos.webp'), m('domi-agenda/links.webp')],
  },
  {
    slug: 'mandapedir', kind: 'saas', org: 'own', featured: true, logo: P + 'logos/mandapedir.svg',
    stack: ['Laravel 12', 'React', 'Vite', 'MariaDB', 'Evolution API', 'Google Maps', 'Mercado Pago', 'Docker', 'Oracle Cloud'],
    shots: [
      ...['operar', 'cozinha', 'cardapio', 'combos', 'relatorio', 'ajustes', 'comecar'].map((s) => d(`mandapedir-${s}.webp`)),
      m('mandapedir-cliente-mobile.webp'), m('mandapedir-cliente-cardapio.webp'),
    ],
  },
  {
    slug: 'hasgym', kind: 'saas', org: 'own', featured: true, logo: P + 'logos/hasgym.svg',
    stack: ['React 19', 'Vite', 'Tailwind 4', 'Laravel 11', 'TypeScript', 'MySQL', 'React Native', 'Expo'],
    shots: [
      d('hasgym-owner-dashboard.webp'), d('hasgym-instr-exercises.webp'), d('hasgym-owner-financial.webp'),
      ...['home', 'workouts', 'evolution', 'history', 'financial'].map((s) => m(`hasgym-student-mobile-${s}.webp`)),
      ...['owner-students', 'owner-reports', 'owner-instructors', 'instr-dashboard', 'instr-students', 'instr-diets', 'instr-evaluations', 'admin-dashboard', 'admin-orgs', 'admin-plans'].map((s) => d(`hasgym-${s}.webp`)),
    ],
  },
  {
    slug: 'bolsa-quant', kind: 'saas', org: 'own', featured: true,
    stack: ['Python', 'FastAPI', 'pandas', 'PostgreSQL 16', 'React 19', 'Tailwind 4', 'Docker'],
    shots: ['01-simulador-e-se', '03-estrategia-explicada', '07-mesa-de-trade', '02-melhores-estrategias', '04-estudo-de-mercado', '05-radar-de-ativos', '06-graficos', '08-simulador-claro'].map((s) => d(`bolsa-quant/${s}.webp`)),
  },
  {
    slug: 'racha-terca', kind: 'comunidade', org: 'own', logo: P + 'logos/racha.svg', url: 'https://racha-terca.vercel.app',
    stack: ['Next.js 14', 'TypeScript', 'Tailwind', 'Drizzle', 'Neon Postgres', 'Vercel'],
    shots: [m('racha-card.webp'), m('racha-evolucao.webp'), m('racha-terca/01-entrar.webp')],
  },
]

export const SLUGS = PROJECTS_BASE.map((p) => p.slug)
