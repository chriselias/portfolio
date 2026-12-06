import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, expect, it } from 'vitest'
import { getArticle } from '@/lib/content'
import { createArticle, slugify } from './new-article'

let tmp: string
beforeEach(() => {
  tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'new-article-'))
})
afterEach(() => fs.rmSync(tmp, { recursive: true, force: true }))

it('slugifies titles', () => {
  expect(slugify('Hiring Engineers: What I Got Wrong!')).toBe('hiring-engineers-what-i-got-wrong')
  expect(slugify('  React 19 — what’s new?  ')).toBe('react-19-whats-new')
})

it('creates a draft article from the template', () => {
  const dir = createArticle({ title: 'Test Post', root: tmp, today: '2026-12-06' })
  expect(dir).toBe(path.join(tmp, 'writing', 'test-post'))
  const src = fs.readFileSync(path.join(dir, 'index.mdx'), 'utf8')
  expect(src).toMatch(/title: "Test Post"/)
  expect(src).toMatch(/draft: true/)
  expect(src).toMatch(/date: 2026-12-06/)
  expect(src).toMatch(/topic: Tech/)
})

it('uses the given topic', () => {
  const dir = createArticle({ title: 'Lead', topic: 'Leadership', root: tmp, today: '2026-12-06' })
  expect(fs.readFileSync(path.join(dir, 'index.mdx'), 'utf8')).toMatch(/topic: Leadership/)
})

it('escapes quotes in titles', () => {
  createArticle({ title: 'The "Right" Way', root: tmp, today: '2026-12-06' })
  expect(getArticle('the-right-way', { root: tmp, includeDrafts: true })!.title).toBe(
    'The "Right" Way',
  )
})

it('refuses to overwrite an existing article', () => {
  createArticle({ title: 'Dup', root: tmp })
  expect(() => createArticle({ title: 'Dup', root: tmp })).toThrow(/exists/)
})

it('the template passes schema validation', () => {
  createArticle({ title: 'Valid', root: tmp, today: '2026-12-06' })
  const meta = getArticle('valid', { root: tmp, includeDrafts: true })
  expect(meta).toBeDefined()
  expect(meta!.draft).toBe(true)
})
