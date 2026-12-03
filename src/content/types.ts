import type { Kind, Org, ProjectText } from '../data/types'
import type { Locale } from '../routes'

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
    cta: string
    openMenu: string
    closeMenu: string
    home: string
    sections: string
    skip: string
  }
  hero: {
    hello: string
    name: string
    intro: string
    now: string
    nowLink: string
    /** Os dois papéis no topo, na ordem de prioridade: IB System (trabalho principal) e DFC (horas vagas). */
    roles: { tag: string; org: string; role: string; note: string }[]
    photoAlt: string
    buttons: { cv: string; linkedin: string; email: string; github: string }
  }
  about: {
    title: string
    paragraphs: string[]
    factsTitle: string
    facts: { label: string; value: string }[]
  }
  now: {
    title: string
    dfc: { body: string; link: string }
    others: { title: string; body: string }[]
  }
  principles: { title: string; intro: string; proofLabel: string; items: { title: string; body: string; proof: string }[] }
  projects: {
    title: string
    intro: string
    groups: Record<Org, { title: string; intro: string }>
    seeCase: string
    usesAI: string
  }
  skills: {
    title: string
    intro: string
    keywords: string[]
    groups: { title: string; items: string[] }[]
  }
  journey: { title: string; entries: { when: string; title: string; org: string; body: string; link?: string }[] }
  contact: {
    title: string
    text: string
    company: string
    companyLink: string
    email: string
    whatsapp: string
    copied: string
    copy: string
    cv: string
  }
  footer: { line: string; founder: string }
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
