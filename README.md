# chriselias.com

Personal site and writing of Chris Elias. Next.js (App Router) + MDX + Tailwind, deployed on Vercel.

## Develop

```bash
npm install
npm run dev
npm test
```

## Add an article

```bash
npm run new:article "My article title" Tech
```

This creates `content/writing/<slug>/index.mdx` as a draft. Put images and any live demo
components in the same folder, set `draft: false`, and open a PR. Merging publishes.
