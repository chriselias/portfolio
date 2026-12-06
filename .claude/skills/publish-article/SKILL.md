---
name: publish-article
description: Draft, review, publish and cross-post articles on chriselias.com. Use when Chris says "new article", "draft a post", "review my post", "publish <slug>", or "cross-post".
---

# Publish an article

Articles live in `content/writing/<slug>/index.mdx`. Images and live demo components sit in the
same folder. Frontmatter is validated at build time by `lib/content/schema.ts`; a bad field
fails `npm run build` with the file and field named.

Work in one of four modes. Ask which if it isn't clear.

## 1. Draft

1. `git checkout main && git pull`, then `git checkout -b post/<slug>`.
2. `npm run new:article "<Title>" [Tech|Leadership|Projects]` (creates a `draft: true` file).
3. Help Chris write it **in his voice**. Ask for his notes or outline first; don't invent
   opinions, experiences or numbers. Use `##` sections, `>` for one pull quote, and
   `<Demo>` for interactive components (see the comment in the template).

## 2. Review

Suggest edits as a list (quote → suggestion → why). Don't silently rewrite. Then check:

- `description` is set (one or two sentences) and the title is specific.
- Every image has alt text. Images over 500 KB get resized to 2000px wide:
  `node -e "require('sharp')('in.jpg').resize({width:2000,withoutEnlargement:true}).jpeg({quality:82}).toFile('out.jpg')"`.
- External links resolve: `curl -sIL -o /dev/null -w '%{http_code}' <url>` returns 2xx.
- Code blocks have a language (` ```tsx `).
- `npm test && npm run build` pass.

## 3. Publish

1. Set `draft: false` and `date:` to today.
2. Commit, push, and open a PR with `gh pr create`. Write the body with `/mattpocock-skills:pr`.
3. Give Chris the Vercel preview URL (from `gh pr checks` or the Vercel bot comment) so he can
   read the finished page.
4. **Never merge.** Merging is Chris's step and is what publishes.

## 4. Cross-post (after the PR is merged and live)

The site is the original; Medium and LinkedIn get copies.

- **Medium:** tell Chris to use Medium → "Import a story" with the live URL. That sets the
  canonical link back to chriselias.com automatically. (Medium has no usable publishing API.)
- **LinkedIn:** produce two paste-ready blocks:
  1. The article text as plain prose for a LinkedIn article, ending with
     `Originally published at https://chriselias.com/writing/<slug>`.
  2. A 2–3 line teaser post linking to the live URL.
- When Chris sends back the Medium/LinkedIn URLs, add them under `crossPosts:` in the
  frontmatter on a new branch and open a small follow-up PR.
