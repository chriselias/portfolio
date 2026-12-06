# Site Rebuild Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the 2022 starter-blog template with a writing-first Next.js site built from Chris's "Site Redesign (Blog-First)" design, where publishing an article means adding one MDX folder and merging a PR.

**Architecture:** Static Next.js App Router site. Content is MDX folders under `content/`, compiled by `@next/mdx`, so articles can import colocated images and demo components. Listings come from a small, tested content library (`lib/content`) that reads frontmatter with gray-matter and validates it with zod. Design tokens live as CSS variables in Tailwind v4, and light/dark mode uses next-themes.

**Tech Stack:** Next 16.5, React 19.3, TypeScript, Tailwind CSS 4.3, @next/mdx 16.5, next-themes 0.4, rehype-pretty-code 0.14 + shiki 4, remark-gfm 4, remark-frontmatter 5, remark-mdx-images 3, rehype-slug 6, zod 4, gray-matter 4, reading-time 1.5, feed 6, @next/third-parties 16.5, Vitest 5. Node 23 locally.

**Spec:** `docs/superpowers/specs/2026-12-06-site-rebuild-design.md`

**Design source:** Claude artifact "Chris Elias – Site Redesign (Blog-First)", slug `830622f0-5a42-4dbd-a181-b91189b0589b`.

- Read boards with the claude-artifacts `read_file` tool, using paths `project/Home5.dc.html`, `project/Writing.dc.html`, `project/Post.dc.html`, `project/Projects.dc.html`, `project/Project.dc.html`, `project/Experience.dc.html`.
- Each board is HTML with inline styles. Copy spacing, sizes and copy from it.
- `{{t.*}}` and `{{accent}}` are the tokens below.

## Global Constraints

- All work happens on branch `redesign`. `main` is untouched until Chris merges.
- Site URL: `https://chriselias.com`. Author: `Chris Elias`. Email: `chris@chriselias.com`. GitHub: `https://github.com/chriselias`. LinkedIn: `https://www.linkedin.com/in/chriselias`. Medium: placeholder `https://medium.com/@chriselias` (Chris to confirm).
- Google Analytics ID comes from env var `NEXT_PUBLIC_GA_ID`. Production value `G-6DCSDW1PQS`; add it to `.env.example`.
- Light tokens: `bg #FAFAFA, ink #111111, body #2A2A2A, muted #5E5E5E, line #DDDDDD, codeBg #111111`.
- Dark tokens: `bg #0E0E0E, ink #F5F5F5, body #D4D4D4, muted #A3A3A3, line #2E2E2E, codeBg #050505`.
- Accent: `#D4F500`. Text placed on the accent is always `#111111`.
- Layout: 1080px max-width container with 32px side padding (20px under 640px). Label column 200px, which goes full width under 640px. Font: Inter (`next/font/google`), weights 400/500/600/700.
- Theme toggle label reads "Dark mode" when light and "Light mode" when dark. The default theme follows the system.
- Topics are exactly `Tech`, `Leadership`, `Projects`.
- Fully static: every route must prerender. No `export const dynamic = 'force-dynamic'`.
- Turbopack is the default bundler in Next 16. MDX plugins must be passed to `@next/mdx` **by package name string** (e.g. `['rehype-pretty-code', { theme: ... }]`), not as imported functions, and their options must be JSON-serialisable.
- A post must never need code changes outside its own `content/writing/<slug>/` folder.
- Drafts are visible only when `process.env.VERCEL_ENV !== 'production'`.

## Review Focus

1. **YAML dates.** gray-matter turns `date: 2026-12-01` into a JS `Date` at UTC midnight. A naive local `toLocaleDateString` shows Nov 30 in US time zones. Dates must display as the written day. Pinned in Task 3 (`formatDate` test).
2. **Stray entries in `content/writing/`.** A `.DS_Store`, or a folder without `index.mdx`, must be ignored, not crash the build. Pinned in Task 3.
3. **Drafts leaking in production.** A draft must not appear in related posts, the writing index, RSS or the sitemap. It also must not be reachable as a project's "Read the case-study article" link. Pinned in Task 3 (`getRelated`, `getProjectArticle`) and Task 8 (feed/sitemap use `getArticles()`).
4. **Partial cross-posts.** With only `crossPosts.medium` set, the article shows only the Medium link: no empty LinkedIn button, and no card at all when neither is set. Pinned in Task 3 (`crossPostLinks`).
5. **Bad frontmatter.** A wrong topic or a missing title fails the build. The message names the file and the field, not a bare zod dump. Pinned in Task 3 (`ContentError` test).

