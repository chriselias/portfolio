export const site = {
  url: 'https://chriselias.com',
  name: 'Chris Elias',
  title: 'Chris Elias',
  description:
    'Chris Elias builds software and leads the teams behind it. Writing on React, engineering craft and leadership.',
  role: 'Senior Director of Engineering at [Company]',
  email: 'chris@chriselias.com',
  social: {
    linkedin: 'https://www.linkedin.com/in/chriselias',
    medium: 'https://medium.com/@chriselias',
    github: 'https://github.com/chriselias',
  },
} as const

export const elsewhere = [
  { label: 'LinkedIn', href: site.social.linkedin },
  { label: 'Medium', href: site.social.medium },
  { label: 'GitHub', href: site.social.github },
  { label: 'Email', href: `mailto:${site.email}` },
] as const
