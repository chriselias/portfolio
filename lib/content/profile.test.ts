import fs from 'node:fs'
import path from 'node:path'
import { expect, it } from 'vitest'

const root = path.join(__dirname, '..', '..')

function files(dir: string): string[] {
  return fs.readdirSync(path.join(root, dir), { withFileTypes: true }).flatMap((e) => {
    const rel = path.join(dir, e.name)
    if (e.isDirectory()) return e.name === '__fixtures__' ? [] : files(rel)
    return /\.(tsx?|mdx)$/.test(e.name) ? [rel] : []
  })
}

it('personal copy lives only in content/profile.ts and content/about.mdx', () => {
  const offenders = ['app', 'components', 'lib', 'content/experience.ts']
    .flatMap((d) => (d.endsWith('.ts') ? [d] : files(d)))
    .filter((f) => !f.endsWith('.test.ts'))
    .filter((f) => {
      const src = fs.readFileSync(path.join(root, f), 'utf8')
      return /Senior Director of Engineering|I write about|builds software and/.test(src)
    })
  expect(offenders).toEqual([])
})
