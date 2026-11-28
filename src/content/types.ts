import type { Kind, Org, ProjectText } from '../data/types'
import type { Locale } from '../routes'

type Tone = 'spark' | 'mint' | 'signal'

// Todo texto visível do site, um objeto por idioma.
export type Content = {
  locale: Locale
  meta: {
    homeTitle: string
    homeDescription: string
    caseTitle: (name: string) => string
    caseDescription: (name: string, tagline: string) => string
    ogImageAlt: string
    jobTitle: string
    notFoundTitle: string
    notFoundText: string
    notFoundBack: string
  }
  langSwitch: { label: string; short: string }
  nav: {
    links: { id: string; label: string }[]
    columns: [string, string, string]
    usesAI: string
    projectsCount: (n: number) => string
    seeSection: string
    cta: string
    openMenu: string
    closeMenu: string
    home: string
    sections: string
  }
  hero: {
    availability: string
    role: string
    facts: string[]
    text: string
    buttons: { cv: string; linkedin: string; email: string; whatsapp: string }
    seeProjects: string
    consoleTitle: string
    consoleStep: (i: number, n: number) => string
    consoleNote: string
    story: { tag: string; text: string; tone?: Tone }[]
    scrollHint: string
  }
  showcase: { kicker: string; title: string; hintWide: string; hintNarrow: string; readCase: string; open: string; openAria: (name: string) => string }
  statement: { label: string; text: string }
  ai: {
    kicker: string
    title: string
    intro: string
    inProduction: string
    of: (i: number, n: number) => string
    caps: { title: string; body: string; flow: string[]; where: string }[]
  }
  pipeline: {
    label: string
    kicker: string
    title: string
    step: (i: number, n: number) => string
    steps: { name: string; title: string; body: string; detail: string[] }[]
  }
  projects: {
    kicker: string
    title: string
    intro: string
    groups: Record<Org, { title: string; intro: string }>
    stats: { projects: string; featured: string; withAI: string }
    seeCase: string
  }
  how: { kicker: string; title: string; intro: string; proofLabel: string; steps: { title: string; body: string; proof: string }[] }
  skills: {
    kicker: string
    title: string
    intro: string
    keywordsTitle: string
    keywords: string[]
    groups: { title: string; note: string; items: string[]; hot?: boolean }[]
  }
  journey: { kicker: string; title: string; entries: { when: string; title: string; org: string; body: string }[] }
  contact: {
    kicker: string
    title: string
    text: string
    email: string
    whatsapp: string
    copied: string
    cv: string
  }
  footer: { line: string; made: string }
  case: {
    back: string
    prev: (name: string) => string
    next: (name: string) => string
    role: string
    openSystem: string
    sections: {
      context: string
      role: string
      requirements: string
      discovery: string
      decisions: string
      tradeoff: string
      ai: string
      limits: string
      noAI: string
      results: string
      stack: string
    }
    shots: string
    shotsCount: (n: number) => string
    zoom: (caption: string) => string
    nextProject: string
    seeCase: string
    logoAlt: (name: string) => string
  }
  lightbox: { label: (title: string) => string; close: string; prev: string; next: string; of: (i: number, n: number) => string }
  kinds: Record<Kind, string>
  orgs: Record<Org, string>
  projectText: Record<string, ProjectText>
}
