/** Kept free of zod (and of any imports) so client components can use it cheaply. */
export const TOPICS = ['Tech', 'Leadership', 'Projects'] as const
export type Topic = (typeof TOPICS)[number]

/** Reads a topic from a URL value in any capitalisation, e.g. `?topic=leadership`. */
export function parseTopic(raw: string | null | undefined): Topic | undefined {
  const value = raw?.trim().toLowerCase()
  return TOPICS.find((t) => t.toLowerCase() === value)
}

/** The Writing page filtered to one topic. */
export function topicHref(topic: Topic): string {
  return `/writing?topic=${topic}`
}

/** The link under a shortened post list, following the active filter. */
export function seeAllLink(topic: Topic | undefined): { href: string; label: string } {
  return topic
    ? { href: topicHref(topic), label: `All ${topic} posts →` }
    : { href: '/writing', label: 'All writing →' }
}
