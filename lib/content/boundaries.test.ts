import fs from 'node:fs'
import path from 'node:path'
import { expect, it } from 'vitest'

const root = path.join(__dirname, '..', '..')
const read = (p: string) => fs.readFileSync(path.join(root, p), 'utf8')

it('client components import nothing that pulls in zod or fs', () => {
  for (const file of [
    'components/writing/TopicFilter.tsx',
    'components/writing/PostRow.tsx',
    'components/writing/TopicPill.tsx',
  ]) {
    const src = read(file)
    expect(src, file).not.toMatch(/^import (?!type )[^\n]*from '@\/lib\/content(\/schema)?'/m)
  }
  expect(read('lib/content/topics.ts')).not.toMatch(/^import /m)
})

it('the OG image route only serves known slugs', async () => {
  const mod = await import('@/app/writing/[slug]/opengraph-image')
  expect((mod as { dynamicParams?: boolean }).dynamicParams).toBe(false)
})
