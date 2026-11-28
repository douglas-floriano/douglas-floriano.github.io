export type Kind = 'ia' | 'saas' | 'comunidade'
export type Org = 'ib' | 'own'
export type Metric = { value: string; label: string }
export type ShotBase = { src: string; mobile?: boolean }
export type Shot = ShotBase & { caption: string }

// Parte do projeto que não muda com o idioma.
export type ProjectBase = {
  slug: string
  kind: Kind
  org: Org
  stack: string[]
  shots: ShotBase[]
  logo?: string
  logoLight?: boolean
  url?: string
  featured?: boolean
}

// Texto do estudo de caso, um por idioma. Onde falta dado real, o texto leva [PREENCHER: ...].
export type ProjectText = {
  name: string
  tagline: string
  period: string
  status: string
  context: string
  role: string
  discovery: string
  requirements: string[]
  decisions: { decision: string; tradeoff: string }[]
  ai?: { usage: string; limits: string[] }
  results: Metric[]
  captions: string[]
}

export type Project = Omit<ProjectBase, 'shots'> & Omit<ProjectText, 'captions'> & { shots: Shot[] }

// Em desenvolvimento os [PREENCHER] aparecem (marcados em amarelo) para lembrar o que falta.
// No site publicado eles somem: o trecho é removido e itens que ficaram vazios saem da página.
// VITE_PLACEHOLDERS=1 no build força a exibição (para revisar o HTML gerado).
const SHOW_PLACEHOLDERS = import.meta.env.DEV || import.meta.env.VITE_PLACEHOLDERS === '1'
const MARK = /\s*\[PREENCHER[^\]]*\]/g
const strip = (s: string) => s.replace(MARK, '').trim()
const strips = (a: string[]) => a.map(strip).filter(Boolean)

function hidePlaceholders(t: ProjectText): ProjectText {
  return {
    ...t,
    context: strip(t.context),
    role: strip(t.role),
    discovery: strip(t.discovery),
    requirements: strips(t.requirements),
    decisions: t.decisions.map((d) => ({ decision: strip(d.decision), tradeoff: strip(d.tradeoff) })).filter((d) => d.decision),
    ai: t.ai && { usage: strip(t.ai.usage), limits: strips(t.ai.limits) },
    results: t.results.map((m) => ({ ...m, value: strip(m.value), label: strip(m.label) })).filter((m) => m.value && m.label),
  }
}

export function mergeProjects(base: ProjectBase[], text: Record<string, ProjectText>): Project[] {
  return base.map((b) => {
    const t = text[b.slug]
    if (!t) throw new Error(`Sem texto para o projeto ${b.slug}`)
    if (t.captions.length !== b.shots.length) throw new Error(`${b.slug}: ${b.shots.length} telas e ${t.captions.length} legendas`)
    const { captions, ...rest } = SHOW_PLACEHOLDERS ? t : hidePlaceholders(t)
    return { ...b, ...rest, shots: b.shots.map((s, i) => ({ ...s, caption: captions[i] })) }
  })
}