---

## File Structure

```
app/
  layout.tsx                 # html shell, font, ThemeProvider, SiteNav, Footer, GA
  globals.css                # Tailwind v4 import, tokens, dark variant, prose rules
  page.tsx                   # Home (Home5 board)
  not-found.tsx
  writing/page.tsx           # Writing index
  writing/[slug]/page.tsx    # Article
  writing/[slug]/opengraph-image.tsx
  projects/page.tsx
  projects/[slug]/page.tsx
  experience/page.tsx
  rss.xml/route.ts
  sitemap.ts
  robots.ts
components/
  site/        SiteNav.tsx, ThemeToggle.tsx, Footer.tsx, Container.tsx, SectionRow.tsx, ThemeProvider.tsx
  writing/     PostRow.tsx, TopicPill.tsx, TopicFilter.tsx, CrossPostCard.tsx, AuthorBlock.tsx
  projects/    ProjectCard.tsx, FactStrip.tsx, ResultFigures.tsx
  mdx/         PullQuote.tsx, Figure.tsx, Callout.tsx, Demo.tsx, CodeBlock.tsx, BulletList.tsx
mdx-components.tsx           # maps markdown elements → components/mdx
lib/
  site.ts                    # site constants (URL, author, social links)
  content/schema.ts          # zod schemas, Topic, ArticleMeta, ProjectMeta
  content/index.ts           # loaders, related, cross-post helpers, ContentError
  content/format.ts          # formatDate
  content/__fixtures__/      # fixture content trees for tests
  content/content.test.ts
content/
  writing/<slug>/index.mdx (+ images, Demo.tsx)
  projects/<slug>/index.mdx
  experience.ts
scripts/new-article.ts (+ scripts/new-article.test.ts)
templates/article.mdx
.claude/skills/publish-article/SKILL.md
```

---

### Task 1: Scaffold the new app and remove the template

**Files:**

- Delete:
  - `pages/`, `layouts/`, `lib/`, `scripts/`, `components/`, `css/`
  - `data/`
  - `jsconfig.json`, `.eslintrc.js`, `.eslintignore`, `postcss.config.js`, `tailwind.config.js`, `prettier.config.js`, `next.config.js`
  - `.vscode/snipsnap.code-snippets`, `.github/FUNDING.yml`, `README.md`
