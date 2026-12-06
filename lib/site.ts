import { profile } from '@/content/profile'

const headline = profile.home.headline

/** Site-level settings. Personal details come from content/profile.ts. */
export const site = {
  url: 'https://chriselias.com',
  name: profile.name,
  title: profile.name,
  description: `${headline.before} ${headline.highlight} ${headline.after} Writing on ${profile.writesAbout}.`,
  role: profile.role,
  email: profile.email,
  social: profile.social,
} as const

export const elsewhere = [
  { label: 'LinkedIn', href: site.social.linkedin },
  { label: 'Medium', href: site.social.medium },
  { label: 'GitHub', href: site.social.github },
  { label: 'Email', href: `mailto:${site.email}` },
] as const
