import fs from 'node:fs'
import path from 'node:path'
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'
import os from 'node:os'
import { createArticle } from '@/scripts/new-article'
import { formatDate } from './format'
import {
  ContentError,
  crossPostLinks,
  getArticle,
  getArticles,
  getProject,
  getProjectArticle,
  getProjects,
  getRelated,
  articleSchema,
  showDrafts,
} from './index'

const validArticle = { title: 'T', description: 'D', date: '2026-12-01', topic: 'Tech' }

const root = path.join(__dirname, '__fixtures__/good')
// .DS_Store is gitignored, so create the stray file at runtime.
const dsStore = path.join(root, 'writing/.DS_Store')
const tmpDraftRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'drafts-'))
beforeAll(() => fs.writeFileSync(dsStore, ''))
afterAll(() => {
  fs.rmSync(dsStore, { force: true })
  fs.rmSync(tmpDraftRoot, { recursive: true, force: true })
})

describe('articles', () => {
  it('lists published articles newest first and skips stray entries', () => {
    expect(getArticles({ root, includeDrafts: false }).map((a) => a.slug)).toEqual([
      'alpha',
      'beta',
      'gamma',
    ])
  })

  it('includes drafts when asked', () => {
    expect(getArticles({ root, includeDrafts: true })[0].slug).toBe('draft-one')
  })

  it('normalises YAML dates to YYYY-MM-DD', () => {
    expect(getArticle('alpha', { root })!.date).toBe('2026-12-01')
  })

  it('computes readMinutes as an integer >= 1', () => {
    const { readMinutes } = getArticle('alpha', { root })!
    expect(Number.isInteger(readMinutes)).toBe(true)
    expect(readMinutes).toBeGreaterThanOrEqual(1)
  })

  it('returns undefined for an unknown slug', () => {
    expect(getArticle('nope', { root })).toBeUndefined()
  })

  it('hides a draft from getArticle when drafts are off', () => {
    expect(getArticle('draft-one', { root, includeDrafts: false })).toBeUndefined()
  })

  it('related prefers same topic, excludes self and drafts', () => {
    expect(getRelated('alpha', 3, { root, includeDrafts: false }).map((a) => a.slug)).toEqual([
      'gamma',
      'beta',
    ])
  })
})

describe('projects', () => {
  it('orders projects featured first, then year desc', () => {
    expect(getProjects({ root, includeDrafts: false }).map((p) => p.slug)).toEqual([
      'lib-x',
      'app-y',
    ])
  })

  it('hides draft projects unless drafts are included', () => {
    expect(getProject('wip-z', { root, includeDrafts: false })).toBeUndefined()
    expect(getProject('wip-z', { root, includeDrafts: true })!.draft).toBe(true)
  })

  it('applies defaults for results and featured', () => {
    expect(getProject('lib-x', { root })!.results).toEqual([])
    expect(getProject('app-y', { root })!.featured).toBe(false)
  })

  it('hides a project article link that points at a draft', () => {
    const libX = getProject('lib-x', { root })!
    expect(getProjectArticle(libX, { root, includeDrafts: false })).toBeUndefined()
    const appY = getProject('app-y', { root })!
    expect(getProjectArticle(appY, { root, includeDrafts: false })!.slug).toBe('beta')
  })
})

describe('crossPostLinks', () => {
  it('returns only the platforms that are set', () => {
    expect(crossPostLinks(getArticle('alpha', { root })!)).toEqual([
      { label: 'Medium', href: 'https://medium.com/@chriselias/alpha' },
    ])
    expect(crossPostLinks(getArticle('beta', { root })!)).toEqual([])
  })
})

describe('validation', () => {
  it('a hero image that is missing throws ContentError', () => {
    const bad = path.join(__dirname, '__fixtures__/bad-hero')
    expect(() => getArticles({ root: bad })).toThrowError(/writing\/missing\/index\.mdx.*hero/)
  })

  it('hero must be a jpg or png in the article folder', () => {
    expect(articleSchema.safeParse({ ...validArticle, hero: './hero.jpg' }).success).toBe(true)
    expect(articleSchema.safeParse({ ...validArticle, hero: '../other/hero.jpg' }).success).toBe(
      false,
    )
    expect(articleSchema.safeParse({ ...validArticle, hero: './hero.webp' }).success).toBe(false)
  })

  it('bad frontmatter throws ContentError naming file and field', () => {
    const bad = path.join(__dirname, '__fixtures__/bad-topic')
    expect(() => getArticles({ root: bad })).toThrowError(ContentError)
    expect(() => getArticles({ root: bad })).toThrowError(/writing\/oops\/index\.mdx.*topic/)
  })
})

describe('review fixes', () => {
  it('malformed YAML throws ContentError naming the file', () => {
    const bad = path.join(__dirname, '__fixtures__/bad-yaml')
    expect(() => getArticles({ root: bad })).toThrowError(ContentError)
    expect(() => getArticles({ root: bad })).toThrowError(
      /writing\/broken\/index\.mdx: invalid YAML/,
    )
  })

  it('a published article must have a description', () => {
    const root = path.join(__dirname, '__fixtures__/no-description')
    expect(() => getArticles({ root })).toThrowError(/writing\/empty\/index\.mdx: description/)
  })

  it('a draft may have an empty description', () => {
    createArticle({ title: 'Blank', root: tmpDraftRoot, today: '2026-12-06' })
    expect(getArticle('blank', { root: tmpDraftRoot, includeDrafts: true })).toBeDefined()
  })
})

describe('formatDate', () => {
  it('shows the written day regardless of TZ', () => {
    const tz = process.env.TZ
    process.env.TZ = 'America/Los_Angeles'
    expect(formatDate('2026-12-01')).toBe('December 1, 2026')
    expect(formatDate('2026-12-01', 'short')).toBe('Dec 2026')
    process.env.TZ = tz
  })
})

describe('showDrafts', () => {
  it('is false only in Vercel production', () => {
    vi.stubEnv('VERCEL_ENV', 'production')
    expect(showDrafts()).toBe(false)
    vi.stubEnv('VERCEL_ENV', 'preview')
    expect(showDrafts()).toBe(true)
    vi.unstubAllEnvs()
  })
})
