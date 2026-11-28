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

export function mergeProjects(base: ProjectBase[], text: Record<string, ProjectText>): Project[] {
  return base.map((b) => {
    const t = text[b.slug]
    if (!t) throw new Error(`Sem texto para o projeto ${b.slug}`)
    if (t.captions.length !== b.shots.length) throw new Error(`${b.slug}: ${b.shots.length} telas e ${t.captions.length} legendas`)
    const { captions, ...rest } = t
    return { ...b, ...rest, shots: b.shots.map((s, i) => ({ ...s, caption: captions[i] })) }
  })
}