- Keep: `public/static/favicons/`. Delete the rest of `public/static/` (template images and docs).
- Create:
  - `package.json` (rewritten, name `chriselias-site`)
  - `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `prettier.config.mjs`, `vitest.config.ts`
  - `app/layout.tsx`, `app/page.tsx`, `app/globals.css`
  - `README.md` (short: what the site is, `npm run dev`, how to add an article)

**Interfaces:**

- Produces:

  - npm scripts `dev`, `build`, `start`, `lint`, `test` (`vitest run`), `new:article` (wired in Task 9)
  - path alias `@/*` → repo root
  - CSS variables `--bg --ink --body --muted --line --code-bg --accent`, exposed as Tailwind colours `bg-bg text-ink text-body text-muted border-line bg-code-bg bg-accent`
  - Tailwind `dark:` variant bound to `.dark` on `<html>`

- [ ] **Step 1:** Create branch: `git checkout -b redesign`. Commit the existing `package.json`/lock changes first only if Chris wants them; they are discarded by this task anyway.
- [ ] **Step 2:** Delete the files listed above. Install the stack at the versions in the header (dev deps: typescript, @types/react, @types/node, vitest, eslint, eslint-config-next, prettier, prettier-plugin-tailwindcss, @tailwindcss/postcss, tsx).
- [ ] **Step 3:** Write `next.config.ts`.
  - `pageExtensions: ['ts','tsx','md','mdx']`, wrapped with `createMDX` from `@next/mdx`. Plugin options are added in Task 4; use `{}` for now.
  - `headers()` returns the old security headers, with this CSP (one `script-src`, giscus removed):
    `default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline'; img-src * blob: data:; font-src 'self'; connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com; frame-ancestors 'none'`
  - Remove the Preact alias and SVGR.
- [ ] **Step 4:** Write `app/globals.css`.
  - `@import "tailwindcss"` and `@custom-variant dark (&:where(.dark, .dark *));`
  - Light tokens on `:root` and dark tokens on `.dark`, with values from Global Constraints.
  - `@theme inline` maps them to colours `bg, ink, body, muted, line, code-bg, accent` and `--font-sans: var(--font-inter)`.
- [ ] **Step 5:** Minimal `app/layout.tsx` (Inter via `next/font/google`, variable `--font-inter`, `<html lang="en" suppressHydrationWarning>`) and `app/page.tsx` rendering `<h1>Chris Elias</h1>`.
- [ ] **Step 6:** Add `vitest.config.ts` (node environment, alias `@` → root) and one smoke test, `lib/smoke.test.ts`, asserting `1 + 1 === 2`. Delete it in Task 3.
- [ ] **Step 7: Verify.** Run `npm run build && npm test`.
      Expected: build lists `○ /` as static; vitest reports 1 passed.
- [ ] **Step 8:** Commit: `chore: replace starter template with Next 16 + Tailwind 4 scaffold`

### Task 2: Site shell (nav, theme toggle, footer, layout primitives)

**Files:**

- Create:
  - `lib/site.ts`
  - `components/site/ThemeProvider.tsx`, `ThemeToggle.tsx`, `SiteNav.tsx`, `Footer.tsx`, `Container.tsx`, `SectionRow.tsx`
- Modify: `app/layout.tsx`

**Interfaces:**

- Produces:

  - `site: { url: string; name: 'Chris Elias'; title: string; description: string; email: string; social: { linkedin: string; medium: string; github: string } }` from `lib/site.ts`
  - `<Container className?>`: 1080px wrapper with the responsive padding
  - `<SectionRow label: string; children; className?>`: top border `border-line`, 200px label column (accent square + uppercase 13px muted label), content column. Matches the "The problem" rows in Project.dc.html.
  - `<SiteNav/>`, `<Footer/>`: used only by the layout

- [ ] **Step 1:** Write `lib/site.ts` with the values from Global Constraints. `title` is `'Chris Elias'`; `description` is a placeholder sentence for Chris to edit.
- [ ] **Step 2: Build the components from the NAV and FOOTER blocks of `Post.dc.html`.**
  - Nav links: About → `/#about`, Experience → `/experience`, Writing → `/writing`, Projects → `/projects`, Elsewhere → `#elsewhere`. The Résumé pill goes to `/experience`.
  - Logo: 16px accent square with 5px radius, plus "Chris Elias".
  - `ThemeToggle` is a client component using `useTheme().resolvedTheme`. It renders nothing until mounted, to avoid a hydration mismatch, and keeps a fixed width so the nav doesn't shift.
  - Footer is always `#111` with `id="elsewhere"`. Its links come from `site.social` plus a `mailto:`, with the copy "© Chris Elias" and "Everything I publish on Medium and LinkedIn also appears in Writing."
  - Under 640px the nav wraps as it does in `Home5Mobile.dc.html`.
- [ ] **Step 3:** Put `ThemeProvider` (`attribute="class" defaultTheme="system" enableSystem`), `SiteNav`, `<main>` and `Footer` in `app/layout.tsx`. Body classes: `bg-bg text-ink font-sans antialiased`.
- [ ] **Step 4: Verify.**
  - Run `npm run dev`, open `/` at 1360px and 390px, and toggle the theme.
  - Expected: nav and footer match the boards in both themes. The toggle label flips, and the theme survives a reload without a flash.
  - `npm run build` passes.
- [ ] **Step 5:** Commit: `feat: site shell with nav, theme toggle and footer`

### Task 3: Content library (TDD)

**Files:**

- Create:
  - `lib/content/schema.ts`, `lib/content/index.ts`, `lib/content/format.ts`
  - Fixtures:
    - `lib/content/__fixtures__/good/writing/{alpha,beta,gamma,draft-one}/index.mdx`
    - `lib/content/__fixtures__/good/writing/empty-folder/` (with a `.gitkeep`) and `lib/content/__fixtures__/good/writing/.DS_Store`
    - `lib/content/__fixtures__/good/projects/{lib-x,app-y}/index.mdx`
    - `lib/content/__fixtures__/bad-topic/writing/oops/index.mdx`
- Test: `lib/content/content.test.ts`
- Delete: `lib/smoke.test.ts`

**Interfaces:**

- Produces (exact names; later tasks rely on them):

```ts
// schema.ts
export const TOPICS = ['Tech', 'Leadership', 'Projects'] as const
export type Topic = (typeof TOPICS)[number]
export type CrossPosts = { medium?: string; linkedin?: string }
export type ArticleMeta = {
  slug: string
  title: string
  description: string
  date: string /* 'YYYY-MM-DD' */
  topic: Topic
  draft: boolean
  hero?: string
  crossPosts?: CrossPosts
  project?: string
  readMinutes: number
}
export type ProjectMeta = {
  slug: string
  title: string
  summary: string
  role: string
  year: number
  team: string
  stack: string[]
  links: { github?: string; docs?: string; live?: string }
  featured: boolean
  article?: string
  results: { value: string; label: string }[]
}
// index.ts — every loader takes opts?: { root?: string; includeDrafts?: boolean }
// root defaults to path.join(process.cwd(), 'content'); includeDrafts defaults to showDrafts()
export class ContentError extends Error {}
export function showDrafts(): boolean
export function getArticles(opts?): ArticleMeta[] // newest first
export function getArticle(slug: string, opts?): ArticleMeta | undefined
export function getRelated(slug: string, count = 3, opts?): ArticleMeta[]
export function getProjects(opts?): ProjectMeta[] // featured first, then year desc, then title
export function getProject(slug: string, opts?): ProjectMeta | undefined
export function getProjectArticle(project: ProjectMeta, opts?): ArticleMeta | undefined
export function crossPostLinks(meta: ArticleMeta): { label: 'Medium' | 'LinkedIn'; href: string }[]
// format.ts
export function formatDate(date: string, style: 'long' | 'short' = 'long'): string
```

- [ ] **Step 1: Write fixtures.** In date order newest-first: alpha (2026-12-01, Tech), beta (2026-11-20, Leadership), gamma (2026-11-10, Tech), draft-one (2026-12-05, Tech, `draft: true`).
  - alpha has `crossPosts: { medium: https://medium.com/@chriselias/alpha }`. Leave all dates as unquoted YAML dates.
  - Projects: lib-x has `featured: true, year: 2024, article: draft-one`; app-y has `year: 2025, article: beta`.
  - bad-topic/oops has `topic: Cooking`.
- [ ] **Step 2: Write the failing tests** in `content.test.ts`. Use `root: path.join(__dirname,'__fixtures__/good')` unless stated.

```ts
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
  expect(getArticle('alpha', { root })!.readMinutes).toBeGreaterThanOrEqual(1)
})
it('related prefers same topic, excludes self and drafts', () => {
  expect(getRelated('alpha', 3, { root, includeDrafts: false }).map((a) => a.slug)).toEqual([
    'gamma',
    'beta',
  ])
})
it('orders projects featured first, then year desc', () => {
  expect(getProjects({ root }).map((p) => p.slug)).toEqual(['lib-x', 'app-y'])
})
it('hides a project article link that points at a draft', () => {
  const p = getProject('lib-x', { root })!
  expect(getProjectArticle(p, { root, includeDrafts: false })).toBeUndefined()
  expect(
    getProjectArticle(getProject('app-y', { root })!, { root, includeDrafts: false })!.slug
  ).toBe('beta')
})
it('crossPostLinks returns only the platforms that are set', () => {
  expect(crossPostLinks(getArticle('alpha', { root })!)).toEqual([
    { label: 'Medium', href: 'https://medium.com/@chriselias/alpha' },
  ])
  expect(crossPostLinks(getArticle('beta', { root })!)).toEqual([])
})
it('bad frontmatter throws ContentError naming file and field', () => {
  const bad = path.join(__dirname, '__fixtures__/bad-topic')
  expect(() => getArticles({ root: bad })).toThrowError(ContentError)
  expect(() => getArticles({ root: bad })).toThrowError(/writing\/oops\/index\.mdx.*topic/)
})
it('formatDate shows the written day regardless of TZ', () => {
  process.env.TZ = 'America/Los_Angeles'
  expect(formatDate('2026-12-01')).toBe('December 1, 2026')
  expect(formatDate('2026-12-01', 'short')).toBe('Dec 2026')
})
it('showDrafts is false only in Vercel production', () => {
  vi.stubEnv('VERCEL_ENV', 'production')
  expect(showDrafts()).toBe(false)
  vi.stubEnv('VERCEL_ENV', 'preview')
  expect(showDrafts()).toBe(true)
  vi.unstubAllEnvs()
})
```

- [ ] **Step 3:** Run `npm test`. Expected: FAIL, modules not found.
- [ ] **Step 4: Implement `schema.ts`, `format.ts` and `index.ts`.**
  - Zod: `date` accepts `Date | string` and transforms to `YYYY-MM-DD` using UTC getters. `draft` defaults to false, `featured` to false, `results` to `[]`, URLs use `z.url()`.
  - Folders: read with `fs.readdirSync(..., { withFileTypes: true })` and keep only directories that contain `index.mdx`.
  - Read time: `reading-time` on the body with `import`/`export` lines stripped, then `Math.max(1, Math.round(minutes))`.
  - Errors: on a zod failure, throw `ContentError` with message `` `${relativePath}: ${issue.path.join('.')} — ${issue.message}` `` for each issue.
  - `formatDate`: `Intl.DateTimeFormat('en-US', { timeZone: 'UTC', ... })`.
  - `getRelated`: same-topic articles newest first, then other topics newest first, sliced to `count`.
- [ ] **Step 5:** Run `npm test`. Expected: all pass.
- [ ] **Step 6:** Commit: `feat: content library with validated frontmatter`

### Task 4: MDX pipeline and the article page

**Files:**

- Modify: `next.config.ts`
- Create:
  - `mdx-components.tsx`
  - `components/mdx/{PullQuote,Figure,Callout,Demo,CodeBlock,BulletList}.tsx`
  - `components/writing/{TopicPill,CrossPostCard,AuthorBlock,PostRow}.tsx`
  - `app/writing/[slug]/page.tsx`
  - `content/writing/hello-world/index.mdx`, `content/writing/hello-world/hero.jpg`, `content/writing/hello-world/Counter.tsx`

**Interfaces:**

- Consumes: `getArticles`, `getArticle`, `getRelated`, `crossPostLinks`, `formatDate` (Task 3); `Container`, `SectionRow`, `site` (Task 2)
- Produces:

  - `<PostRow post: ArticleMeta />`: date, title, "topic · N min" row from the Writing/Post boards
  - `<TopicPill topic: Topic />`
  - MDX globals `PullQuote`, `Figure`, `Callout`, `Demo`, usable in any `.mdx` without importing
  - `<Demo title?: string; children>`: bordered frame labelled "Live demo"; children are client components

- [ ] **Step 1: Configure `next.config.ts` MDX options, using string plugin names:**
  - `remarkPlugins: ['remark-frontmatter', 'remark-gfm', 'remark-mdx-images']`
  - `rehypePlugins: ['rehype-slug', ['rehype-pretty-code', { theme: 'vesper', keepBackground: false }]]`
  - Pick another Shiki dark theme if `vesper` reads poorly; keywords should read accent-ish on `#111`. Tune with CSS overrides on `[data-rehype-pretty-code-figure]` in `globals.css`.
- [ ] **Step 2: Write `mdx-components.tsx` with `useMDXComponents`.**
  - `h2` → 30px/700/-0.02em, margins 48/16
  - `p` → 19px `text-body` mb-24
  - `ul` → `BulletList` (accent 10px squares)
  - `blockquote` → `PullQuote`
  - `img` → `next/image` with the imported static src, `alt` required, and `title` rendered as caption via `Figure`
  - `pre` → `CodeBlock` wrapper (rounded 12px, `bg-code-bg`, `border-[#2E2E2E]`, 14px mono)
  - `a` → underline on hover
  - Also expose `PullQuote, Figure, Callout, Demo`.
  - Styles come from the ARTICLE BODY block of `Post.dc.html`.
- [ ] **Step 3: Write `content/writing/hello-world/index.mdx`, a sample using every element:**
  - frontmatter (`topic: Tech`, `date: 2026-12-06`, `description`, `hero: ./hero.jpg`, `crossPosts.linkedin`)
  - two h2 sections, a 3-item list, a blockquote, a `tsx` code fence, `![A desk](./hero.jpg "Caption")`
  - `import Counter from './Counter'` with `<Demo title="Counter"><Counter/></Demo>`
  - `Counter.tsx` is a `'use client'` button that counts clicks.
  - `hero.jpg`: any small royalty-free image under 300 KB.
- [ ] **Step 4: Build `app/writing/[slug]/page.tsx` as a server component.**
  - `generateStaticParams` returns slugs from `getArticles()`, and `dynamicParams = false`.
  - The page calls `getArticle(slug)` (`notFound()` if missing), then `const { default: Body } = await import(\`@/content/writing/${slug}/index.mdx\`)`.
  - Render, following `Post.dc.html`:
    - header: back link, topic pill, date, read time, 64px h1, 22px standfirst
    - a rail inside `SectionRow`-style layout: Published, Topic, and "Also on" only when `crossPostLinks` is non-empty
    - the body (max-w 700)
    - `CrossPostCard` only when links exist, with buttons for only those links and the heading "Also published on Medium and LinkedIn" adjusted to the platforms present
    - `AuthorBlock` using placeholder role copy from the board
    - a "Keep reading" `SectionRow` with `getRelated(slug)` mapped to `PostRow`, hidden when empty
  - `generateMetadata`: title, description, `alternates.canonical = \`${site.url}/writing/${slug}\``, `openGraph.type = 'article'`.
  - If Turbopack rejects the template-literal dynamic import, generate `content/writing/registry.generated.ts` (slug → `() => import(...)`) from a `predev`/`prebuild` script instead. Record which you used in the commit message.
- [ ] **Step 5: Verify.**
  - `npm run build`. Expected: `● /writing/[slug]` lists `/writing/hello-world`.
  - `npm run dev`, open `/writing/hello-world` at 1360px and 390px in both themes, and compare with `Post.dc.html`.
  - Expected:
    - the code is highlighted
    - the image is served from `/_next/image`
    - the counter increments
    - only a LinkedIn "Also on" link shows
    - the page source has a canonical tag
- [ ] **Step 6: Verify.** Temporarily set `topic: Cooking` and run `npm run build`.
      Expected: fails with `writing/hello-world/index.mdx: topic — …`. Revert.
- [ ] **Step 7:** Commit: `feat: MDX pipeline and article page`

### Task 5: Writing index

**Files:**

- Create: `app/writing/page.tsx`, `components/writing/TopicFilter.tsx`

**Interfaces:**

- Consumes: `getArticles`, `TOPICS`, `PostRow`, `TopicPill`

- [ ] **Step 1: Build the page from `Writing.dc.html`.**
  - The server component passes `getArticles()` to the client `TopicFilter`.
  - `TopicFilter` renders chips (All + `TOPICS`) and keeps the selected topic in the `?topic=` query param. Use `useSearchParams` inside a `<Suspense>` boundary so the route stays static.
  - Filtering happens in the browser on the list it was given.
  - The latest post is emphasised as on the board.
  - "Also on" marks come from `crossPostLinks` (the design change: no external-source badges).
  - An empty filter result shows "Nothing here yet."
- [ ] **Step 2: Verify.**
  - `npm run build`. Expected: `○ /writing` is static.
  - In dev, clicking Leadership updates the URL and the list, and reloading `/writing?topic=Tech` keeps the filter.
- [ ] **Step 3:** Commit: `feat: writing index with topic filter`

### Task 6: Projects index and project page

**Files:**

- Create:
  - `app/projects/page.tsx`, `app/projects/[slug]/page.tsx`
  - `components/projects/{ProjectCard,FactStrip,ResultFigures}.tsx`
  - `content/projects/sample-library/index.mdx`

**Interfaces:**

- Consumes: `getProjects`, `getProject`, `getProjectArticle` (Task 3); MDX pipeline (Task 4)

- [ ] **Step 1: Write the sample project.**
  - Frontmatter has every field: `article: hello-world`, three `results`, `links.github`, `featured: true`.
  - Body sections are h2s "The problem", "What I built", "What I learned".
- [ ] **Step 2: Build `/projects/[slug]` following `Project.dc.html`.**
  - Header: back link, "Featured project" pill when `featured`, title, summary, link buttons for only the links that are set.
  - `FactStrip`: Role/Year/Team/Stack (stack joined with `·`).
  - The MDX body renders in a content column. Each h2 becomes a `SectionRow` label: implement by mapping `h2` within project pages to a `ProjectSection` that closes the previous row, or simply render the body in one `SectionRow` labelled "Case study". Pick the simpler one that matches the board visually.
  - `ResultFigures` appears only when `results.length > 0`.
  - The footer row shows "Read the case-study article →" only when `getProjectArticle` returns one.
  - Static params, dynamic import and metadata work as in Task 4.
- [ ] **Step 2b:** Build `/projects` following `Projects.dc.html`, using `ProjectCard` for each `getProjects()` entry.
- [ ] **Step 3: Verify.**
  - `npm run build` lists `/projects/sample-library`.
  - In dev, both pages match their boards in both themes.
  - With `hello-world` set to `draft: true` and `VERCEL_ENV=production npm run build && npm start`, the case-study link is gone. Revert.
- [ ] **Step 4:** Commit: `feat: projects index and project write-up page`

### Task 7: Home and Experience

**Files:**

- Create: `content/experience.ts`, `app/experience/page.tsx`
- Modify: `app/page.tsx`

**Interfaces:**

- Consumes: `getArticles`, `getProjects`, `PostRow`, `ProjectCard`, `SectionRow`
- Produces: `experience: { roles: { company: string; title: string; start: string; end: string | 'Present'; summary: string; highlights: string[] }[]; skills: string[] }` from `content/experience.ts`

- [ ] **Step 1: Build `app/page.tsx` from `Home5.dc.html`, keeping the board's sections and copy placeholders.**
  - Latest writing comes from `getArticles().slice(0, N)`, with N as on the board.
  - Featured projects are `getProjects().filter(p => p.featured)`.
  - The about section has `id="about"`.
  - Check against `Home5Dark.dc.html` and `Home5Mobile.dc.html`.
- [ ] **Step 2:** Write `content/experience.ts` with board placeholder roles, typed as above.
  - Chris replaces this later from the "Chris Elias Resume (2026 rewrite)" artifact (`7001635c-4f0d-4725-8020-d015bd5dd606`).
  - Do not invent employment history.
- [ ] **Step 3:** Build `app/experience/page.tsx` from `Experience.dc.html`.
- [ ] **Step 4: Verify.**
  - `npm run build`: `/` and `/experience` are static.
  - In dev, both match their boards at 1360px and 390px in both themes, and the nav "About" link scrolls to `#about`.
- [ ] **Step 5:** Commit: `feat: home and experience pages`

### Task 8: Feeds, SEO, OG images, 404, analytics

**Files:**

- Create: `app/rss.xml/route.ts`, `app/sitemap.ts`, `app/robots.ts`, `app/writing/[slug]/opengraph-image.tsx`, `app/not-found.tsx`
- Modify: `app/layout.tsx` (metadata base, RSS alternate, GA), `.env.example`

**Interfaces:**

- Consumes: `getArticles`, `getArticle`, `getProjects`, `site`

- [ ] **Step 1: RSS.** `app/rss.xml/route.ts` sets `export const dynamic = 'force-static'` (static, not dynamic) and uses `feed` to build RSS 2.0 from `getArticles()`, with title, link, description and date.
- [ ] **Step 2: Sitemap and robots.**
  - `sitemap.ts` covers static routes, `getArticles()` and `getProjects()`.
  - `robots.ts` allows everything and points to the sitemap.
  - Because both use the draft-aware loaders, drafts drop out in production.
- [ ] **Step 3: OG image.** `opengraph-image.tsx` uses `ImageResponse` at 1200×630: `#FAFAFA` background, 48px accent square with radius 12, title at 72px/700 `#111`, and "chriselias.com · {topic}" at 28px `#5E5E5E`. Inter 700 is loaded via `fetch` of the Google Fonts TTF at build time. `generateStaticParams` is shared with the page.
- [ ] **Step 4: Layout and 404.**
  - Layout: `metadataBase: new URL(site.url)`, `alternates.types['application/rss+xml'] = '/rss.xml'`, and `<GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID!} />` rendered only when the ID is set.
  - `not-found.tsx`: nav-consistent page with a "← Back to writing" link.
  - `.env.example`: `NEXT_PUBLIC_GA_ID=`.
- [ ] **Step 5: Verify.**
  - `npm run build && npm start`.
  - `curl -s localhost:3000/rss.xml | head` shows `<rss` and `hello-world`.
  - `/sitemap.xml` lists articles and projects.
  - `/writing/hello-world/opengraph-image` returns a PNG.
  - `/nope` shows the 404.
  - With `NEXT_PUBLIC_GA_ID` set, the page loads gtag with no CSP violations in the console.
- [ ] **Step 6:** Commit: `feat: rss, sitemap, og images, 404 and analytics`

### Task 9: Publishing workflow

**Files:**

- Create: `templates/article.mdx`, `scripts/new-article.ts`, `.claude/skills/publish-article/SKILL.md`
- Test: `scripts/new-article.test.ts`
- Modify: `package.json` (`"new:article": "tsx scripts/new-article.ts"`), `CLAUDE.md`

**Interfaces:**

- Produces:

  - `slugify(title: string): string`
  - `createArticle(opts: { title: string; topic?: Topic; root?: string; today?: string }): string`, which returns the new folder path and throws if it exists

- [ ] **Step 1: Write the failing tests.**

```ts
it('slugifies titles', () => {
  expect(slugify('Hiring Engineers: What I Got Wrong!')).toBe('hiring-engineers-what-i-got-wrong')
})
it('creates a draft article from the template', () => {
  const dir = createArticle({ title: 'Test Post', root: tmp, today: '2026-12-06' })
  const src = fs.readFileSync(path.join(dir, 'index.mdx'), 'utf8')
  expect(src).toMatch(/title: "Test Post"/)
  expect(src).toMatch(/draft: true/)
  expect(src).toMatch(/date: 2026-12-06/)
})
it('refuses to overwrite an existing article', () => {
  createArticle({ title: 'Dup', root: tmp })
  expect(() => createArticle({ title: 'Dup', root: tmp })).toThrow(/exists/)
})
it('the template passes schema validation', () => {
  createArticle({ title: 'Valid', root: tmp, today: '2026-12-06' })
  expect(getArticle('valid', { root: tmpContentRoot, includeDrafts: true })).toBeDefined()
})
```

- [ ] **Step 2:** Run `npm test`. Expected: FAIL.
- [ ] **Step 3: Implement.**
  - `templates/article.mdx` has `{{title}} {{date}} {{topic}}` placeholders, `draft: true`, `description: ""`, and a commented guide to `PullQuote`/`Figure`/`Demo`/colocated images.
  - The CLI is `npm run new:article "Title" [Topic]`. It prints the path and the next steps.
  - The template's `description: ""` must pass validation (allow empty strings in drafts only, or use a placeholder sentence). Make the test above pass.
- [ ] **Step 4:** Run `npm test`. Expected: PASS.
- [ ] **Step 5: Write `.claude/skills/publish-article/SKILL.md`.** Frontmatter `name: publish-article` and a description triggering on "new article", "publish", "review my post", "cross-post". Body covers four modes:
  - **Draft:** branch `post/<slug>`, `npm run new:article`, and help write it in Chris's voice.
  - **Review:**
    - Suggest edits instead of silently rewriting.
    - Check that `description` is set and every image has alt text.
    - Images over 500 KB are resized to 2000px wide using `sharp`.
    - External links return 2xx via `curl -sI`.
    - `npm test && npm run build` pass.
  - **Publish:**
    - Set `draft: false` and the date to today.
    - Commit, push, `gh pr create` with a body written using `/mattpocock-skills:pr`.
    - Report the Vercel preview URL (`gh pr checks` / the deployment comment).
    - Never merge.
  - **Cross-post (after merge):**
    - Medium: point Chris to Medium → "Import a story" with the live URL, which sets the canonical link.
    - LinkedIn: produce paste-ready article text ending "Originally published at <url>", plus a 2–3 line teaser post.
    - Once Chris sends the URLs, add `crossPosts` in a follow-up PR.
- [ ] **Step 6:** Add a `## Content` section to `CLAUDE.md`:
  - where articles live
  - the frontmatter fields
  - "use the publish-article skill for new or publishing articles"
  - "never merge PRs"
- [ ] **Step 7: Verify.**
  - `npm test` passes.
  - `npm run new:article "Dry Run"` then `npm run build` succeeds, with the draft listed on `/writing` in dev.
  - Delete `content/writing/dry-run`.
- [ ] **Step 8:** Commit: `feat: article scaffolding script and publish-article skill`

### Task 10: Final pass

- [ ] **Step 1: Verify.**
  - Run `npm run lint && npm test && npm run build`. Expected: all green, every route `○` or `●`, none `ƒ`.
  - Screenshot each route against its board at 1360px and 390px, light and dark, using the Chrome tools. Fix drift.
- [ ] **Step 2: Hand over.** Push `redesign` and open a PR to `main`. Its description lists what Chris must supply before merging:
  - home and about copy
  - `content/experience.ts`
  - the first real project and article
  - Medium handle
  - deleting `hello-world` and `sample-library`
  - `NEXT_PUBLIC_GA_ID` in Vercel env
