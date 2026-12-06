# Portfolio rebuild: writing-first site from the "Site Redesign (Blog-First)" design

## Context

chriselias.com is still the 2022 `tailwind-nextjs-starter-blog` template (Next 12, React 17, JS). `data/blog/` holds only the template's sample posts, and the only custom work is the home page, `components/RecentWork.js`, `data/projectsData.js` and a test page, `pages/iframe.js`. Chris has finished a redesign in Claude (artifact "Chris Elias – Site Redesign (Blog-First)", slug `830622f0-5a42-4dbd-a181-b91189b0589b`). The final boards are Home v5 (light/dark, desktop/mobile), Writing, Post (article), Projects, Project write-up and Experience.

**Why:** the site becomes the home for Chris's professional articles (1–2 a week, with images) and a showcase for code and apps, with live demos. Publishing has to take little effort, and Claude helps review and publish.

**Decisions made with Chris:**

1. **The site holds the original** of every article. Medium and LinkedIn get copies that link back to it.
2. **Content is MDX files in this repo.** Publishing means a PR, a Vercel preview, then a merge. No CMS.
3. **Interactive pieces are custom live demos**: React components written for a particular article or project and rendered inline. No editable code playgrounds, no embedded deployed apps.

## Goals / non-goals / anti-goals

- **Goals:**
  - Faithfully build the six designed pages, in light and dark and on mobile.
  - Adding an article is "create a folder, write MDX, drop images in, open a PR".
  - Claude can draft, review, check and publish end to end.
  - Readers can see live demos inline.
- **Non-goals (for now):**
  - CMS or browser editor (Keystatic can be added later on top of the same files)
  - Sandpack playgrounds or iframe app embeds
  - Comments, newsletter, search, i18n
  - Automated posting to Medium/LinkedIn (no usable public APIs)
- **Anti-goals:**
  - Anything that makes a new post need code changes outside its own folder
  - A second system to log into
  - A heavy JS bundle on article pages (demos must stay islands)

## Approaches considered

- **A. MDX in repo, published via PR (chosen):** Claude works directly on files. Live components and images sit in the same folder as the article. There's a free preview per PR and no added cost.
- **B. Headless CMS:** web editing and image hosting, but adds an account, publishing through an API, and awkward embedding of live components. Rejected: Chris writes with Claude in a repo.
- **C. MDX plus a git-backed browser editor (Keystatic):** kept as a possible later addition. Nothing needs to move to adopt it.

## Architecture (Claude's calls unless noted)

**Stack:**

- Latest stable Next.js (App Router), React 19 and TypeScript, deployed on Vercel as today
- Tailwind CSS v4 and `next-themes` (class strategy) for the light/dark toggle
- Inter via `next/font`
- Fully static (SSG); no server runtime is needed

**Rebuild approach:**

- Work on a `redesign` branch and replace the template in place (same repo, same Vercel project and domain).
- Delete `pages/`, `layouts/`, `lib/`, `scripts/`, `data/blog`, `data/authors`, the newsletter APIs, the comments/analytics component zoo, and the starter README.
- Nothing worth migrating exists. The old `projectsData.js` entries (Goldn etc.) are not migrated; Chris writes new project write-ups.

**Content layout:**

```
content/
  writing/<slug>/index.mdx      # article; images and demo components live beside it
  writing/<slug>/hero.jpg
  writing/<slug>/Demo.tsx       # optional live demo, imported in the MDX
  projects/<slug>/index.mdx     # project write-up, same pattern
  experience.ts                 # roles/résumé data for /experience (typed TS, not MDX)
```

**MDX pipeline:**

- `@next/mdx` compiles MDX in the bundler, so `import Demo from './Demo'` inside an article just works.
  - That's why it's preferred over `next-mdx-remote`, which can't import modules.
- Each route loads its page with `await import(\`@/content/writing/${slug}/index.mdx\`)`and gets its slugs from`generateStaticParams`.
- Plugins:
  - `remark-gfm`
  - `remark-frontmatter` and `remark-mdx-frontmatter`
  - `remark-mdx-images`, which turns `![alt](./img.jpg)` into imports so `next/image` gets real dimensions and optimisation
  - `rehype-slug`
  - `rehype-pretty-code` (Shiki), for build-time syntax highlighting themed to the design's code block (accent-coloured keywords on `#111`)
- `mdx-components.tsx` maps markdown elements to designed components:
  - `h2` styled per the design
  - `img` → `next/image` with optional caption
  - `blockquote` → the lime-highlight pull quote
  - `ul > li` → the accent-square bullet list
  - `pre` → the designed code block
- Extra components available in MDX without importing: `<PullQuote>`, `<Figure>`, `<Callout>`, `<Demo>`.
  - `<Demo>` is a frame with a "Live demo" label that wraps any client component.

**Frontmatter (validated with zod at build time; a bad post fails the build with a clear message):**

- Article: `title, description (the standfirst), date, topic: 'Tech' | 'Leadership' | 'Projects', draft?: boolean, hero?: './hero.jpg', crossPosts?: { medium?: url, linkedin?: url }, project?: <project slug>`
- Project: `title, summary, role, year, team, stack[], links: { github?, docs?, live? }, featured?: boolean, article?: <writing slug>, results?: { value, label }[]`
- Read time is calculated, not written by hand.

**Content library (`lib/content.ts`):**

- Reads frontmatter for listings via `gray-matter` and `fs` and validates it with the zod schemas.
- Sorts by date.
- Filters drafts in production: drafts show when `VERCEL_ENV !== 'production'`, so a draft can be reviewed on its PR preview.
- Calculates read time and related posts (same topic first, then most recent).

