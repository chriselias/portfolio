import { z } from 'zod'

import { TOPICS } from './topics'

export { TOPICS, type Topic } from './topics'

/** YAML gives us a Date at UTC midnight; strings pass through. Always YYYY-MM-DD. */
const isoDate = z
  .union([z.date(), z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'expected YYYY-MM-DD')])
  .transform((d) => (typeof d === 'string' ? d : d.toISOString().slice(0, 10)))

export const articleSchema = z
  .object({
    title: z.string().min(1),
    description: z.string(),
    date: isoDate,
    topic: z.enum(TOPICS),
    draft: z.boolean().default(false),
    /** Social preview image, e.g. ./hero.jpg, in the article's own folder. */
    hero: z
      .string()
      .regex(/^\.\/[\w.-]+\.(jpe?g|png)$/i, 'expected ./<file>.jpg or .png in this folder')
      .optional(),
    crossPosts: z.object({ medium: z.url().optional(), linkedin: z.url().optional() }).optional(),
    project: z.string().optional(),
  })
  .refine((a) => a.draft || a.description.trim().length > 0, {
    path: ['description'],
    message: 'required before publishing (set it, or keep draft: true)',
  })

export const projectSchema = z.object({
  title: z.string().min(1),
  summary: z.string().min(1),
  role: z.string().min(1),
  year: z.number().int(),
  team: z.string().min(1),
  stack: z.array(z.string()),
  links: z
    .object({ github: z.url().optional(), docs: z.url().optional(), live: z.url().optional() })
    .default({}),
  featured: z.boolean().default(false),
  draft: z.boolean().default(false),
  article: z.string().optional(),
  results: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
})

export type CrossPosts = { medium?: string; linkedin?: string }

export type ArticleMeta = z.output<typeof articleSchema> & { slug: string; readMinutes: number }
export type ProjectMeta = z.output<typeof projectSchema> & { slug: string }
