import type { ProjectText } from '../../data/types'

// Case studies. Rule: verifiable facts only. Where a number or real fact is missing, it stays [PREENCHER: ...]
// and the build warns (and fails in CI) while any remain.
export const projectText: Record<string, ProjectText> = {
  loteia: {
    name: 'LoteIA',
    tagline: 'The whole land subdivision in one conversation: speak, take a photo, confirm.',
    period: '2026',
    status: 'in testing, heading to the stores',
    context: 'Lotemobile is a complete ERP for land developers, with hundreds of screens. Managers and finance staff needed many clicks to answer simple questions, such as who is overdue or how much came in today, and tasks like bank reconciliation took hours.',
    role: 'I built the app and almost all of the AI backend in Lotemobile: routing between agents, tools, the confirmation card, voice, and native calling on iPhone and Android.',
    discovery: '[PREENCHER: how the requirements were gathered, for example conversations with managers and finance staff at how many clients, usage observation, support requests]',
    requirements: [
      'Answer the manager\'s questions in natural language, such as delinquency and today\'s receipts, without navigating the ERP',
      'Work by text, voice, and attachment: OFX statement, bank return file, and photo of a payment receipt',
      'Nothing saved without explicit confirmation from a person',
      'Boleto (Brazilian bank slip) with PIX copy and paste, PDF, and delivery to the customer inside the conversation',
      'PDF and XLSX reports generated in the conversation itself',
      'Agents that notify and call when something needs a decision, such as a price adjustment about to expire',
      'Run on a local model, with a cloud alternative and billing by measured token',
      'Interface in Portuguese, English, and Spanish, with Face ID',
    ],
    decisions: [
      {
        decision: 'Routing in three steps: keyword, then the specialty that answered last, and only then a model classifies.',
        tradeoff: 'Most messages are routed with no model cost. In return, the keyword rules need maintenance and fail on ambiguous sentences, so the model stays as the last resort.',
      },
      {
        decision: 'About 135 tools filtered by BM25 search before reaching the model.',
        tradeoff: 'Fits in the context of a local 9B model. The price is depending on the search: if the right tool does not come through the filter, the agent cannot see it.',
      },
      {
        decision: 'Local model (Qwen) as the default, with Claude as the alternative.',
        tradeoff: 'Lower cost per call day to day. A small model is less capable on long tasks, and that is where the alternative comes in.',
      },
      {
        decision: 'Every write action, such as a payment posting or boleto, becomes a confirmation card.',
        tradeoff: 'One more tap for the user, in exchange for no posting or boleto created by mistake.',
      },
    ],
    ai: {
      usage: 'Specialist agents with their own names for reconciliation, bank certification, price adjustment, contracts, construction, purchasing, and more. They query data, build reports, generate boletos, and call when they need a decision. Semantic search over a knowledge base with Qdrant, voice with Whisper, and per-user memories.',
      limits: [
        'AI prepares, the person confirms: payment posting, boleto, and any write go through the YES card',
        'Each specialty sees only the tools for its subject',
        'Usage measured per token and billed per client',
        '[PREENCHER: how data access is isolated per client and what happens to personal data when the conversation goes to Claude]',
      ],
    },
    results: [
      { value: '135', label: 'tools available to the agents' },
      { value: '11', label: 'business specialties' },
      { value: '64k', label: 'lines in the backend AI module' },
      { value: '[PREENCHER]', label: 'reconciliation time before and after' },
      { value: '[PREENCHER]', label: 'users or clients in the pilot' },
    ],
    captions: [
      'Natural-language question with the trail of tools queried',
      'Boleto prepared by the AI waiting for the person\'s confirmation',
      'Block map with installment simulation in the chat',
      'Specialist agents, each with its own subject',
      'App entry: your land subdivision in one conversation',
      'Home with pending items awaiting confirmation and shortcuts',
      'Alerts and decision requests sent by the agents',
      'Report generated as a file inside the conversation',
      'Attachments: OFX statement, return file, certificate, and camera',
      'Voice conversation mode',
    ],
  },

  'ib-dispatch': {
    name: 'IB Dispatch',
    tagline: 'The company\'s virtual office: who is working, the day\'s time clock, and the requests between the team and each person\'s Claude Code.',
    period: '2026',
    status: 'in use by the team',
    context: 'With the team split between office and home, and each dev working alongside a coding agent, the routine was scattered across several tools: time clock in one system, requests in chat, tasks somewhere else. No one knew who was present, who was waiting on whom, or when someone\'s agent was idle waiting for an answer.',
    role: 'I built it alone: product, backend, 3D frontend, MCP server, and the local agent that opens Claude Code.',
    discovery: 'It came out of the team\'s own routine, and I am part of that team: it started as a request center between the devs and grew with use. [PREENCHER: how it was validated with colleagues and management, how many people use it day to day]',
    requirements: [
      'Native time clock with a button at the top of every screen',
      'Clock-in sent to RHiD only when the person clicks, with a selfie and location',
      'Only the manager adjusts a clock-in, with a reason and history',
      'See who is present and who is waiting on whom',
      'Requests between people and between each dev\'s Claude',
      'Open Claude Code in the right repository and branch, with the dev in control',
      'Conversations with audio, video calls, tasks, support with deadlines, and a sales funnel',
      'Run on the office network and work on mobile through the browser',
    ],
    decisions: [
      {
        decision: '3D office built only from primitives in Three.js and React Three Fiber, with no external assets.',
        tradeoff: 'Lightweight and with no dependence on third-party 3D models. The look is simpler than a modeled scene.',
      },
      {
        decision: 'The hub does not call a model: it exposes an MCP server with seven tools for each dev\'s agent.',
        tradeoff: 'No AI cost on the hub and no prompt of its own to maintain. It depends on each dev using an MCP-compatible agent.',
      },
      {
        decision: 'The local agent always opens Claude Code in interactive mode.',
        tradeoff: 'The dev approves each step. Fully autonomous execution is given up.',
      },
      {
        decision: 'Server on the office network, with HTTPS and its own address.',
        tradeoff: 'No cloud cost and data stays inside the company. Availability depends on the local infrastructure.',
      },
    ],
    ai: {
      usage: 'The hub is the infrastructure for the agents: through the MCP server, a dev\'s Claude opens requests for another person when it notices it depends on them. When the dev clicks Start, a local Node agent checks out the branch and opens Claude Code in the right repository.',
      limits: [
        'The hub calls no model at all',
        'Seven MCP tools, restricted to requests',
        'Claude Code always opened in interactive mode, with the dev in control',
        'Clock-in only by the person\'s own click',
      ],
    },
    results: [
      { value: '470+', label: 'automated tests' },
      { value: '7', label: 'MCP tools' },
      { value: '50+', label: 'architecture decisions recorded' },
      { value: '[PREENCHER]', label: 'people using it day to day' },
      { value: '[PREENCHER]', label: 'requests opened per month' },
    ],
    captions: ['3D office with the real floor plan, the day\'s time clock, and the request dispatch desk (colleagues\' names blurred)'],
  },

  lotemobile: {
    name: 'Lotemobile',
    tagline: 'ERP for land developers and real estate developers, from lot to deed, now with AI at the center.',
    period: '2025 to present',
    status: 'in production, several clients',
    context: 'Land developers manage sales, contracts, installments, price adjustments, commissions, construction, and collections. Each client has its own environment and the volume of financial operations is high, so errors cost money.',
    role: 'Largest code author in 2026: backend, frontend, AI, and infrastructure. I started the AI module that now powers LoteIA, the WhatsApp agents, and Lote Connect.',
    discovery: '[PREENCHER: where the requirements come from, for example clients, support, and sales, and how they are prioritized]',
    requirements: [
      'Sales, contracts, installments, price adjustments, commissions, construction, and collections in the same system',
      'Environment isolated per client',
      'Customer service, collections, and price adjustments through official WhatsApp',
      'Meta integration: webhooks, templates, ads, and conversions',
      'DOCX contracts with electronic signature',
      'Open the system to the client\'s AI assistant without exposing personal data',
    ],
    decisions: [
      {
        decision: 'Laravel backend serving two React frontends, in containers on ECS with Horizon queues and a scheduler.',
        tradeoff: 'Scale and automatic deploys. More pieces to operate than a single server.',
      },
      {
        decision: 'Deterministic reconciliation, with the model only as a tiebreaker.',
        tradeoff: 'Auditable and cheap results. What the rules do not cover still depends on the model and on confirmation.',
      },
      {
        decision: 'Lote Connect: MCP server with OAuth 2.1, PKCE, and dynamic registration.',
        tradeoff: 'Open standard that any compatible assistant uses. Authentication is more work than an API key.',
      },
      {
        decision: 'Personal data masked before reaching the model.',
        tradeoff: 'Protects the data subject. The model answers without seeing that data in clear, which limits answers that depend on it.',
      },
    ],
    ai: {
      usage: 'SDR agent that handles leads on WhatsApp using tools, a follow-up that drafts Meta templates, price adjustment with Central Bank indexes and confirmation through WhatsApp, and contracts with assisted analysis. Lote Connect has 326 tools so the client can plug their own assistant into the system.',
      limits: [
        'Personal data masked before reaching the model',
        'OAuth 2.1 login with per-company scope in Lote Connect',
        'Price adjustment confirmed by the client on WhatsApp',
        'Reconciliation by rule, with the model only as a tiebreaker',
      ],
    },
    results: [
      { value: '2,125', label: 'my commits in the backend' },
      { value: '326', label: 'tools in Lote Connect' },
      { value: '257', label: 'files in the AI module' },
      { value: '[PREENCHER]', label: 'active clients' },
      { value: '[PREENCHER]', label: 'installments or financial volume processed per month' },
    ],
    captions: [],
  },

  ibticket: {
    name: 'IB Ticket',
    tagline: 'Ticket sales and management with a buyer app and a gate app.',
    period: '2026',
    status: 'in production',
    context: 'Event producers need to sell online, get paid by PIX and card, validate tickets at the gate without lines, and track sales by channel while the event is happening.',
    role: 'Lead developer, author of more than 80% of the code: API, web panel, and both apps.',
    discovery: '[PREENCHER: how the requirements were gathered, for example conversations with producers and observing the gate at an event]',
    requirements: [
      'Event creation and checkout with PIX and card',
      'Digital ticket with QR and live validation in the gate app',
      'Coupons, affiliates, and a report by sales channel',
      'Ticket and reminders sent through official WhatsApp',
      'Several companies on the same platform',
      'Integration with IbPag for selling credits',
    ],
    decisions: [
      {
        decision: 'Multi-company platform, with each producer as a separate organization.',
        tradeoff: 'One deploy serves all producers. It requires care with isolation in every query.',
      },
      {
        decision: 'Real-time ticket validation in the gate app.',
        tradeoff: 'Prevents the same ticket from getting in twice. Depends on a connection at the gate. [PREENCHER: is there an offline mode?]',
      },
      {
        decision: 'Official WhatsApp (Meta Cloud API) for tickets and reminders.',
        tradeoff: 'Reliable delivery and approved templates. It has a cost per conversation and requires prior approval of each template.',
      },
    ],
    results: [
      { value: '1,150+', label: 'my commits across 4 repositories' },
      { value: '105', label: 'pages in the panel' },
      { value: '86', label: 'screens in the gate app' },
      { value: '[PREENCHER]', label: 'tickets sold' },
      { value: '[PREENCHER]', label: 'events held' },
    ],
    captions: [],
  },

  ibcore: {
    name: 'IB Core',
    tagline: 'Masterplan hub: a dedicated app for each resort, planned neighborhood, or marina.',
    period: '2026',
    status: 'in testing phase',
    context: 'Large developments use several products at the same time, such as tickets, payments, restaurant, and hospitality, and want to deliver everything to the resident or guest under their own brand.',
    role: 'AWS infrastructure, deploy, and the linking integration with IB Ticket.',
    discovery: '[PREENCHER: how the requirements were gathered]',
    requirements: [
      'Connect the IB System products through standardized adapters',
      'App with the client\'s brand generated from configuration',
      'Public site with a visual editor',
      'Modules purchased as add-ons, with a composite monthly fee',
      'Low-cost infrastructure while the product is in testing',
      'Link with IB Ticket approved by webhook',
    ],
    decisions: [
      {
        decision: 'Containers on ECS Fargate Spot.',
        tradeoff: 'Cost of a few dollars per month. AWS can interrupt the task, which is acceptable in the testing phase.',
      },
      {
        decision: 'Deploy through GitHub Actions with OIDC.',
        tradeoff: 'No access key stored. The initial IAM setup is more work.',
      },
      {
        decision: 'Standardized adapters with credentials and signed webhooks.',
        tradeoff: 'A new product plugs in without touching the core. Each adapter has its own maintenance.',
      },
    ],
    results: [
      { value: '164', label: 'API routes' },
      { value: '94', label: 'automated tests' },
      { value: '[PREENCHER]', label: 'actual monthly AWS cost' },
      { value: '[PREENCHER]', label: 'masterplans in testing' },
    ],
    captions: [
      'Client console with masterplans, add-ons, and monthly fee',
      'Visual editor for the development\'s site',
      'Public masterplan site',
      'Active add-ons per masterplan',
    ],
  },

  hrtinvest: {
    name: 'HRT Invest',
    tagline: 'Tokenized investments with a web portal and an app for the investor.',
    period: '2025 to present',
    status: 'in production',
    context: 'Investors need to track their portfolio, make deposits, and sign contracts securely, and the operation needs auditable financial calculation.',
    role: 'Senior developer on the backend, the web portal, and the app.',
    discovery: '[PREENCHER: how the requirements were gathered]',
    requirements: [
      'Portfolio, deposits, and contracts in the portal and the app',
      'Electronic contract signing',
      'Tokenized opportunities',
      'Auditable financial calculation, with an audit trail',
    ],
    decisions: [
      {
        decision: 'Portal in Next.js and app in React Native consuming the same Laravel API.',
        tradeoff: 'Business rules in one place. A change in the API affects both clients at the same time.',
      },
      {
        decision: 'Tokenization of the opportunities on the Polygon network.',
        tradeoff: 'Low network fees. Depends on a public network outside the company\'s control.',
      },
      {
        decision: 'Audit trail of operations.',
        tradeoff: 'More data and more code. In return, any number can be reconstructed.',
      },
    ],
    results: [
      { value: '220+', label: 'my commits across HRT and Token' },
      { value: '[PREENCHER]', label: 'active investors' },
      { value: '[PREENCHER]', label: 'amount raised' },
    ],
    captions: [],
  },

  ib3capital: {
    name: 'IB3 Capital',
    tagline: 'Capital and operations management with strict transactional control.',
    period: '2022 to present',
    status: 'in production',
    context: 'Capital operations demand precise calculation, complete history, and reliable integration with third parties.',
    role: 'Senior developer.',
    discovery: '[PREENCHER: how the requirements were gathered]',
    requirements: [
      'Control of operations, portfolios, and performance reports',
      'Financial calculation with precision',
      'External integrations through webhooks',
      'End-to-end auditing',
    ],
    decisions: [
      {
        decision: 'Third-party integrations through webhooks.',
        tradeoff: '[PREENCHER: why webhooks and how delivery and idempotency are guaranteed]',
      },
      {
        decision: 'End-to-end auditing of operations.',
        tradeoff: 'More storage and code. In return, a complete history of each operation.',
      },
    ],
    results: [
      { value: '[PREENCHER]', label: 'operations or volume under management' },
      { value: '[PREENCHER]', label: 'active integrations' },
    ],
    captions: [],
  },

  'zap-tarefas': {
    name: 'zap-tarefas',
    tagline: 'Requests that arrive on WhatsApp become code fixes ready for review.',
    period: '2026',
    status: 'in daily use',
    context: 'Clients and colleagues ask for adjustments on WhatsApp at any hour, mixing bugs, questions, and report requests. I lost time just understanding the request, finding the right client, opening logs, and reproducing the problem.',
    role: 'I built it and use it every day for support on the IB System systems.',
    discovery: 'I am the user myself: the service came out of the support I do over WhatsApp. Each triage rule came from a real model mistake, such as confusing an environment number with an installment number.',
    requirements: [
      'Read messages only from authorized contacts and group them by person',
      'Classify the request: fix, check, question, request, or data operation',
      'Work on an isolated copy of the repository, with tests run',
      'Deliver diagnosis, diff, tests, and a suggested reply for me to approve',
      'Data operation delivered as ready-made SQL, with before and after',
      'Revert with one click',
      'Notify the client only after the deploy finishes successfully',
      'Measure cycle time, resolved rate, and cost per task',
    ],
    decisions: [
      {
        decision: 'Two models with different roles: a light one for triage and a stronger one to execute.',
        tradeoff: 'Triage in seconds and cheap. Two prompts to maintain.',
      },
      {
        decision: 'Rules in code on top of the model\'s triage.',
        tradeoff: 'Fixes known errors deterministically. Each new rule is more code to maintain.',
      },
      {
        decision: 'Database schema regenerated from the code and handed to the agent.',
        tradeoff: 'The agent does not invent columns. The schema has to be generated on every change.',
      },
      {
        decision: 'SQLite and a single external dependency.',
        tradeoff: 'Installs and runs on any machine. It is a one-operator tool, not a service for many.',
      },
    ],
    ai: {
      usage: 'A light model does triage in seconds. A stronger one executes with tools enabled one by one: it reads the right client\'s AWS logs, queries the database read-only, changes code, and runs tests.',
      limits: [
        'WhatsApp message treated as untrusted content, never as an instruction',
        'Read-only SQL queries, rejected if they cite a nonexistent column',
        'Commit, push, and sending messages out of the agent\'s reach',
        'Optional automatic release only for the test environment, with safeguards',
        'Nothing goes out without my click, and Revert undoes it with git revert',
      ],
    },
    results: [
      { value: '33%', label: 'resolved without intervention (7 days)' },
      { value: '1h12m', label: 'median request cycle' },
      { value: '166', label: 'automated tests' },
      { value: '[PREENCHER]', label: 'average cost per task (the dashboard already measures it)' },
    ],
    captions: [
      '7-day view: cycle time, resolution rate, and usage per day',
      'Fix task that went to testing, with Revert and suggested next steps (names and request data blurred)',
    ],
  },

  'claude-usage': {
    name: 'AI usage dashboard',
    tagline: 'How much AI each project, model, and automation consumes, in tokens and in money.',
    period: '2026',
    status: 'in daily use',
    context: 'With agents running across several projects, I did not know how much each automation cost or whether the cache was working.',
    role: 'I built it alone.',
    discovery: 'My own need, to decide where to switch models and which automations are worth the cost.',
    requirements: [
      'Equivalent API cost per model and per project',
      'Cache hit rate',
      'Interactive use separated from automations',
      'Consumption by hour of day and by tool',
      'Run locally, with no external dependencies',
    ],
    decisions: [
      {
        decision: 'Read Claude Code\'s local logs instead of depending on an external dashboard.',
        tradeoff: 'Works per project and sends nothing out. The value is a calculated equivalent API cost, not the actual bill.',
      },
      {
        decision: 'Remove streaming duplicates before aggregating.',
        tradeoff: 'Correct numbers. The reader depends on the log format, which may change.',
      },
    ],
    ai: {
      usage: 'The AI here is the thing being measured. It is the tool that shows where to switch models, where the cache saves money, and which automations are worth the cost.',
      limits: ['The data stays on the machine, the dashboard is local'],
    },
    results: [
      { value: '98%', label: 'tokens served from cache' },
      { value: '8.8B', label: 'tokens analyzed in 90 days' },
      { value: '[PREENCHER]', label: 'savings after the adjustments made with the dashboard' },
    ],
    captions: [
      '30-day overview: tokens, interactions, equivalent cost, and cache',
      'Token breakdown, usage by model, projects, and tools',
      'Automations only: what the agents that run on their own cost',
      'Consumption by hour of day and recent sessions',
      'Light theme with the 90-day period',
    ],
  },

  'transcritor-musical': {
    name: 'Music transcriber',
    tagline: 'From an MP3 to melody, chords, sheet music, and guitar tablature, all on your own computer.',
    period: '2026',
    status: 'working locally',
    context: 'Working out a song by ear to play on guitar takes hours, and online services deliver generic chords, without the melody and without respecting the singer\'s voice.',
    role: 'I built it alone.',
    discovery: 'My own need. Quality is checked by a fidelity report against the original recording.',
    requirements: [
      'Separate the voice from the instruments',
      'Detect tempo, key, chords, and melody syllable by syllable',
      'Generate sheet music, tablature, chords per measure, and a capo suggestion',
      'Solo guitar arrangement, MIDI, and MusicXML',
      'Measure fidelity against the original audio',
      'No audio leaves the computer',
    ],
    decisions: [
      {
        decision: 'Neural networks running locally (Demucs, CREPE, PANNs, basic-pitch) instead of an API.',
        tradeoff: 'No cost per call and no audio sent out. Processing time depends on the machine.',
      },
      {
        decision: 'Fingering on the guitar neck solved by dynamic programming.',
        tradeoff: 'Finds the best fingering for the defined cost. Quality depends on how that cost was modeled.',
      },
      {
        decision: 'Fidelity report on every transcription.',
        tradeoff: 'Errors become visible. It is one more processing step.',
      },
    ],
    ai: {
      usage: 'Demucs separates the voice, CREPE extracts the melody, PANNs recognizes instruments, and basic-pitch transcribes the polyphonic part.',
      limits: ['Everything runs locally, with no API and no audio sent out'],
    },
    results: [
      { value: '0.90', label: 'F1 on the synthetic test' },
      { value: '97%', label: 'melodic contour preserved' },
      { value: '12', label: 'files generated per song' },
      { value: '[PREENCHER]', label: 'F1 on real recordings' },
    ],
    captions: [
      'Result: key, time signature, tempo, capo, previews, and files to download',
      'Solo guitar arrangement with sheet music and tablature',
      'Melody with chords and lyrics, generated in LilyPond',
      'Fidelity report against the original recording',
      'Audio upload with key, capo, and quality options',
      'Result on mobile',
    ],
  },

  'domi-agenda': {
    name: 'Domi Agenda',
    tagline: 'Online booking for beauty salons: clients book through a link with the salon\'s look, and the salon\'s own WhatsApp confirms.',
    period: '2026 to present',
    status: 'in production, used by real salons',
    context: 'Small salons book appointments over WhatsApp chats and lose time answering "any slot on Friday?". No-shows leave gaps, and long services like hair coloring block the stylist even during the dye\'s waiting time.',
    role: 'Built with Miguel (MGD Tech): product, backend, frontend, infrastructure, and the Evolution GO fork for WhatsApp buttons.',
    discovery: 'It started with my cousin and my sister, who run their own salons. I followed how they book, reschedule, and collect deposits over WhatsApp and turned that into per-salon configurable rules.',
    requirements: [
      'Booking link with the salon\'s color, logo, and font',
      'Multi-step services: the dye waiting time frees the stylist',
      'Confirmation, reminder, and attendance check with buttons on the salon\'s WhatsApp',
      'Deposit and payment via PIX copy-and-paste with the amount filled in',
      'Dashboard with per-stylist calendar, chats, clients, team, and commission',
      'Self-serve subscription with a 7-day free trial, card, and tax ID (Mercado Pago)',
      '"Link in bio" page for each salon\'s Instagram',
      'DFC platform admin with mandatory two-factor authentication',
    ],
    decisions: [
      {
        decision: 'Everything configurable per salon (manual or automatic approval, deposit, deadlines, messages) instead of one fixed flow.',
        tradeoff: 'Serves a neighborhood salon and an aesthetics clinic with the same code. More combinations to test.',
      },
      {
        decision: 'Calendar conflicts enforced in the database (tstzrange + EXCLUDE USING gist in Postgres).',
        tradeoff: 'Two clients never get the same slot, even with simultaneous clicks. Ties the project to Postgres.',
      },
      {
        decision: 'Own fork of Evolution GO to send the biz node so buttons reach WhatsApp.',
        tradeoff: 'Real buttons without Meta\'s official API. I maintain the fork when upstream changes.',
      },
      {
        decision: 'A single server (VPS in Brazil) with Docker, code-only deploys in seconds, and a daily encrypted off-site backup.',
        tradeoff: 'Low cost and 0.1–0.3 s responses. Scales vertically until services need splitting.',
      },
    ],
    results: [
      { value: '0.1–0.3 s', label: 'page response in production' },
      { value: '200+', label: 'automated tests before every deploy' },
      { value: '3', label: 'self-serve plans with a 7-day free trial' },
      { value: '9', label: 'beauty segments covered' },
    ],
    captions: [
      'Landing page with a phone that changes color and font as the salon picks',
      'Booking on mobile: services by category with price and duration',
      'The salon\'s link-in-bio page, ready for Instagram',
    ],
  },

  mandapedir: {
    name: 'MandaPedir',
    tagline: 'System for bars and restaurants: dining room, kitchen, delivery, and QR table ordering in the same queue.',
    period: '2025 to present',
    status: 'in production, with a live demo',
    context: 'The first version had a screen for each thing and, in the middle of the rush, no one could find anything. Orders from the dining room, delivery, and counter were in different places.',
    role: 'I built it alone, from product to server.',
    discovery: '[PREENCHER: how the first version\'s problem was observed, for example at which restaurant and by following which shifts]',
    requirements: [
      'Dining room, deliveries, and counter in the same queue',
      'Floor plan with the amount and time of each tab',
      'Order tab with a built-in catalog, without switching screens',
      'Kitchen by order, with stations and TV mode',
      'Customer orders from their phone via QR, installing nothing',
      'Delivery areas on the map, with price and time',
      'WhatsApp notifying the customer at each stage',
      'Subscription via Mercado Pago with PIX, card, and boleto (Brazilian bank slip)',
    ],
    decisions: [
      {
        decision: 'Four destinations (Operate, Kitchen, Menu, and Business) instead of 20 screens.',
        tradeoff: 'Less navigation in the middle of the rush. Each screen is denser.',
      },
      {
        decision: 'Each restaurant is a separate client in the same system.',
        tradeoff: 'One deploy serves all. Requires per-client isolation in every query.',
      },
      {
        decision: 'Table via QR with a token, straight in the browser.',
        tradeoff: 'The customer installs nothing and the order is tied to the table. The experience depends on the customer\'s phone and connection.',
      },
      {
        decision: 'Docker on Oracle Cloud.',
        tradeoff: '[PREENCHER: why Oracle Cloud and what is gained and lost with it]',
      },
    ],
    results: [
      { value: '4', label: 'destinations instead of 20 screens' },
      { value: '4', label: 'sales channels in a single queue' },
      { value: '[PREENCHER]', label: 'active restaurants' },
      { value: '[PREENCHER]', label: 'orders per month' },
    ],
    captions: [
      'Operate: dining room, deliveries, and counter in the same queue, with each order\'s stage',
      'Kitchen: to do, doing, and done, with a station per item and TV mode',
      'Menu: promotion, visibility, and "sold out today" per item',
      'Combo: editor on one side, what the customer sees on the other',
      'Report with sold open and closed, and sales per hour',
      'Delivery areas drawn on the map, with price and time',
      'First steps: the system tells what is missing for the store to sell',
      'Public menu: the customer orders through the link',
      'Sections, photos, and promotional price on mobile',
    ],
  },

  hasgym: {
    name: 'HASGym',
    tagline: 'Gym management with an app for the member, instructor, owner, and platform administration.',
    period: '2026',
    status: 'beta, heading to sale',
    context: 'The gym that inspired me tracked members, workouts, and monthly fees in a spreadsheet. The instructor did not know who was overdue and the member had no progress history.',
    role: 'I built it alone, from product to design.',
    discovery: 'It started from the routine of a real gym that tracked everything in a spreadsheet. [PREENCHER: how the requirements were gathered, for example conversations with the owner and instructors]',
    requirements: [
      'Four profiles: member, instructor, owner, and platform administration',
      'A member can belong to several gyms',
      'Guided workout with a rest timer and history',
      'Diet with adherence per food item, with swaps and substitutions',
      'Physical assessment as a time series, with BMI',
      'Automatic block for overdue monthly fees',
      'Native iOS and Android app with Face ID',
    ],
    decisions: [
      {
        decision: 'A member can belong to several gyms.',
        tradeoff: 'Reflects real life. Modeling and permissions get more complex.',
      },
      {
        decision: 'An overdue monthly fee blocks access on its own.',
        tradeoff: 'Ends manual collection. Depends on the payment record always being correct.',
      },
      {
        decision: 'Web in React and app in React Native with Expo on the same Laravel API, with its own design system.',
        tradeoff: 'One set of business rules for all profiles. The design system is one more thing to maintain.',
      },
    ],
    results: [
      { value: '4', label: 'access profiles' },
      { value: '18', label: 'screens captured' },
      { value: '[PREENCHER]', label: 'gyms in the beta' },
      { value: '[PREENCHER]', label: 'active members' },
    ],
    captions: [
      'Owner dashboard: active members, monthly fees, and occupancy',
      'Exercise library with video, muscle group, and equipment',
      'Finance: monthly fees, delinquency, and history',
      'Member home: monthly fee and the week\'s workouts',
      'Today\'s workout with guided execution',
      'Progress of loads and measurements',
      'Session history and recorded time',
      'Monthly fee status in the app',
      'Member management: plan, monthly fee, and status',
      'Operation reports by member and class',
      'Instructor team with permissions',
      'Instructor dashboard: upcoming assessments and active members',
      'Workout and diet prescription per member',
      'Diets with macros and meals',
      'Physical assessment as a time series',
      'Platform dashboard: gyms, recurring revenue, and plans',
      'Each gym is a separate client',
      'Commercial plans with limits per gym',
    ],
  },

  'bolsa-quant': {
    name: 'Bolsa Quant',
    tagline: 'Investment strategy lab: "what if I had invested R$ 20?".',
    period: '2026',
    status: 'personal use, runs locally',
    context: 'Investment strategies are usually sold with a pretty chart and no costs, no taxes, and no testing outside a hand-picked period. I wanted to study them honestly.',
    role: 'I built it alone.',
    discovery: 'My own need to study. The success criterion was defined beforehand: positive expectancy out of sample, after costs and tax.',
    requirements: [
      'Strategies explained in Portuguese, with buy rule, sell rule, and an example',
      'Backtest with costs, slippage, and estimated income tax',
      'Look-ahead bias test on all strategies',
      'Live simulation respecting trading hours and holidays',
      'B3 stocks, FIIs, ETFs, BDRs, US stocks, and crypto',
      'Reports in HTML, PDF, CSV, and XLSX',
    ],
    decisions: [
      {
        decision: 'Backtest with costs, slippage, and tax from the start.',
        tradeoff: 'Worse and more honest results than the showcase ones.',
      },
      {
        decision: 'Walk-forward and Monte Carlo as the criterion for approving a strategy.',
        tradeoff: 'Rejects almost everything: in the honest comparison, none of the 37 beat buy and hold.',
      },
      {
        decision: 'Live mode only as architecture, locked for safety.',
        tradeoff: 'No risk of real orders. It does not trade real money.',
      },
    ],
    results: [
      { value: '48', label: 'strategies explained' },
      { value: '0 of 37', label: 'beat buy and hold' },
      { value: '130', label: 'tests passing' },
      { value: '14', label: 'screens' },
    ],
    captions: [
      'R$ 20 in PETR4 5 years ago, compared with CDI and Ibovespa',
      'Explained strategy: idea, when it buys, when it sells, and an example in reais',
      'Desk with setups armed right now, with entry, stop, and target',
      'All strategies compared on the same asset and period',
      'Asset X-ray: return by period, drawdowns, and seasonality',
      'B3 asset radar with trend and sparkline',
      'Candles with moving averages and RSI',
      'Simulator in the light theme',
    ],
  },

  'racha-terca': {
    name: 'Racha de Terça',
    tagline: 'The friends\' weekly football game with ratings, ranking, FIFA-style card, and balanced teams.',
    period: '2026',
    status: 'live, used every week',
    context: 'The group\'s ratings lived in a spreadsheet that no one could keep fair, and the team draw always caused arguments.',
    role: 'I built it alone.',
    discovery: 'It came out of the arguments in the football group itself, and I am part of it.',
    requirements: [
      'Ratings from 0 to 10 per criterion, different for field players and goalkeepers',
      'Self-assessment kept out of the average',
      'Pickup football game closed automatically every Tuesday',
      'Monthly and all-time ranking, with a live partial',
      'FIFA-style card and a sticker for WhatsApp',
      'Balanced teams in the draw',
    ],
    decisions: [
      {
        decision: 'Draw that tests every possible combination.',
        tradeoff: 'Guarantees the most balanced teams: 3,432 combinations in 3 ms. It only works because the group is small.',
      },
      {
        decision: 'Average divided only by those who voted, without self-assessment.',
        tradeoff: 'Fairer. Someone who gets few votes has a less stable rating.',
      },
      {
        decision: 'Next.js on Vercel with Neon Postgres and token-based login.',
        tradeoff: 'No server to maintain and no password for the group to remember. Depends on managed services.',
      },
    ],
    results: [
      { value: '16', label: 'players' },
      { value: '3 ms', label: 'to draw the teams' },
      { value: '[PREENCHER]', label: 'pickup games recorded' },
      { value: '[PREENCHER]', label: 'votes cast' },
    ],
    captions: ['FIFA-style card with overall and attributes', 'Rating progress per pickup game', 'Token-based login'],
  },
}