**Routes (mapped to design boards):**

| Route              | Board                 | Notes                                                                                                                                                                 |
| ------------------ | --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                | Home5 (+Dark, Mobile) | Latest writing, featured projects, about section (`#about`)                                                                                                           |
| `/writing`         | Writing               | Topic chips (All/Tech/Leadership/Projects) filter on the client                                                                                                       |
| `/writing/[slug]`  | Post                  | Side rail (Published, Topic, "Also on" only when `crossPosts` exists); "Also published on" card only when `crossPosts` exists; author block; Keep reading (3 related) |
| `/projects`        | Projects              |                                                                                                                                                                       |
| `/projects/[slug]` | Project               | Role/Year/Team/Stack strip; Results figures from frontmatter; "Read the case-study article" when `article` is set                                                     |
| `/experience`      | Experience            | From `content/experience.ts`; Résumé button in the nav points here                                                                                                    |

Plus:

- `/rss.xml`
- `sitemap.ts` and `robots.ts`
- Per-article Open Graph images via `next/og` in the design's style (title on `#FAFAFA` with a lime square), which matter when shared on LinkedIn
- Canonical URLs on every article
- 404 page

**Design deviation (Claude's call):** the design's Writing list shows "Medium ↗" / "LinkedIn ↗" source badges as if some entries live elsewhere. Because the site holds the original of every article, every entry links to the site. Cross-posts appear as small "Also on Medium / LinkedIn" marks, and the footer line stays.

**Design tokens:** pulled from the boards into Tailwind theme variables.

- Light: `bg #FAFAFA, ink #111111, body #2A2A2A, muted #5E5E5E, line #DDDDDD, codeBg #111111`
- Dark: `bg #0E0E0E, ink #F5F5F5, body #D4D4D4, muted #A3A3A3, line #2E2E2E, codeBg #050505`
- Accent: `#D4F500`
- Layout: 1080px container, 200px label column; the 640px breakpoint rules come from the boards.
- Shared parts: `SiteNav`, `ThemeToggle`, `Footer` ("Elsewhere"), `SectionRow` (the label-column + content layout used everywhere), `TopicPill`, `PostRow`.

**Analytics:** keep Google Analytics, which recent commits were configuring. Use `@next/third-parties/google`, with the ID in an env var. Carry the CSP over into `next.config` headers.

## Publishing workflow with Claude

Project skill `.claude/skills/publish-article/SKILL.md`, referenced from `CLAUDE.md`. Chris says "new article about X" or "publish <slug>".

1. **Draft:** create `content/writing/<slug>/index.mdx` from a template with frontmatter and `draft: true`, on branch `post/<slug>`.
2. **Review pass:**
   - Clarity and structure edit, suggested rather than silently applied, keeping Chris's voice
   - Frontmatter is valid
   - Every image has alt text and sits under about 500 KB (resize with `sharp` if not)
   - Links resolve
   - `npm run build` passes
3. **Publish:** set `draft: false`, set the date, open a PR (using `/mattpocock-skills:pr` for the body), and send Chris the Vercel preview URL. Merging is Chris's step.
4. **Cross-post kit, after the merge:**
   - Medium: use Medium's "Import a story" on the live URL, which sets the canonical link automatically.
   - LinkedIn: produce a ready-to-paste version (article text plus "Originally published at <url>") and a short teaser post.
   - Once Chris posts, Claude adds the `crossPosts` URLs in a small follow-up PR.

Also add `npm run new:article <slug>` (a small script) so Chris can scaffold without Claude.

## Build order

1. Branch `redesign`. Scaffold the new Next.js/TS/Tailwind v4 app in place, remove the template, carry over `public/` favicons and the CSP/GA settings.
2. Design tokens, fonts, theme toggle, `SiteNav`/`Footer`/`SectionRow`, matched against the Home5 boards in light, dark and mobile.
3. Content library and zod schemas, plus Vitest tests (draft filtering, sorting, read time, related posts, schema errors).
4. MDX pipeline and `mdx-components`, plus one sample article covering every element (h2, list, pull quote, code, image, `<Demo>` with a colocated component).
5. Pages: `/writing/[slug]`, `/writing`, `/`, `/projects/[slug]`, `/projects`, `/experience`.
6. RSS, sitemap, OG images, canonical URLs, 404.
7. Publishing skill, article template and `new:article` script. Update `CLAUDE.md`.
8. Real content (Chris): Home and about copy, `experience.ts` from the "Chris Elias Resume (2026 rewrite)" artifact, first project write-up. Delete the sample article.

## Left to the builder

- Exact component breakdown and file names under `components/`
- Picking current versions of the plugins listed above, and swapping any that don't support the chosen Next version (e.g. `remark-mdx-images` alternatives)
- How the topic filter keeps its state (a query param is fine)

## Verification

- `npm run build` succeeds, and every route is prerendered (check the build output lists `/writing/[slug]` paths).
- `npx vitest run` is green for `lib/content`.
- `npm run dev`, then compare each route side by side with its design board in light and dark at 1360px and 390px (use Chrome tools to screenshot).
- A sample article shows: an optimised hero image, a highlighted code block, a pull quote, and a working `<Demo>`. The demo is interactive, and the page loads it as a separate client chunk only.
- `draft: true` article: visible on a Vercel preview deploy, absent from production, RSS and sitemap.
- A broken frontmatter field (e.g. a bad topic) fails the build with a readable error.
- `/rss.xml` validates; `/writing/<slug>/opengraph-image` renders; the canonical tag is present.
- Dry-run the publishing skill end to end on a throwaway article through to a PR with a preview URL.
