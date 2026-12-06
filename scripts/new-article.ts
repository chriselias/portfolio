import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { TOPICS, type Topic } from '../lib/content/schema'

const here = path.dirname(fileURLToPath(import.meta.url))
const templatePath = path.join(here, '..', 'templates', 'article.mdx')

export function slugify(title: string): string {
  return title
    .normalize('NFKD')
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

const todayIso = () => new Date().toISOString().slice(0, 10)

/** Scaffold content/writing/<slug>/index.mdx as a draft. Returns the new folder. */
export function createArticle(opts: {
  title: string
  topic?: Topic
  root?: string
  today?: string
}): string {
  const {
    title,
    topic = 'Tech',
    root = path.join(process.cwd(), 'content'),
    today = todayIso(),
  } = opts
  const slug = slugify(title)
  if (!slug) throw new Error('Title must contain letters or numbers')
  const dir = path.join(root, 'writing', slug)
  if (fs.existsSync(dir)) throw new Error(`Article already exists: ${dir}`)
  const source = fs
    .readFileSync(templatePath, 'utf8')
    .replace('{{title}}', JSON.stringify(title))
    .replace('{{date}}', today)
    .replace('{{topic}}', topic)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'index.mdx'), source)
  return dir
}

function main(argv: string[]) {
  const [title, topic] = argv
  if (!title) {
    console.error(`Usage: npm run new:article "Title" [${TOPICS.join('|')}]`)
    process.exit(1)
  }
  if (topic && !TOPICS.includes(topic as Topic)) {
    console.error(`Topic must be one of: ${TOPICS.join(', ')}`)
    process.exit(1)
  }
  const dir = createArticle({ title, topic: topic as Topic | undefined })
  const rel = path.relative(process.cwd(), dir)
  console.log(`Created ${rel}/index.mdx (draft)

Next:
  1. Write the article and fill in \`description\`.
  2. Put images and demo components in ${rel}/.
  3. Preview at http://localhost:3000/writing/${path.basename(dir)} (npm run dev).
  4. Set draft: false and open a PR. Merging publishes.`)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2))
}
