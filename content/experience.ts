/**
 * Résumé data for /experience and the home page.
 * PLACEHOLDERS: replace with real history from the "Chris Elias Resume (2026 rewrite)" doc.
 */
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
  headline: { years: string; blurb: string }
  /** Path under /public, e.g. '/chris-elias-resume.pdf'. Buttons hide when unset. */
  resumePdf?: string
  openToWork: boolean
  roles: Role[]
  skills: { group: string; items: string[] }[]
  education: { title: string; year: string }[]
}

export const experience: Experience = {
  headline: {
    years: '[X]',
    blurb:
      'Senior Director of Engineering at [Company]. [One sentence on the kind of work and teams you are looking for next.]',
  },
  resumePdf: undefined,
  openToWork: true,
  roles: [
    {
      company: '[Company]',
      title: 'Senior Director of Engineering',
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
