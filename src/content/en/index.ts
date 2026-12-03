import type { Content } from '../types'
import { yearsOfExperience } from '../../site'
import { projectText } from './projects'

const en: Content = {
  locale: 'en',
  meta: {
    homeTitle: 'Douglas Floriano, full-stack developer',
    homeDescription: 'I\'m Douglas Floriano Costa, a senior full-stack developer at IB System from Itirapuã, Brazil, and in my spare time I run DFC Tech Solutions. My journey, how I work, the projects I have built, and how to reach me.',
    caseTitle: (name) => `${name}: case study · Douglas Floriano`,
    caseDescription: (_name, tagline) => `${tagline} Case study: context, my role, requirements, architecture decisions, AI, and results.`,
    ogImageAlt: 'Douglas Floriano, full-stack developer',
    jobTitle: 'Senior full-stack developer at IB System and founder of DFC Tech Solutions',
    notFoundTitle: 'Page not found',
    notFoundText: 'This address does not exist or has moved.',
    notFoundBack: 'Back to home',
  },
  langSwitch: { label: 'Ler em português', short: 'PT' },
  nav: {
    links: [
      { id: 'sobre', label: 'About' },
      { id: 'agora', label: 'Now' },
      { id: 'jeito', label: 'How I work' },
      { id: 'projetos', label: 'Projects' },
      { id: 'trajetoria', label: 'Journey' },
      { id: 'contato', label: 'Contact' },
    ],
    cta: 'Get in touch',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    home: 'Back to home',
    sections: 'Sections',
    skip: 'Skip to content',
  },
  hero: {
    hello: 'Hi, I\'m',
    name: 'Douglas.',
    // PREENCHER: Douglas's personal line (what drives him, in one sentence). Keep in sync with the Portuguese version.
    intro: `I'm a full-stack developer living in Itirapuã, in the countryside of São Paulo, Brazil. For ${yearsOfExperience()} years, since 2020, I have been building systems people use every day: from a land developer's ERP to the app for my friends' Tuesday football.`,
    now: 'My main job is at IB System, where I\'m now bringing AI into the products. In my spare time, I run DFC Tech Solutions, my software company.',
    nowLink: 'What I\'m up to',
    roles: [
      { tag: 'Main job', org: 'IB System', role: 'Senior full-stack developer', note: 'Since 2020. Now bringing AI into the products.' },
      { tag: 'In my spare time', org: 'DFC Tech Solutions', role: 'My software company', note: 'Custom systems and our own products.' },
    ],
    photoAlt: 'Douglas Floriano Costa',
    buttons: { cv: 'Résumé (PDF, Portuguese)', linkedin: 'LinkedIn', email: 'Email', github: 'GitHub' },
  },
  about: {
    title: 'A bit about me',
    paragraphs: [
      // PREENCHER: how he started coding. Keep in sync with the Portuguese version.
      'I studied Systems Analysis and Development at FATEC Franca, from 2019 to 2022. In 2020, halfway through the course, I joined IB System as an intern. I was hired in 2021 and I am still there, now as a senior developer.',
      'Along the way I have worked on almost every layer of a system: database, API, web dashboard, mobile app, AWS infrastructure, and automated deploy. I have built products for land development, ticketing, investments, restaurants, and gyms, and handled a lot of payment and WhatsApp integrations.',
      'Since 2025, a good part of my time goes to applied AI. I don\'t treat AI as screen decoration: I treat it as one more team member that reads the request, understands the system, and proposes the fix. I design the limits, write the tests, and decide what goes to production.',
      'After hours, I keep coding. I have ideas that I design, build, ship, and maintain myself. Some became products, like Domi Agenda and MandaPedir; others solve a problem of mine or my friends\', like the app that rates our Tuesday football games and a transcriber that turns an MP3 into sheet music and guitar tablature.',
      // PREENCHER: something outside of code, if Douglas wants to share it.
    ],
    factsTitle: 'In a few lines',
    facts: [
      { label: 'Name', value: 'Douglas Floriano Costa' },
      { label: 'Based in', value: 'Itirapuã, São Paulo, Brazil' },
      { label: 'Education', value: 'Systems Analysis and Development, FATEC Franca' },
      { label: 'In the field since', value: `2020, ${yearsOfExperience()} years ago` },
      { label: 'Languages', value: 'Portuguese and intermediate English' },
      { label: 'Work', value: 'Remote, with people in Brazil and abroad' },
    ],
  },
  now: {
    title: 'Today: IB System day to day, DFC in my spare time.',
    dfc: {
      body: 'In my spare time, I run DFC Tech Solutions, my software company. Through it I build custom systems and take care of our own products, like Domi Agenda, the online booking that beauty salons already use, and MandaPedir, a system for bars and restaurants. Products, services, and quotes live on the company\'s website.',
      link: 'Visit DFC Tech Solutions',
    },
    others: [
      {
        title: 'At IB System',
        body: 'This is my main job. I\'m still a senior full-stack developer on the company\'s products, like Lotemobile and IB Ticket. The focus now is putting AI agents inside these systems, with a person approving what matters.',
      },
      {
        title: 'On my own',
        body: 'I maintain projects I use every day: Racha de Terça, which runs every week, zap-tarefas, which turns WhatsApp requests into reviewed fixes, and a dashboard that shows how much AI each automation spends.',
      },
    ],
  },
  principles: {
    title: 'How I think and work',
    intro: 'Things I repeat on every project, from the system used by several companies to the app for Tuesday football.',
    proofLabel: 'In practice:',
    items: [
      {
        title: 'I understand the operation before talking about technology.',
        body: 'I talk to the people who use the system and, when possible, watch real use: the event gate, the restaurant cashier, the land developer\'s finance office. I leave with the problem written in one sentence.',
        proof: 'MandaPedir replaced 20 screens with four destinations after it became clear that, in the middle of the rush, no one could find anything.',
      },
      {
        title: 'A requirement that can\'t be tested isn\'t ready yet.',
        body: 'I turn the conversation into requirements with acceptance criteria, separate the essential from what can wait, and validate before writing code.',
        proof: 'Each case study below lists the project\'s requirements and how they were gathered.',
      },
      {
        title: 'Big decisions get written down.',
        body: 'Whatever changes the architecture becomes a short record: context, options, choice, and consequence. Whoever joins later understands the why without depending on me.',
        proof: 'IB Dispatch has more than 50 architecture decisions recorded.',
      },
      {
        title: 'Tests where it matters and where it broke before.',
        body: 'Business rules have tests. In AI systems, I also measure the success rate and the cost per task. If I can\'t measure it, I\'m not done.',
        proof: '470+ tests in IB Dispatch, 166 in zap-tarefas, 130 in Bolsa Quant, and 94 in IB Core.',
      },
      {
        title: 'AI on the team, with a person approving.',
        body: 'Agents speed up code reading, tests, and repetitive work. Every action that writes data, publishes code, or talks to the customer waits for someone\'s approval, and all code is reviewed, including code written by AI.',
        proof: 'In zap-tarefas the agent delivers a diff, tests run, and a suggested reply. Nothing goes out without my click.',
      },
      {
        title: 'Automated deploy and an eye on the first days.',
        body: 'A pipeline publishing containers, with a quick way back to the previous version. After launch I follow usage closely, because that is where the best improvements show up.',
        proof: 'In IB Core, GitHub Actions with OIDC publishes to ECS Fargate with no access key stored.',
      },
    ],
  },
  projects: {
    title: 'Things I\'ve built',
    intro: 'Each project opens a case study with context, what was mine, architecture decisions, AI, and real screens.',
    groups: {
      own: {
        title: 'On my own',
        intro: 'Ideas that I design, build, ship, and maintain. Some became products, others solve a problem of mine or my friends\'.',
      },
      ib: {
        title: 'At IB System',
        intro: 'Products of the company where I have worked since 2020. My role varies from project to project, and each case study says exactly what was mine.',
      },
    },
    seeCase: 'Read the case study',
    usesAI: 'uses AI',
  },
  skills: {
    title: 'What I work with',
    intro: 'I choose technology by the problem and by the team that will maintain it afterward. Almost everything here runs today in one of the projects above.',
    keywords: ['Laravel', 'PHP', 'React', 'React Native', 'TypeScript', 'Node.js', 'MySQL', 'AWS', 'CI/CD', 'LLMs', 'AI agents', 'Tool calling', 'MCP', 'RAG', 'OpenAI / Anthropic'],
    groups: [
      { title: 'Backend', items: ['PHP 8 and Laravel 8 to 13', 'Node.js with Fastify, NestJS, and Express', 'Python with FastAPI', 'Queues with Horizon and Redis', 'WebSocket, Reverb, and SSE', 'PIX, Mercado Pago, and Pagar.me'] },
      { title: 'Frontend and mobile', items: ['React 19 and TypeScript', 'Next.js', 'React Native and Expo', 'Tailwind CSS', 'Three.js and React Three Fiber', 'Kotlin with Jetpack Compose (POS)'] },
      { title: 'Artificial intelligence', items: ['Claude (API and Claude Code) and OpenAI SDK', 'Agents with restricted tools', 'MCP with OAuth 2.1', 'RAG with semantic search (Qdrant)', 'Structured JSON output', 'Whisper, PyTorch, Demucs, and CREPE'] },
      { title: 'Data', items: ['MySQL and MariaDB', 'PostgreSQL', 'SQLite', 'MongoDB', 'Redis', 'Drizzle, Eloquent, and SQLAlchemy'] },
      { title: 'Cloud and delivery', items: ['AWS ECS Fargate, ECR, and RDS', 'S3 and CloudFront', 'Docker and Compose', 'GitHub Actions', 'Vercel and Oracle Cloud', 'CloudWatch'] },
      { title: 'WhatsApp', items: ['Official Meta Cloud API', 'Evolution API and Evolution GO', 'whatsapp-web.js and Baileys', 'Webhooks and templates', 'Chatbots with AI'] },
    ],
  },
  journey: {
    title: 'From intern to senior.',
    entries: [
      {
        when: 'Today, in my spare time',
        title: 'Founder of DFC Tech Solutions',
        org: 'DFC Tech Solutions',
        body: 'Alongside my job at IB System, my software company: custom systems and our own products, like Domi Agenda and MandaPedir.',
        link: 'dfctech.com.br',
      },
      {
        when: '2025 to present',
        title: 'Applied AI inside the products',
        org: 'IB System and own projects',
        body: 'I brought agents to the center of the work: specialist agents in LoteIA, an MCP server that opens Lotemobile to AI assistants, a system that turns WhatsApp requests into reviewed fixes, and a hub where each dev\'s Claude opens requests for the others.',
      },
      {
        when: '2021 to present',
        title: 'Senior full-stack developer',
        org: 'IB System',
        body: 'I maintain and evolve the company\'s products: Lotemobile, IB Ticket, HRT Invest, Token, IB3 Capital, and IB Core. Database, API, frontend, apps, AWS infrastructure, and automated deploy, plus the payment and WhatsApp integrations.',
      },
      {
        when: '2020 to 2021',
        title: 'Development internship',
        org: 'IB System',
        body: 'I joined IB System as an intern and was hired in 2021.',
      },
      {
        when: '2019 to 2022',
        title: 'Systems Analysis and Development',
        org: 'FATEC Franca',
        body: 'Technology degree, three years long.',
      },
    ],
  },
  contact: {
    title: 'Shall we talk?',
    text: 'If you are a recruiter, looking for someone for a freelance project, or want to propose a partnership, write to me. I reply within one business day.',
    company: 'Need a system for your company or want to see Domi Agenda and MandaPedir?',
    companyLink: 'Talk to DFC Tech Solutions',
    email: 'Send an email',
    whatsapp: 'Message on WhatsApp',
    copied: 'Email copied',
    copy: 'Copy email',
    cv: 'Résumé (PDF, Portuguese)',
  },
  footer: {
    line: 'Douglas Floriano Costa, Itirapuã, São Paulo, Brazil',
    founder: 'Founder of',
  },
  case: {
    back: 'Back to portfolio',
    prev: (name) => `Previous project: ${name}`,
    next: (name) => `Next project: ${name}`,
    role: 'My role',
    openSystem: 'Open the system',
    sections: {
      context: 'Context and problem',
      role: 'My role',
      requirements: 'Requirements',
      discovery: 'How they were gathered',
      decisions: 'Architecture decisions and trade-offs',
      tradeoff: 'Trade-off',
      ai: 'AI used and safety limits',
      limits: 'Safety limits',
      noAI: 'This product does not use AI.',
      results: 'Results',
      stack: 'Stack',
    },
    shots: 'Real screens',
    shotsCount: (n) => `${n} captures`,
    zoom: (caption) => `Enlarge: ${caption}`,
    nextProject: 'Next project',
    seeCase: 'See the case study',
    logoAlt: (name) => `${name} logo`,
  },
  lightbox: {
    label: (title) => `Screens of ${title}`,
    close: 'Close',
    prev: 'Previous screen',
    next: 'Next screen',
    of: (i, n) => `${i} of ${n}`,
  },
  kinds: { ia: 'AI and agents', saas: 'SaaS products', comunidade: 'Community and leisure' },
  orgs: { ib: 'IB System', own: 'Personal project' },
  projectText,
}

export default en
