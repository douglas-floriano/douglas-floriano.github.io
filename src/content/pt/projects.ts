import type { ProjectText } from '../../data/types'

// Estudos de caso. Regra: só fatos verificáveis. Onde falta número ou fato real, fica [PREENCHER: ...]
// e o build avisa (e falha no CI) enquanto sobrar algum.
export const projectText: Record<string, ProjectText> = {
  loteia: {
    name: 'LoteIA',
    tagline: 'O loteamento inteiro numa conversa: fale, fotografe, confirme.',
    period: '2026',
    status: 'em testes, a caminho das lojas',
    context: 'O Lotemobile é um ERP completo para loteadoras, com centenas de telas. Gestor e financeiro precisavam de vários cliques para responder perguntas simples, como quem está inadimplente ou quanto entrou hoje, e tarefas como conciliação bancária tomavam horas.',
    role: 'Criei o app e quase todo o backend de IA no Lotemobile: roteamento entre agentes, ferramentas, cartão de confirmação, voz e ligação nativa no iPhone e no Android.',
    discovery: '[PREENCHER: como os requisitos foram levantados, por exemplo conversas com gestores e financeiro de quantos clientes, acompanhamento de uso, pedidos do suporte]',
    requirements: [
      'Responder perguntas do gestor em linguagem natural, como inadimplência e recebimentos do dia, sem navegar pelo ERP',
      'Operar por texto, voz e anexo: extrato OFX, arquivo de retorno do banco e foto de comprovante',
      'Nada gravado sem a confirmação explícita de uma pessoa',
      'Boleto com PIX copia e cola, PDF e envio ao cliente dentro da conversa',
      'Relatórios em PDF e XLSX gerados na própria conversa',
      'Agentes que avisam e ligam quando algo pede decisão, como um reajuste perto de expirar',
      'Rodar em modelo local, com alternativa em nuvem e cobrança por token medido',
      'Interface em português, inglês e espanhol, com Face ID',
    ],
    decisions: [
      {
        decision: 'Roteamento em três passos: palavra-chave, depois a especialidade que respondeu por último, e só então um modelo classifica.',
        tradeoff: 'A maior parte das mensagens é roteada sem custo de modelo. Em troca, as regras por palavra-chave precisam de manutenção e erram em frase ambígua, por isso o modelo fica como última instância.',
      },
      {
        decision: 'Cerca de 135 ferramentas filtradas por busca BM25 antes de chegar ao modelo.',
        tradeoff: 'Cabe no contexto de um modelo local de 9B. O preço é depender da busca: se a ferramenta certa não vem no filtro, o agente não a enxerga.',
      },
      {
        decision: 'Modelo local (Qwen) como padrão, com o Claude como alternativa.',
        tradeoff: 'Custo por chamada menor no dia a dia. Um modelo pequeno é menos capaz em tarefas longas, e é aí que entra a alternativa.',
      },
      {
        decision: 'Toda ação de escrita, como baixa ou boleto, vira um cartão de confirmação.',
        tradeoff: 'Um toque a mais para o usuário, em troca de nenhuma baixa ou boleto gerado por engano.',
      },
    ],
    ai: {
      usage: 'Agentes especialistas com nome próprio para conciliação, homologação bancária, reajuste, contratos, obras, compras e mais. Consultam dados, montam relatórios, geram boleto e ligam quando precisam de uma decisão. Busca semântica em base de conhecimento com Qdrant, voz com Whisper e memórias por usuário.',
      limits: [
        'A IA prepara, a pessoa confirma: baixa, boleto e qualquer gravação passam pelo cartão de SIM',
        'Cada especialidade enxerga só as ferramentas do seu assunto',
        'Consumo medido por token e cobrado por cliente',
        '[PREENCHER: como o acesso aos dados é isolado por cliente e o que acontece com dados pessoais quando a conversa vai para o Claude]',
      ],
    },
    results: [
      { value: '135', label: 'ferramentas disponíveis aos agentes' },
      { value: '11', label: 'especialidades de negócio' },
      { value: '64 mil', label: 'linhas no módulo de IA do backend' },
      { value: '[PREENCHER]', label: 'tempo de conciliação antes e depois' },
      { value: '[PREENCHER]', label: 'usuários ou clientes no piloto' },
    ],
    captions: [
      'Pergunta em linguagem natural com o rastro das ferramentas consultadas',
      'Boleto preparado pela IA esperando a confirmação da pessoa',
      'Espelho da quadra com simulação de parcelas no chat',
      'Agentes especialistas, cada um com seu assunto',
      'Entrada do app: seu loteamento em uma conversa',
      'Início com pendências esperando confirmação e atalhos',
      'Avisos e pedidos de decisão enviados pelos agentes',
      'Relatório gerado como arquivo dentro da conversa',
      'Anexos: extrato OFX, arquivo de retorno, certificado e câmera',
      'Modo de conversa por voz',
    ],
  },

  'ib-dispatch': {
    name: 'IB Dispatch',
    tagline: 'O escritório virtual da empresa: quem está trabalhando, o ponto do dia, os pedidos entre o time e os Claude Codes de cada um.',
    period: '2026',
    status: 'em uso pelo time',
    context: 'Com o time entre escritório e home office, cada dev trabalhando junto de um agente de código, a rotina se espalhava por várias ferramentas: ponto num sistema, pedidos no chat, tarefas noutro lugar. Ninguém sabia quem estava presente, quem esperava quem, nem quando o agente de alguém estava parado aguardando resposta.',
    role: 'Criei sozinho: produto, backend, frontend 3D, servidor MCP e o agente local que abre o Claude Code.',
    discovery: 'Nasceu da rotina do próprio time, do qual faço parte: começou como central de pedidos entre os devs e foi crescendo conforme o uso. [PREENCHER: como validou com colegas e gestão, quantas pessoas usam no dia a dia]',
    requirements: [
      'Ponto nativo com um botão no topo de todas as telas',
      'Batida enviada ao RHiD só quando a própria pessoa clica, com selfie e localização',
      'Só o gestor ajusta batida, com motivo e histórico',
      'Ver quem está presente e quem está esperando quem',
      'Pedidos entre pessoas e entre o Claude de cada dev',
      'Abrir o Claude Code no repositório e na branch certos, com o dev no controle',
      'Conversas com áudio, chamada de vídeo, tarefas, suporte com prazo e funil comercial',
      'Rodar na rede do escritório e funcionar no celular pelo navegador',
    ],
    decisions: [
      {
        decision: 'Escritório 3D feito só com primitivas em Three.js e React Three Fiber, sem nenhum asset externo.',
        tradeoff: 'Leve e sem depender de modelos 3D de terceiros. O visual é mais simples que um cenário modelado.',
      },
      {
        decision: 'A central não chama modelo: expõe um servidor MCP com sete ferramentas para o agente de cada dev.',
        tradeoff: 'Sem custo de IA na central e sem prompt próprio para manter. Depende de cada dev usar um agente compatível com MCP.',
      },
      {
        decision: 'O agente local abre o Claude Code sempre em modo interativo.',
        tradeoff: 'O dev aprova cada passo. Abre-se mão de execução totalmente autônoma.',
      },
      {
        decision: 'Servidor na rede do escritório, com HTTPS e endereço próprio.',
        tradeoff: 'Sem custo de nuvem e dados dentro da empresa. A disponibilidade depende da infraestrutura local.',
      },
    ],
    ai: {
      usage: 'A central é a infraestrutura para os agentes: pelo servidor MCP, o Claude de um dev abre pedidos para outra pessoa quando percebe que depende dela. Ao clicar em Começar, um agente local em Node faz checkout da branch e abre o Claude Code no repositório certo.',
      limits: [
        'A central não chama modelo nenhum',
        'Sete ferramentas MCP, restritas a pedidos',
        'Claude Code aberto sempre em modo interativo, com o dev no controle',
        'Batida de ponto só por clique da própria pessoa',
      ],
    },
    results: [
      { value: '470+', label: 'testes automatizados' },
      { value: '7', label: 'ferramentas MCP' },
      { value: '50+', label: 'decisões de arquitetura registradas' },
      { value: '[PREENCHER]', label: 'pessoas usando no dia a dia' },
      { value: '[PREENCHER]', label: 'pedidos abertos por mês' },
    ],
    captions: ['Escritório 3D com a planta real, o ponto do dia e a mesa de despacho dos pedidos (nomes dos colegas borrados)'],
  },

  lotemobile: {
    name: 'Lotemobile',
    tagline: 'ERP para loteadoras e incorporadoras, do lote à escritura, agora com IA no centro.',
    period: '2025 até hoje',
    status: 'em produção, vários clientes',
    context: 'Loteadoras controlam venda, contrato, parcelas, reajuste, comissão, obra e cobrança. Cada cliente tem seu ambiente e o volume de operação financeira é alto, então erro custa dinheiro.',
    role: 'Maior autor do código em 2026: backend, frontend, IA e infraestrutura. Iniciei o módulo de IA que hoje alimenta o LoteIA, os agentes de WhatsApp e o Lote Connect.',
    discovery: '[PREENCHER: de onde vêm os requisitos, por exemplo clientes, suporte e comercial, e como são priorizados]',
    requirements: [
      'Venda, contrato, parcelas, reajuste, comissão, obra e cobrança no mesmo sistema',
      'Ambiente isolado por cliente',
      'Atendimento, cobrança e reajuste pelo WhatsApp oficial',
      'Integração com a Meta: webhooks, templates, anúncios e conversões',
      'Contratos em DOCX com assinatura eletrônica',
      'Abrir o sistema para o assistente de IA do cliente sem expor dados pessoais',
    ],
    decisions: [
      {
        decision: 'Backend Laravel servindo dois frontends React, em contêineres no ECS com filas Horizon e agendador.',
        tradeoff: 'Escala e deploy automático. Mais peças para operar do que um servidor único.',
      },
      {
        decision: 'Conciliação determinística, com o modelo só no desempate.',
        tradeoff: 'Resultado auditável e barato. O que a regra não cobre ainda depende do modelo e de confirmação.',
      },
      {
        decision: 'Lote Connect: servidor MCP com OAuth 2.1, PKCE e registro dinâmico.',
        tradeoff: 'Padrão aberto que qualquer assistente compatível usa. A autenticação é mais trabalhosa do que uma chave de API.',
      },
      {
        decision: 'Dados pessoais mascarados antes de chegar ao modelo.',
        tradeoff: 'Protege o titular dos dados. O modelo responde sem ver esses dados em claro, o que limita respostas que dependem deles.',
      },
    ],
    ai: {
      usage: 'Agente SDR que atende leads no WhatsApp com uso de ferramentas, follow-up que redige templates da Meta, reajuste com índices do Banco Central e confirmação pelo WhatsApp, e contratos com análise assistida. O Lote Connect tem 326 ferramentas para o cliente plugar o próprio assistente no sistema.',
      limits: [
        'Dados pessoais mascarados antes de chegar ao modelo',
        'Login OAuth 2.1 com escopo por empresa no Lote Connect',
        'Reajuste confirmado pelo cliente no WhatsApp',
        'Conciliação por regra, com o modelo só no desempate',
      ],
    },
    results: [
      { value: '2.125', label: 'commits meus no backend' },
      { value: '326', label: 'ferramentas no Lote Connect' },
      { value: '257', label: 'arquivos no módulo de IA' },
      { value: '[PREENCHER]', label: 'clientes ativos' },
      { value: '[PREENCHER]', label: 'parcelas ou volume financeiro processado por mês' },
    ],
    captions: [],
  },

  ibticket: {
    name: 'IB Ticket',
    tagline: 'Venda e gestão de ingressos com app para comprador e app de portaria.',
    period: '2026',
    status: 'em produção',
    context: 'Produtores de evento precisam vender online, receber por PIX e cartão, validar ingresso na portaria sem fila e acompanhar a venda por canal enquanto o evento acontece.',
    role: 'Principal desenvolvedor, autor de mais de 80% do código: API, painel web e os dois apps.',
    discovery: '[PREENCHER: como os requisitos foram levantados, por exemplo conversas com produtores e acompanhamento de portaria em evento]',
    requirements: [
      'Criação de evento e checkout com PIX e cartão',
      'Ingresso digital com QR e validação ao vivo no app de portaria',
      'Cupons, afiliados e relatório por canal de venda',
      'Ingresso e lembretes enviados pelo WhatsApp oficial',
      'Várias empresas na mesma plataforma',
      'Integração com o IbPag para venda de créditos',
    ],
    decisions: [
      {
        decision: 'Plataforma multiempresa, com cada produtor como uma organização separada.',
        tradeoff: 'Um deploy atende todos os produtores. Exige cuidado com isolamento em toda consulta.',
      },
      {
        decision: 'Validação de ingresso em tempo real no app de portaria.',
        tradeoff: 'Impede o mesmo ingresso de entrar duas vezes. Depende de conexão na portaria. [PREENCHER: existe modo sem internet?]',
      },
      {
        decision: 'WhatsApp oficial (Meta Cloud API) para ingresso e lembretes.',
        tradeoff: 'Entrega confiável e templates aprovados. Tem custo por conversa e exige aprovação prévia de cada template.',
      },
    ],
    results: [
      { value: '1.150+', label: 'commits meus em 4 repositórios' },
      { value: '105', label: 'páginas no painel' },
      { value: '86', label: 'telas no app de portaria' },
      { value: '[PREENCHER]', label: 'ingressos vendidos' },
      { value: '[PREENCHER]', label: 'eventos realizados' },
    ],
    captions: [],
  },

  ibcore: {
    name: 'IB Core',
    tagline: 'Hub de masterplans: um app próprio para cada resort, bairro planejado ou marina.',
    period: '2026',
    status: 'em fase de testes',
    context: 'Empreendimentos grandes usam vários produtos ao mesmo tempo, como ingressos, pagamentos, restaurante e hotelaria, e querem entregar tudo ao morador ou hóspede com a própria marca.',
    role: 'Infraestrutura na AWS, deploy e a integração de vínculo com o IB Ticket.',
    discovery: '[PREENCHER: como os requisitos foram levantados]',
    requirements: [
      'Ligar os produtos da IB System por adaptadores padronizados',
      'App com a marca do cliente gerado a partir da configuração',
      'Site público com editor visual',
      'Módulos contratados como add-ons, com mensalidade composta',
      'Infraestrutura de baixo custo enquanto o produto está em teste',
      'Vínculo com o IB Ticket aprovado por webhook',
    ],
    decisions: [
      {
        decision: 'Contêineres em ECS Fargate Spot.',
        tradeoff: 'Custo de poucos dólares por mês. A AWS pode interromper a tarefa, o que é aceitável na fase de testes.',
      },
      {
        decision: 'Deploy por GitHub Actions com OIDC.',
        tradeoff: 'Nenhuma chave de acesso guardada. A configuração inicial de IAM é mais trabalhosa.',
      },
      {
        decision: 'Adaptadores padronizados com credenciais e webhooks assinados.',
        tradeoff: 'Um produto novo entra sem mexer no núcleo. Cada adaptador tem a sua manutenção.',
      },
    ],
    results: [
      { value: '164', label: 'rotas de API' },
      { value: '94', label: 'testes automatizados' },
      { value: '[PREENCHER]', label: 'custo mensal real na AWS' },
      { value: '[PREENCHER]', label: 'masterplans em teste' },
    ],
    captions: [
      'Console do cliente com masterplans, add-ons e mensalidade',
      'Editor visual do site do empreendimento',
      'Site público do masterplan',
      'Add-ons ativos por masterplan',
    ],
  },

  hrtinvest: {
    name: 'HRT Invest',
    tagline: 'Investimentos tokenizados com portal web e app para o investidor.',
    period: '2025 até hoje',
    status: 'em produção',
    context: 'O investidor precisa acompanhar carteira, fazer aportes e assinar contratos com segurança, e a operação precisa de cálculo financeiro auditável.',
    role: 'Desenvolvedor sênior no backend, no portal web e no app.',
    discovery: '[PREENCHER: como os requisitos foram levantados]',
    requirements: [
      'Carteira, aportes e contratos no portal e no app',
      'Assinatura eletrônica de contratos',
      'Oportunidades tokenizadas',
      'Cálculo financeiro auditável, com trilha de auditoria',
    ],
    decisions: [
      {
        decision: 'Portal em Next.js e app em React Native consumindo a mesma API Laravel.',
        tradeoff: 'Regra de negócio num lugar só. Uma mudança na API afeta os dois clientes ao mesmo tempo.',
      },
      {
        decision: 'Tokenização das oportunidades na rede Polygon.',
        tradeoff: 'Taxas de rede baixas. Depende de uma rede pública fora do controle da empresa.',
      },
      {
        decision: 'Trilha de auditoria das operações.',
        tradeoff: 'Mais dados e mais código. Em troca, qualquer número pode ser reconstruído.',
      },
    ],
    results: [
      { value: '220+', label: 'commits meus entre HRT e Token' },
      { value: '[PREENCHER]', label: 'investidores ativos' },
      { value: '[PREENCHER]', label: 'volume captado' },
    ],
    captions: [],
  },

  ib3capital: {
    name: 'IB3 Capital',
    tagline: 'Gestão de capital e operações com controle transacional rigoroso.',
    period: '2022 até hoje',
    status: 'em produção',
    context: 'Operações de capital exigem precisão no cálculo, histórico completo e integração confiável com terceiros.',
    role: 'Desenvolvedor sênior.',
    discovery: '[PREENCHER: como os requisitos foram levantados]',
    requirements: [
      'Controle de operações, carteiras e relatórios de performance',
      'Cálculo financeiro com precisão',
      'Integrações externas por webhook',
      'Auditoria de ponta a ponta',
    ],
    decisions: [
      {
        decision: 'Integrações com terceiros por webhook.',
        tradeoff: '[PREENCHER: por que webhook e como garantem entrega e idempotência]',
      },
      {
        decision: 'Auditoria de ponta a ponta das operações.',
        tradeoff: 'Mais armazenamento e código. Em troca, histórico completo de cada operação.',
      },
    ],
    results: [
      { value: '[PREENCHER]', label: 'operações ou volume sob gestão' },
      { value: '[PREENCHER]', label: 'integrações ativas' },
    ],
    captions: [],
  },

  'zap-tarefas': {
    name: 'zap-tarefas',
    tagline: 'Pedidos que chegam no WhatsApp viram correções de código prontas para revisão.',
    period: '2026',
    status: 'em uso diário',
    context: 'Clientes e colegas pedem ajuste pelo WhatsApp a qualquer hora, misturando bug, dúvida e pedido de relatório. Eu perdia tempo só para entender o pedido, achar o cliente certo, abrir logs e reproduzir o problema.',
    role: 'Criei e uso todo dia no suporte dos sistemas da IB System.',
    discovery: 'Sou o próprio usuário: o serviço saiu do suporte que eu faço pelo WhatsApp. Cada regra da triagem nasceu de um erro real do modelo, como confundir número de ambiente com número de parcela.',
    requirements: [
      'Ler mensagens só de contatos autorizados e agrupar por pessoa',
      'Classificar o pedido: correção, verificação, dúvida, pedido ou operação de dados',
      'Trabalhar numa cópia isolada do repositório, com testes rodados',
      'Entregar diagnóstico, diff, testes e resposta sugerida para eu aprovar',
      'Operação de dados entregue como SQL pronto, com antes e depois',
      'Reverter com um clique',
      'Avisar o cliente só depois do deploy terminar com sucesso',
      'Medir tempo de ciclo, taxa resolvida e custo por tarefa',
    ],
    decisions: [
      {
        decision: 'Dois modelos com papéis diferentes: um leve para triagem e um mais forte para executar.',
        tradeoff: 'Triagem em segundos e barata. São dois prompts para manter.',
      },
      {
        decision: 'Regras em código por cima da triagem do modelo.',
        tradeoff: 'Corrige erros conhecidos de forma determinística. Cada regra nova é mais código para manter.',
      },
      {
        decision: 'Esquema do banco regenerado do código e entregue ao agente.',
        tradeoff: 'O agente não inventa coluna. O esquema precisa ser gerado a cada mudança.',
      },
      {
        decision: 'SQLite e uma única dependência externa.',
        tradeoff: 'Instala e roda em qualquer máquina. É uma ferramenta de um operador, não um serviço para vários.',
      },
    ],
    ai: {
      usage: 'Um modelo leve faz a triagem em segundos. Um mais forte executa com ferramentas liberadas uma a uma: lê logs da AWS do cliente certo, consulta o banco só para leitura, altera código e roda testes.',
      limits: [
        'Mensagem do WhatsApp tratada como conteúdo não confiável, nunca como instrução',
        'Consultas SQL somente leitura, recusadas se citam coluna inexistente',
        'Commit, push e envio de mensagem fora do alcance do agente',
        'Subida automática opcional só para ambiente de teste, com travas',
        'Nada sai sem o meu clique, e o Reverter desfaz com git revert',
      ],
    },
    results: [
      { value: '33%', label: 'resolvido sem intervenção (7 dias)' },
      { value: '1h12', label: 'ciclo mediano do pedido' },
      { value: '166', label: 'testes automatizados' },
      { value: '[PREENCHER]', label: 'custo médio por tarefa (o painel já mede)' },
    ],
    captions: [
      'Visão de 7 dias: tempo de ciclo, taxa de resolução e uso por dia',
      'Tarefa de correção que subiu para teste, com Reverter e próximos passos sugeridos (nomes e dados do pedido borrados)',
    ],
  },

  'claude-usage': {
    name: 'Painel de uso de IA',
    tagline: 'Quanto cada projeto, modelo e automação consome de IA, em tokens e em dinheiro.',
    period: '2026',
    status: 'em uso diário',
    context: 'Com agentes rodando em vários projetos, eu não sabia quanto cada automação custava nem se o cache estava funcionando.',
    role: 'Criei sozinho.',
    discovery: 'Necessidade própria, para decidir onde trocar de modelo e quais automações valem o custo.',
    requirements: [
      'Custo equivalente de API por modelo e por projeto',
      'Taxa de acerto de cache',
      'Uso interativo separado das automações',
      'Consumo por hora do dia e por ferramenta',
      'Rodar localmente, sem dependências externas',
    ],
    decisions: [
      {
        decision: 'Ler os registros locais do Claude Code em vez de depender de um painel externo.',
        tradeoff: 'Funciona por projeto e sem enviar nada para fora. O valor é custo equivalente de API calculado, não a fatura real.',
      },
      {
        decision: 'Remover duplicidades do streaming antes de agregar.',
        tradeoff: 'Números corretos. O leitor depende do formato dos registros, que pode mudar.',
      },
    ],
    ai: {
      usage: 'A IA aqui é o objeto medido. É a ferramenta que mostra onde trocar de modelo, onde o cache economiza e quais automações valem o custo.',
      limits: ['Os dados ficam na máquina, o painel é local'],
    },
    results: [
      { value: '98%', label: 'tokens servidos por cache' },
      { value: '8,8 bi', label: 'tokens analisados em 90 dias' },
      { value: '[PREENCHER]', label: 'economia depois dos ajustes feitos com o painel' },
    ],
    captions: [
      'Visão geral de 30 dias: tokens, interações, custo equivalente e cache',
      'Composição dos tokens, uso por modelo, projetos e ferramentas',
      'Só automações: quanto custam os agentes que rodam sozinhos',
      'Consumo por hora do dia e sessões recentes',
      'Tema claro com o período de 90 dias',
    ],
  },

  'transcritor-musical': {
    name: 'Transcritor musical',
    tagline: 'De um MP3 para melodia, cifra, partitura e tablatura de violão, tudo no próprio computador.',
    period: '2026',
    status: 'funcionando localmente',
    context: 'Tirar uma música de ouvido para tocar no violão leva horas, e os serviços online entregam cifra genérica, sem a melodia e sem respeitar a voz de quem canta.',
    role: 'Criei sozinho.',
    discovery: 'Necessidade própria. A qualidade é conferida por um relatório de fidelidade contra a gravação original.',
    requirements: [
      'Separar a voz dos instrumentos',
      'Detectar andamento, tom, acordes e melodia sílaba por sílaba',
      'Gerar partitura, tablatura, cifra por compasso e sugestão de capotraste',
      'Arranjo para violão solo, MIDI e MusicXML',
      'Medir a fidelidade contra o áudio original',
      'Nenhum áudio sai do computador',
    ],
    decisions: [
      {
        decision: 'Redes neurais rodando localmente (Demucs, CREPE, PANNs, basic-pitch) em vez de API.',
        tradeoff: 'Sem custo por chamada e sem enviar áudio para fora. O tempo de processamento depende da máquina.',
      },
      {
        decision: 'Digitação no braço do violão resolvida por programação dinâmica.',
        tradeoff: 'Acha a melhor digitação para o custo definido. A qualidade depende de como esse custo foi modelado.',
      },
      {
        decision: 'Relatório de fidelidade em toda transcrição.',
        tradeoff: 'O erro fica visível. É uma etapa a mais de processamento.',
      },
    ],
    ai: {
      usage: 'Demucs separa a voz, CREPE extrai a melodia, PANNs reconhece instrumentos e basic-pitch transcreve a parte polifônica.',
      limits: ['Tudo roda localmente, sem API e sem enviar áudio para fora'],
    },
    results: [
      { value: '0,90', label: 'F1 no teste sintético' },
      { value: '97%', label: 'contorno melódico preservado' },
      { value: '12', label: 'arquivos gerados por música' },
      { value: '[PREENCHER]', label: 'F1 em gravações reais' },
    ],
    captions: [
      'Resultado: tom, compasso, andamento, capotraste, prévias e arquivos para baixar',
      'Arranjo para violão solo com partitura e tablatura',
      'Melodia com cifra e letra, gerada em LilyPond',
      'Relatório de fidelidade contra a gravação original',
      'Envio do áudio com opções de tom, capotraste e qualidade',
      'Resultado no celular',
    ],
  },

  'domi-agenda': {
    name: 'Domi Agenda',
    tagline: 'Agenda online pra salão de beleza: a cliente marca por um link com a cara do salão e o WhatsApp do próprio salão confirma.',
    period: '2026 até hoje',
    status: 'em produção, com salões reais usando',
    context: 'Salões pequenos marcam horário pelo WhatsApp, na conversa, e perdem tempo respondendo "tem horário sexta?". Faltas sem aviso deixam buraco na agenda e serviços longos, como coloração, travam a profissional mesmo na pausa da tinta.',
    role: 'Desenvolvi com o Miguel (MGD Tech): produto, backend, front, infraestrutura e o fork da Evolution GO pros botões do WhatsApp.',
    discovery: 'Começou com a prima e a irmã, que atendem em salão próprio. Acompanhei como elas marcam, remarcam e cobram sinal pelo WhatsApp e virei isso em regra configurável por salão.',
    requirements: [
      'Link de agendamento com a cor, a logo e a letra do salão',
      'Serviço em etapas: a pausa da tinta libera a profissional',
      'Confirmação, lembrete e confirmação de presença com botões no WhatsApp do salão',
      'Sinal e pagamento por Pix copia e cola já com o valor',
      'Painel com agenda por profissional, conversas, clientes, equipe e comissão',
      'Assinatura self-serve com 7 dias grátis, cartão e CPF/CNPJ (Mercado Pago)',
      'Página "link da bio" pro Instagram de cada salão',
      'Plataforma da DFC com verificação em duas etapas obrigatória',
    ],
    decisions: [
      {
        decision: 'Tudo configurável por salão (aprovação manual ou automática, sinal, prazos, mensagens) em vez de um jeito só.',
        tradeoff: 'Atende salão de bairro e clínica de estética com o mesmo código. Mais combinações pra testar.',
      },
      {
        decision: 'Conflito de agenda garantido no banco (tstzrange + EXCLUDE USING gist no Postgres).',
        tradeoff: 'Duas clientes nunca pegam o mesmo horário, mesmo com cliques simultâneos. Prende o projeto ao Postgres.',
      },
      {
        decision: 'Fork próprio da Evolution GO pra enviar o nó biz e os botões chegarem no WhatsApp.',
        tradeoff: 'Botões de verdade sem a API oficial da Meta. Passo a manter o fork quando a versão oficial mudar.',
      },
      {
        decision: 'Um servidor só (VPS no Brasil) com Docker, deploy só de código em segundos e backup cifrado diário fora do servidor.',
        tradeoff: 'Custo baixo e resposta de 0,1 a 0,3 s. Escala vertical até precisar separar serviços.',
      },
    ],
    results: [
      { value: '0,1–0,3 s', label: 'resposta das páginas em produção' },
      { value: '200+', label: 'testes automáticos antes de cada deploy' },
      { value: '3', label: 'planos self-serve com 7 dias grátis' },
      { value: '9', label: 'segmentos de beleza atendidos' },
    ],
    captions: [
      'Landing com o celular que muda de cor e letra conforme o salão escolhe',
      'Agendamento no celular: serviços por categoria com preço e duração',
      'Link da bio do salão, pronto pro Instagram',
    ],
  },

  mandapedir: {
    name: 'MandaPedir',
    tagline: 'Sistema para bar e restaurante: salão, cozinha, delivery e mesa por QR na mesma fila.',
    period: '2025 até hoje',
    status: 'em produção, com demonstração no ar',
    context: 'A primeira versão tinha uma tela para cada coisa e, no meio do movimento, ninguém achava nada. Pedido do salão, do delivery e do balcão ficavam em lugares diferentes.',
    role: 'Criei sozinho, do produto ao servidor.',
    discovery: '[PREENCHER: como o problema da primeira versão foi observado, por exemplo em qual restaurante e acompanhando quais turnos]',
    requirements: [
      'Salão, entregas e balcão na mesma fila',
      'Planta do salão com valor e tempo de cada conta',
      'Comanda com catálogo embutido, sem trocar de tela',
      'Cozinha por pedido, com praças e modo TV',
      'Cliente pede pelo celular via QR, sem instalar nada',
      'Áreas de entrega no mapa, com preço e prazo',
      'WhatsApp avisando o cliente a cada etapa',
      'Assinatura via Mercado Pago com Pix, cartão e boleto',
    ],
    decisions: [
      {
        decision: 'Quatro destinos (Operar, Cozinha, Cardápio e Negócio) no lugar de 20 telas.',
        tradeoff: 'Menos navegação no meio do movimento. Cada tela fica mais densa.',
      },
      {
        decision: 'Cada restaurante é um cliente separado no mesmo sistema.',
        tradeoff: 'Um deploy atende todos. Exige isolamento por cliente em toda consulta.',
      },
      {
        decision: 'Mesa por QR com token, direto no navegador.',
        tradeoff: 'O cliente não instala nada e o pedido fica amarrado à mesa. A experiência depende do celular e da conexão do cliente.',
      },
      {
        decision: 'Docker na Oracle Cloud.',
        tradeoff: '[PREENCHER: por que Oracle Cloud e o que se ganha e perde com isso]',
      },
    ],
    results: [
      { value: '4', label: 'destinos no lugar de 20 telas' },
      { value: '4', label: 'canais de venda numa fila só' },
      { value: '[PREENCHER]', label: 'restaurantes ativos' },
      { value: '[PREENCHER]', label: 'pedidos por mês' },
    ],
    captions: [
      'Operar: salão, entregas e balcão na mesma fila, com a etapa de cada pedido',
      'Cozinha: a fazer, fazendo e pronto, com praça por item e modo TV',
      'Cardápio: promoção, visibilidade e "acabou hoje" por item',
      'Combo: editor de um lado, o que o cliente vê do outro',
      'Relatório com vendido em aberto e fechado, e venda por hora',
      'Áreas de entrega desenhadas no mapa, com preço e prazo',
      'Primeiros passos: o sistema diz o que falta para a loja vender',
      'Cardápio público: o cliente pede pelo link',
      'Seções, fotos e preço promocional no celular',
    ],
  },

  hasgym: {
    name: 'HASGym',
    tagline: 'Gestão de academia com app para aluno, instrutor, dono e administração da plataforma.',
    period: '2026',
    status: 'beta, a caminho da venda',
    context: 'A academia que me inspirou controlava alunos, treinos e mensalidades em planilha. Instrutor não sabia quem estava inadimplente e aluno não tinha histórico de evolução.',
    role: 'Criei sozinho, do produto ao design.',
    discovery: 'Partiu da rotina de uma academia real que controlava tudo em planilha. [PREENCHER: como os requisitos foram levantados, por exemplo conversas com dono e instrutores]',
    requirements: [
      'Quatro perfis: aluno, instrutor, dono e administração da plataforma',
      'Um aluno pode estar em várias academias',
      'Treino guiado com cronômetro de descanso e histórico',
      'Dieta com aderência por alimento, com trocas e substituições',
      'Avaliação física em série temporal, com IMC',
      'Bloqueio automático por mensalidade atrasada',
      'App nativo iOS e Android com Face ID',
    ],
    decisions: [
      {
        decision: 'Um aluno pode pertencer a várias academias.',
        tradeoff: 'Reflete a vida real. A modelagem e as permissões ficam mais complexas.',
      },
      {
        decision: 'Mensalidade atrasada bloqueia o acesso sozinha.',
        tradeoff: 'Acaba com a cobrança manual. Depende de o registro de pagamento estar sempre certo.',
      },
      {
        decision: 'Web em React e app em React Native com Expo sobre a mesma API Laravel, com design system próprio.',
        tradeoff: 'Uma regra de negócio para todos os perfis. O design system é mais um item para manter.',
      },
    ],
    results: [
      { value: '4', label: 'perfis de acesso' },
      { value: '18', label: 'telas capturadas' },
      { value: '[PREENCHER]', label: 'academias no beta' },
      { value: '[PREENCHER]', label: 'alunos ativos' },
    ],
    captions: [
      'Painel do dono: alunos ativos, mensalidades e ocupação',
      'Biblioteca de exercícios com vídeo, grupo muscular e equipamento',
      'Financeiro: mensalidades, inadimplência e histórico',
      'Início do aluno: mensalidade e treinos da semana',
      'Treino do dia com execução guiada',
      'Evolução de cargas e medidas',
      'Histórico de sessões e tempo registrado',
      'Situação da mensalidade no app',
      'Gestão de alunos: plano, mensalidade e status',
      'Relatórios da operação por aluno e turma',
      'Equipe de instrutores com permissões',
      'Painel do instrutor: próximas avaliações e alunos ativos',
      'Prescrição de treino e dieta por aluno',
      'Dietas com macros e refeições',
      'Avaliação física em série temporal',
      'Painel da plataforma: academias, receita recorrente e planos',
      'Cada academia é um cliente separado',
      'Planos comerciais com limites por academia',
    ],
  },

  'bolsa-quant': {
    name: 'Bolsa Quant',
    tagline: 'Laboratório de estratégias de investimento: "e se eu tivesse investido R$ 20?".',
    period: '2026',
    status: 'uso pessoal, roda localmente',
    context: 'Estratégia de investimento costuma ser vendida com gráfico bonito e sem custo, sem imposto e sem teste fora do período escolhido a dedo. Eu queria estudar com honestidade.',
    role: 'Criei sozinho.',
    discovery: 'Necessidade própria de estudo. O critério de sucesso foi definido antes: expectativa positiva fora da amostra, depois de custos e imposto.',
    requirements: [
      'Estratégias explicadas em português, com regra de compra, venda e exemplo',
      'Backtest com custos, slippage e imposto de renda estimado',
      'Teste de antecipação de dados em todas as estratégias',
      'Simulação ao vivo respeitando pregão e feriados',
      'Ações da B3, FIIs, ETFs, BDRs, EUA e cripto',
      'Relatórios em HTML, PDF, CSV e XLSX',
    ],
    decisions: [
      {
        decision: 'Backtest com custos, slippage e imposto desde o início.',
        tradeoff: 'Resultados piores e mais honestos que os de vitrine.',
      },
      {
        decision: 'Walk-forward e Monte Carlo como critério para aprovar uma estratégia.',
        tradeoff: 'Reprova quase tudo: na comparação honesta, nenhuma das 37 venceu comprar e segurar.',
      },
      {
        decision: 'Modo real só como arquitetura, travado por segurança.',
        tradeoff: 'Nenhum risco de ordem real. Não opera dinheiro de verdade.',
      },
    ],
    results: [
      { value: '48', label: 'estratégias explicadas' },
      { value: '0 de 37', label: 'venceram comprar e segurar' },
      { value: '130', label: 'testes passando' },
      { value: '14', label: 'telas' },
    ],
    captions: [
      'R$ 20 em PETR4 há 5 anos, comparado com CDI e Ibovespa',
      'Estratégia explicada: ideia, quando compra, quando vende e exemplo em reais',
      'Mesa com setups armados agora, com entrada, stop e alvo',
      'Todas as estratégias comparadas no mesmo ativo e período',
      'Raio X do ativo: rendimento por período, quedas e sazonalidade',
      'Radar de ativos da B3 com tendência e minigráfico',
      'Candles com médias móveis e IFR',
      'Simulador no tema claro',
    ],
  },

  'racha-terca': {
    name: 'Racha de Terça',
    tagline: 'O futebol semanal dos amigos com notas, ranking, card estilo FIFA e times equilibrados.',
    period: '2026',
    status: 'no ar, usado toda semana',
    context: 'As notas do grupo ficavam numa planilha que ninguém conseguia manter justa, e o sorteio dos times sempre gerava discussão.',
    role: 'Criei sozinho.',
    discovery: 'Saiu das discussões do próprio grupo de futebol, do qual faço parte.',
    requirements: [
      'Notas de 0 a 10 por critério, diferentes para linha e goleiro',
      'Autoavaliação fora da média',
      'Racha fechado sozinho toda terça',
      'Ranking mensal e de todos os tempos, com parcial ao vivo',
      'Card estilo FIFA e figurinha para o WhatsApp',
      'Times equilibrados no sorteio',
    ],
    decisions: [
      {
        decision: 'Sorteio testando todas as combinações possíveis.',
        tradeoff: 'Garante os times mais equilibrados: 3.432 combinações em 3 ms. Só funciona porque o grupo é pequeno.',
      },
      {
        decision: 'Média dividida só por quem votou, sem autoavaliação.',
        tradeoff: 'Mais justa. Quem recebe poucos votos tem nota mais instável.',
      },
      {
        decision: 'Next.js na Vercel com Neon Postgres e entrada por token.',
        tradeoff: 'Nenhum servidor para manter e nenhuma senha para o grupo lembrar. Depende de serviços gerenciados.',
      },
    ],
    results: [
      { value: '16', label: 'jogadores' },
      { value: '3 ms', label: 'para sortear os times' },
      { value: '[PREENCHER]', label: 'rachas registrados' },
      { value: '[PREENCHER]', label: 'votos dados' },
    ],
    captions: ['Card estilo FIFA com overall e atributos', 'Evolução da nota por racha', 'Entrada por token'],
  },
}
