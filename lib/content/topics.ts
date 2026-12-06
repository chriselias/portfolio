/** Kept free of zod so client components can import it without bundling the schema. */
export const TOPICS = ['Tech', 'Leadership', 'Projects'] as const
export type Topic = (typeof TOPICS)[number]
