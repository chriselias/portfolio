import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import readingTime from 'reading-time'
import type { z } from 'zod'
import { type ArticleMeta, articleSchema, type ProjectMeta, projectSchema } from './schema'

export * from './schema'
export { crossPostLinks } from './links'

export class ContentError extends Error {
  name = 'ContentError'
}

export type LoadOptions = { root?: string; includeDrafts?: boolean }

/** Draft articles and projects are visible everywhere except Vercel production. */
export function showDrafts(): boolean {
  return process.env.VERCEL_ENV !== 'production'
}

const defaultRoot = () => path.join(process.cwd(), 'content')

function readEntries(root: string, collection: 'writing' | 'projects') {
  const dir = path.join(root, collection)
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isDirectory() && fs.existsSync(path.join(dir, e.name, 'index.mdx')))
    .map((e) => {
      const file = path.join(collection, e.name, 'index.mdx')
      try {
        const {
          data,
          content,
        } = // Passing options disables gray-matter's content cache, which would
          // otherwise swallow a YAML error on the second read of the same file.
          matter(fs.readFileSync(path.join(root, file), 'utf8'), {})
        return { slug: e.name, file, data, content }
      } catch (err) {
        const reason = err instanceof Error ? err.message.split('\n')[0] : String(err)
        throw new ContentError(`${file}: invalid YAML — ${reason}`)
      }
    })
}

function parse<S extends z.ZodType>(schema: S, data: unknown, file: string): z.output<S> {
  const result = schema.safeParse(data)
  if (!result.success) {
    const issues = result.error.issues.map((i) => `${file}: ${i.path.join('.')} — ${i.message}`)
    throw new ContentError(`Invalid frontmatter\n${issues.join('\n')}`)
  }
  return result.data
}

function minutes(body: string): number {
  const prose = body.replace(/^\s*(import|export)\s.*$/gm, '')
  return Math.max(1, Math.round(readingTime(prose).minutes))
}

export function getArticles(opts: LoadOptions = {}): ArticleMeta[] {
  const { root = defaultRoot(), includeDrafts = showDrafts() } = opts
  return readEntries(root, 'writing')
    .map(({ slug, file, data, content }) => {
      const meta = parse(articleSchema, data, file)
      if (meta.hero && !fs.existsSync(path.join(root, 'writing', slug, meta.hero))) {
        throw new ContentError(`${file}: hero — file not found: ${meta.hero}`)
      }
      return { ...meta, slug, readMinutes: minutes(content) }
    })
    .filter((a) => includeDrafts || !a.draft)
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title))
}

export function getArticle(slug: string, opts: LoadOptions = {}): ArticleMeta | undefined {
  return getArticles(opts).find((a) => a.slug === slug)
}

export function getRelated(slug: string, count = 3, opts: LoadOptions = {}): ArticleMeta[] {
  const all = getArticles(opts)
  const self = all.find((a) => a.slug === slug)
  const others = all.filter((a) => a.slug !== slug)
  if (!self) return others.slice(0, count)
  const same = others.filter((a) => a.topic === self.topic)
  const rest = others.filter((a) => a.topic !== self.topic)
  return [...same, ...rest].slice(0, count)
}

export function getProjects(opts: LoadOptions = {}): ProjectMeta[] {
  const { root = defaultRoot(), includeDrafts = showDrafts() } = opts
  return readEntries(root, 'projects')
    .map(({ slug, file, data }) => ({ ...parse(projectSchema, data, file), slug }))
    .filter((p) => includeDrafts || !p.draft)
    .sort(
      (a, b) =>
        Number(b.featured) - Number(a.featured) ||
        b.year - a.year ||
        a.title.localeCompare(b.title),
    )
}

/** Absolute path to an article's hero image, if it has one. Server-only. */
export function heroPath(article: ArticleMeta, opts: LoadOptions = {}): string | undefined {
  const { root = defaultRoot() } = opts
  return article.hero ? path.join(root, 'writing', article.slug, article.hero) : undefined
}

export function getProject(slug: string, opts: LoadOptions = {}): ProjectMeta | undefined {
  return getProjects(opts).find((p) => p.slug === slug)
}

/** The project's case-study article, if it exists and is visible in this environment. */
export function getProjectArticle(
  project: ProjectMeta,
  opts: LoadOptions = {},
): ArticleMeta | undefined {
  return project.article ? getArticle(project.article, opts) : undefined
}
