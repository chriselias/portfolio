import type { ArticleMeta } from './schema'

export type CrossPostLink = { label: 'Medium' | 'LinkedIn'; href: string }

/** Cross-post links that are actually set, in display order. Safe to import in client code. */
export function crossPostLinks(meta: Pick<ArticleMeta, 'crossPosts'>): CrossPostLink[] {
  const links: CrossPostLink[] = []
  if (meta.crossPosts?.medium) links.push({ label: 'Medium', href: meta.crossPosts.medium })
  if (meta.crossPosts?.linkedin) links.push({ label: 'LinkedIn', href: meta.crossPosts.linkedin })
  return links
}
