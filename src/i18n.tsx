import { createContext, useContext } from 'react'
import type { Content } from './content/types'
import type { Route } from './routes'
import { mergeProjects, type Project } from './data/types'
import { PROJECTS_BASE } from './data/projects'

export type Site = { c: Content; route: Route; projects: Project[] }

const SiteCtx = createContext<Site | null>(null)
export const SiteProvider = SiteCtx.Provider

export function buildSite(route: Route, c: Content): Site {
  return { c, route, projects: mergeProjects(PROJECTS_BASE, c.projectText) }
}

export function useSite(): Site {
  const s = useContext(SiteCtx)
  if (!s) throw new Error('useSite fora do SiteProvider')
  return s
}
