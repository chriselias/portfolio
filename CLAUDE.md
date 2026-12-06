## Agent skills

### Issue tracker

Issues are tracked in GitHub Issues for chriselias/portfolio, using the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Uses the five default triage labels (needs-triage, needs-info, ready-for-agent, ready-for-human, wontfix). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.

## Content

- Articles: `content/writing/<slug>/index.mdx`. Projects: `content/projects/<slug>/index.mdx`. Résumé data: `content/experience.ts`.
- Images and live demo components live in the same folder as the MDX that uses them.
- Article frontmatter: `title`, `description`, `date` (YYYY-MM-DD), `topic` (Tech | Leadership | Projects), `draft`, optional `hero`, `crossPosts.{medium,linkedin}`, `project`. Project frontmatter: see `lib/content/schema.ts`.
- `draft: true` shows on dev and preview deploys, never in production.
- For new, reviewed, published or cross-posted articles, use the `publish-article` skill (`.claude/skills/publish-article/SKILL.md`).
- Never merge PRs. Merging to `main` publishes the site.
