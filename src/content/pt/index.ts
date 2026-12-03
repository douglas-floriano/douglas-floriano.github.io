import type { Content } from '../types'
import { yearsOfExperience } from '../../site'
import { projectText } from './projects'

const pt: Content = {
  locale: 'pt',
  meta: {
    homeTitle: 'Douglas Floriano, desenvolvedor full stack',
    homeDescription: 'Sou o Douglas Floriano Costa, desenvolvedor sênior full stack na IB System, de Itirapuã (SP), e nas horas vagas toco a DFC Tech Solutions. Minha trajetória, como trabalho, os projetos que construí e como falar comigo.',
    caseTitle: (name) => `${name}: estudo de caso · Douglas Floriano`,
    caseDescription: (_name, tagline) => `${tagline} Estudo de caso: contexto, meu papel, requisitos, decisões de arquitetura, IA e resultados.`,
    ogImageAlt: 'Douglas Floriano, desenvolvedor full stack',
    jobTitle: 'Desenvolvedor sênior full stack na IB System e fundador da DFC Tech Solutions',
    notFoundTitle: 'Página não encontrada',
    notFoundText: 'Esse endereço não existe ou mudou de lugar.',
    notFoundBack: 'Voltar ao início',
  },
  langSwitch: { label: 'Read in English', short: 'EN' },
  nav: {
    links: [
      { id: 'sobre', label: 'Sobre' },
      { id: 'agora', label: 'Agora' },
      { id: 'jeito', label: 'Como trabalho' },
      { id: 'projetos', label: 'Projetos' },
      { id: 'trajetoria', label: 'Trajetória' },
      { id: 'contato', label: 'Contato' },
    ],
    cta: 'Fale comigo',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    home: 'Voltar ao início',
    sections: 'Seções',
    skip: 'Pular para o conteúdo',
  },
  hero: {
    hello: 'Oi, eu sou o',
    name: 'Douglas.',
    // PREENCHER: frase pessoal do Douglas (o que o move, em uma linha). Texto abaixo é provisório e neutro.
    intro: `Sou desenvolvedor full stack e moro em Itirapuã, no interior de São Paulo. Há ${yearsOfExperience()} anos, desde 2020, construo sistemas que pessoas usam todos os dias: do ERP de uma loteadora ao app do futebol de terça dos amigos.`,
    now: 'Meu trabalho principal é na IB System, onde hoje levo IA para dentro dos produtos. Nas horas vagas, cuido da DFC Tech Solutions, a minha empresa de software.',
    nowLink: 'O que ando fazendo',
    roles: [
      { tag: 'Trabalho principal', org: 'IB System', role: 'Desenvolvedor sênior full stack', note: 'Desde 2020. Hoje levando IA para dentro dos produtos.' },
      { tag: 'Nas horas vagas', org: 'DFC Tech Solutions', role: 'Minha empresa de software', note: 'Sistemas sob medida e produtos próprios.' },
    ],
    photoAlt: 'Douglas Floriano Costa',
    buttons: { cv: 'Currículo (PDF)', linkedin: 'LinkedIn', email: 'E-mail', github: 'GitHub' },
  },
  about: {
    title: 'Um pouco sobre mim',
    paragraphs: [
      // PREENCHER: como começou a programar (antes da faculdade? o que despertou o interesse?). Hoje o texto começa pela FATEC, que é fato confirmado.
      'Estudei Análise e Desenvolvimento de Sistemas na FATEC Franca, de 2019 a 2022. Em 2020, ainda no meio do curso, entrei como estagiário na IB System. Fui contratado em 2021 e sigo lá até hoje, agora como desenvolvedor sênior.',
      'Nesse tempo passei por quase todas as camadas de um sistema: banco de dados, API, painel web, app de celular, infraestrutura na AWS e deploy automatizado. Trabalhei em produtos de loteamento, ingressos, investimentos, restaurantes e academias, e cuidei de muita integração de pagamento e de WhatsApp.',
      'De 2025 para cá, boa parte do meu tempo vai para IA aplicada. Não trato IA como enfeite de tela: trato como mais um membro do time, que lê o pedido, entende o sistema e propõe a correção. Eu desenho os limites, escrevo os testes e decido o que vai para produção.',
      'Fora do expediente, continuo programando. Tenho ideias que eu mesmo desenho, programo, coloco no ar e mantenho. Algumas viraram produto, como o Domi Agenda e o MandaPedir; outras resolvem um problema meu ou dos amigos, como o app que dá nota para o futebol de terça e um transcritor que transforma MP3 em partitura e tablatura de violão.',
      // PREENCHER: algo de fora do código (família, hobbies, o que gosta de fazer no fim de semana), se o Douglas quiser contar.
    ],
    factsTitle: 'Em poucas linhas',
    facts: [
      { label: 'Nome', value: 'Douglas Floriano Costa' },
      { label: 'Onde moro', value: 'Itirapuã, interior de São Paulo' },
      { label: 'Formação', value: 'Análise e Desenvolvimento de Sistemas, FATEC Franca' },
      { label: 'Na área desde', value: `2020, há ${yearsOfExperience()} anos` },
      { label: 'Idiomas', value: 'Português e inglês intermediário' },
      { label: 'Trabalho', value: 'Remoto, com gente do Brasil e de fora' },
    ],
  },
  now: {
    title: 'Hoje: IB System no dia a dia, DFC nas horas vagas.',
    dfc: {
      body: 'Nas horas vagas, cuido da DFC Tech Solutions, a minha empresa de software. Por ela eu faço sistemas sob medida e cuido dos produtos próprios, como o Domi Agenda, a agenda online que salões já usam, e o MandaPedir, sistema para bar e restaurante. Produtos, serviços e orçamento ficam no site da empresa.',
      link: 'Conhecer a DFC Tech Solutions',
    },
    others: [
      {
        title: 'Na IB System',
        body: 'É o meu trabalho principal. Sigo como desenvolvedor sênior full stack nos produtos da empresa, como o Lotemobile e o IB Ticket. O foco agora é colocar agentes de IA dentro desses sistemas, com uma pessoa aprovando o que importa.',
      },
      {
        title: 'Por conta própria',
        body: 'Mantenho projetos que uso no dia a dia: o Racha de Terça, que roda toda semana, o zap-tarefas, que transforma pedidos do WhatsApp em correções revisadas, e um painel que mostra quanto cada automação gasta de IA.',
      },
    ],
  },
  principles: {
    title: 'Como penso e trabalho',
    intro: 'Coisas que repito em todo projeto, do sistema usado por várias empresas ao app do futebol de terça.',
    proofLabel: 'Na prática:',
    items: [
      {
        title: 'Entendo a operação antes de falar em tecnologia.',
        body: 'Converso com quem usa o sistema e, quando dá, acompanho o uso real: a portaria do evento, o caixa do restaurante, o financeiro da loteadora. Saio com o problema escrito em uma frase.',
        proof: 'O MandaPedir trocou 20 telas por quatro destinos depois que ficou claro que, no meio do movimento, ninguém achava nada.',
      },
      {
        title: 'Requisito que não dá para testar ainda não está pronto.',
        body: 'Transformo a conversa em requisitos com critério de aceite, separo o essencial do que pode esperar e valido antes de escrever código.',
        proof: 'Cada estudo de caso aqui embaixo lista os requisitos do projeto e como eles foram levantados.',
      },
      {
        title: 'Decisão grande fica por escrito.',
        body: 'O que muda a arquitetura vira um registro curto: contexto, opções, escolha e consequência. Quem chega depois entende o porquê sem depender de mim.',
        proof: 'O IB Dispatch tem mais de 50 decisões de arquitetura registradas.',
      },
      {
        title: 'Teste no que importa e no que já quebrou uma vez.',
        body: 'Regra de negócio tem teste. Em sistema com IA, meço também a taxa de acerto e o custo por tarefa. Se não sei medir, ainda não terminei.',
        proof: '470+ testes no IB Dispatch, 166 no zap-tarefas, 130 no Bolsa Quant e 94 no IB Core.',
      },
      {
        title: 'IA no time, com uma pessoa aprovando.',
        body: 'Agentes aceleram leitura de código, testes e tarefa repetitiva. Toda ação que grava dados, publica código ou fala com o cliente espera a aprovação de alguém, e todo código passa por revisão, inclusive o escrito por IA.',
        proof: 'No zap-tarefas o agente entrega diff, testes rodados e resposta sugerida. Nada sai sem o meu clique.',
      },
      {
        title: 'Deploy automatizado e olho nos primeiros dias.',
        body: 'Pipeline publicando contêineres, com volta rápida para a versão anterior. Depois do lançamento acompanho o uso de perto, porque é ali que aparecem as melhores melhorias.',
        proof: 'No IB Core, GitHub Actions com OIDC publica no ECS Fargate sem nenhuma chave de acesso guardada.',
      },
    ],
  },
  projects: {
    title: 'Coisas que construí',
    intro: 'Cada projeto abre um estudo de caso com contexto, o que foi meu, decisões de arquitetura, IA e telas reais.',
    groups: {
      own: {
        title: 'Por conta própria',
        intro: 'Ideias que eu desenho, programo, coloco no ar e mantenho. Algumas viraram produto, outras resolvem um problema meu ou dos amigos.',
      },
      ib: {
        title: 'Na IB System',
        intro: 'Produtos da empresa onde trabalho desde 2020. O meu papel varia de projeto para projeto, e cada estudo de caso diz exatamente o que foi meu.',
      },
    },
    seeCase: 'Ler o estudo de caso',
    usesAI: 'usa IA',
  },
  skills: {
    title: 'Com o que trabalho',
    intro: 'Escolho tecnologia pelo problema e pela equipe que vai manter depois. Quase tudo daqui roda hoje em algum dos projetos acima.',
    keywords: ['Laravel', 'PHP', 'React', 'React Native', 'TypeScript', 'Node.js', 'MySQL', 'AWS', 'CI/CD', 'LLMs', 'Agentes de IA', 'Tool calling', 'MCP', 'RAG', 'OpenAI / Anthropic'],
    groups: [
      { title: 'Backend', items: ['PHP 8 e Laravel 8 a 13', 'Node.js com Fastify, NestJS e Express', 'Python com FastAPI', 'Filas com Horizon e Redis', 'WebSocket, Reverb e SSE', 'PIX, Mercado Pago e Pagar.me'] },
      { title: 'Frontend e mobile', items: ['React 19 e TypeScript', 'Next.js', 'React Native e Expo', 'Tailwind CSS', 'Three.js e React Three Fiber', 'Kotlin com Jetpack Compose (POS)'] },
      { title: 'Inteligência artificial', items: ['Claude (API e Claude Code) e OpenAI SDK', 'Agentes com ferramentas restritas', 'MCP com OAuth 2.1', 'RAG com busca semântica (Qdrant)', 'Saída estruturada em JSON', 'Whisper, PyTorch, Demucs e CREPE'] },
      { title: 'Dados', items: ['MySQL e MariaDB', 'PostgreSQL', 'SQLite', 'MongoDB', 'Redis', 'Drizzle, Eloquent e SQLAlchemy'] },
      { title: 'Nuvem e entrega', items: ['AWS ECS Fargate, ECR e RDS', 'S3 e CloudFront', 'Docker e Compose', 'GitHub Actions', 'Vercel e Oracle Cloud', 'CloudWatch'] },
      { title: 'WhatsApp', items: ['Meta Cloud API oficial', 'Evolution API e Evolution GO', 'whatsapp-web.js e Baileys', 'Webhooks e templates', 'Chatbots com IA'] },
    ],
  },
  journey: {
    title: 'De estagiário a sênior.',
    entries: [
      {
        when: 'Hoje, nas horas vagas',
        title: 'Fundador da DFC Tech Solutions',
        org: 'DFC Tech Solutions',
        body: 'Em paralelo ao trabalho na IB System, a minha empresa de software: sistemas sob medida e produtos próprios, como o Domi Agenda e o MandaPedir.',
        link: 'dfctech.com.br',
      },
      {
        when: '2025 até hoje',
        title: 'IA aplicada dentro dos produtos',
        org: 'IB System e projetos próprios',
        body: 'Levei agentes para o centro do trabalho: agentes especialistas no LoteIA, um servidor MCP que abre o Lotemobile para assistentes de IA, um sistema que transforma pedidos do WhatsApp em correções revisadas e uma central onde o Claude de cada dev abre pedidos para os outros.',
      },
      {
        when: '2021 até hoje',
        title: 'Desenvolvedor sênior full stack',
        org: 'IB System',
        body: 'Sustento e evoluo os produtos da empresa: Lotemobile, IB Ticket, HRT Invest, Token, IB3 Capital e IB Core. Banco, API, frontend, apps, infraestrutura na AWS e deploy automatizado, além das integrações de pagamento e de WhatsApp.',
      },
      {
        when: '2020 a 2021',
        title: 'Estágio em desenvolvimento',
        org: 'IB System',
        body: 'Entrei na IB System como estagiário e fui contratado em 2021.',
      },
      {
        when: '2019 a 2022',
        title: 'Análise e Desenvolvimento de Sistemas',
        org: 'FATEC Franca',
        body: 'Curso superior de tecnologia, com três anos de duração.',
      },
    ],
  },
  contact: {
    title: 'Vamos conversar?',
    text: 'Se você é recrutador, procura alguém para um projeto freela ou quer propor uma parceria, me escreve. Respondo em até um dia útil.',
    company: 'Precisa de um sistema para a sua empresa ou quer conhecer o Domi Agenda e o MandaPedir?',
    companyLink: 'Fale com a DFC Tech Solutions',
    email: 'Enviar e-mail',
    whatsapp: 'Chamar no WhatsApp',
    copied: 'E-mail copiado',
    copy: 'Copiar e-mail',
    cv: 'Currículo em PDF',
  },
  footer: {
    line: 'Douglas Floriano Costa, Itirapuã, São Paulo',
    founder: 'Fundador da',
  },
  case: {
    back: 'Voltar ao portfólio',
    prev: (name) => `Projeto anterior: ${name}`,
    next: (name) => `Próximo projeto: ${name}`,
    role: 'Meu papel',
    openSystem: 'Abrir o sistema',
    sections: {
      context: 'Contexto e problema',
      role: 'Meu papel',
      requirements: 'Requisitos',
      discovery: 'Como foram levantados',
      decisions: 'Decisões de arquitetura e trade-offs',
      tradeoff: 'Trade-off',
      ai: 'IA usada e limites de segurança',
      limits: 'Limites de segurança',
      noAI: 'Este produto não usa IA.',
      results: 'Resultados',
      stack: 'Stack',
    },
    shots: 'Telas reais',
    shotsCount: (n) => `${n} capturas`,
    zoom: (caption) => `Ampliar: ${caption}`,
    nextProject: 'Próximo projeto',
    seeCase: 'Ver o estudo de caso',
    logoAlt: (name) => `Logo do ${name}`,
  },
  lightbox: {
    label: (title) => `Telas de ${title}`,
    close: 'Fechar',
    prev: 'Tela anterior',
    next: 'Próxima tela',
    of: (i, n) => `${i} de ${n}`,
  },
  kinds: { ia: 'IA e agentes', saas: 'Produtos SaaS', comunidade: 'Comunidade e lazer' },
  orgs: { ib: 'IB System', own: 'Projeto próprio' },
  projectText,
}

export default pt
