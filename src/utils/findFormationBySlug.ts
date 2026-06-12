// Reseaux
import { chapters as reseaux1 } from '../data/chapters'
import { chapters2 as reseaux2 } from '../data/chapters2'
import { chapters3 as reseaux3 } from '../data/chapters3'
import { chapters4 as reseaux4 } from '../data/chapters4'
import { chapters5 as reseaux5 } from '../data/chapters5'
import { chapters6 as reseaux6 } from '../data/chapters6'

// DevOps
import { chapters as devops1 } from '../data/devops/chapters1'
import { chapters as devops2 } from '../data/devops/chapters2'
import { chapters as devops3 } from '../data/devops/chapters3'
import { chapters as devops4 } from '../data/devops/chapters4'
import { chapters as devops5 } from '../data/devops/chapters5'
import { chapters as devops6 } from '../data/devops/chapters6'

// WebDev
import { chapters as webdev1 } from '../data/webdev/chapters1'
import { chapters as webdev2 } from '../data/webdev/chapters2'
import { chapters as webdev3 } from '../data/webdev/chapters3'
import { chapters as webdev4 } from '../data/webdev/chapters4'
import { chapters as webdev5 } from '../data/webdev/chapters5'
import { chapters as webdev6 } from '../data/webdev/chapters6'

const slugToFormation = new Map<string, string>()

function register(formation: string, list: { slug: string }[]) {
  for (const c of list) slugToFormation.set(c.slug, formation)
}

register('reseaux', [...reseaux1, ...reseaux2, ...reseaux3, ...reseaux4, ...reseaux5, ...reseaux6])
register('devops', [...devops1, ...devops2, ...devops3, ...devops4, ...devops5, ...devops6])
register('webdev', [...webdev1, ...webdev2, ...webdev3, ...webdev4, ...webdev5, ...webdev6])

export function findFormationBySlug(slug: string): string | null {
  return slugToFormation.get(slug) ?? null
}

export function chapterSlugExists(slug: string): boolean {
  return slugToFormation.has(slug)
}

export function resolveFormationOrDefault(slug: string, fallback: string = 'reseaux'): string {
  return slugToFormation.get(slug) ?? fallback
}
