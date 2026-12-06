/**
 * Everything personal about the site in one place: identity, contact, and the copy
 * on page headers. The About section lives in content/about.mdx; roles, skills and
 * education live in content/experience.ts.
 *
 * PLACEHOLDERS in [brackets] are for Chris to fill in.
 */

/** A page title with one word highlighted by the lime marker. */
export type Headline = { before: string; highlight: string; after: string }

const title = 'Senior Director of Engineering'
const company = '[Company]'
const writesAbout = 'React, engineering craft and leadership'

export const profile = {
  name: 'Chris Elias',
  title,
  company,
  /** "Senior Director of Engineering at [Company]" */
  role: `${title} at ${company}`,
  writesAbout,
  email: 'chris@chriselias.com',
  social: {
    linkedin: 'https://www.linkedin.com/in/chriselias',
    medium: 'https://medium.com/@chriselias',
    github: 'https://github.com/chriselias',
  },
  /** Shows the "Open to new opportunities" badge on Home and Experience. */
  openToWork: true,

  home: {
    headline: {
      before: 'Chris Elias builds software and',
      highlight: 'leads',
      after: 'the teams behind it.',
    } satisfies Headline,
    intro: `${title} at ${company}. I write about ${writesAbout}.`,
  },

  intros: {
    writing: {
      label: 'Writing',
      headline: { before: 'Notes on', highlight: 'tech', after: 'and leadership.' },
      intro:
        'Articles on React, engineering craft and leading teams. Everything is published here first.',
    },
    projects: {
      label: 'Projects',
      headline: {
        before: 'Things I have',
        highlight: 'built',
        after: ', and what they taught me.',
      },
      intro:
        '[One or two sentences on the kind of work you build and how you choose it.] Each project has a write-up covering the problem, the approach and what I would do differently.',
    },
    experience: {
      label: 'Experience',
      headline: {
        before: '[X] years building software and',
        highlight: 'leading',
        after: 'teams.',
      },
      intro: `${title} at ${company}. [One sentence on the kind of work and teams you are looking for next.]`,
    },
    notFound: {
      label: '404',
      headline: { before: 'That page', highlight: "isn't", after: 'here.' },
      intro: 'It may have moved, or never existed.',
    },
  } satisfies Record<string, { label: string; headline: Headline; intro: string }>,

  /** Shown under every article. */
  authorBio: `${title} at ${company}. I write about ${writesAbout}.`,
} as const
