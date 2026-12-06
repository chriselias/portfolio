/**
 * Résumé data for /experience and the home page.
 * PLACEHOLDERS: replace with real history from the "Chris Elias Resume (2026 rewrite)" doc.
 */
import { profile } from './profile'

export type Role = {
  company: string
  title: string
  start: string
  end: string | 'Present'
  city?: string
  summary: string
  highlights: string[]
  tags: string[]
}

export type Experience = {
  /** Path under /public, e.g. '/chris-elias-resume.pdf'. Buttons hide when unset. */
  resumePdf?: string
  roles: Role[]
  skills: { group: string; items: string[] }[]
  education: { title: string; year: string }[]
}

export const experience: Experience = {
  resumePdf: undefined,
  roles: [
    {
      // Current role: title and company come from content/profile.ts.
      company: profile.company,
      title: profile.title,
      start: '[Year]',
      end: 'Present',
      city: '[City]',
      summary: '[Two sentences on scope, team size and the outcomes you drove.]',
      highlights: ['[Achievement or responsibility.]', '[Achievement or responsibility.]'],
      tags: ['Leadership', 'React'],
    },
    {
      company: '[Company]',
      title: '[Previous role]',
      start: '[Year]',
      end: '[Year]',
      city: '[City]',
      summary: '[Two sentences on scope and outcomes.]',
      highlights: ['[Achievement or responsibility.]'],
      tags: ['[Tag]'],
    },
    {
      company: '[Company]',
      title: '[Earlier role]',
      start: '[Year]',
      end: '[Year]',
      city: '[City]',
      summary: '[Two sentences on scope and outcomes.]',
      highlights: [],
      tags: [],
    },
  ],
  skills: [
    { group: 'Leadership', items: ['[Skill]', '[Skill]'] },
    { group: 'Engineering', items: ['React', 'TypeScript', 'Next.js'] },
    { group: 'Writing and speaking', items: ['[Skill]'] },
  ],
  education: [{ title: '[Degree or certification] · [School]', year: '[Year]' }],
}
