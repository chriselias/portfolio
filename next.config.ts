import createMDX from '@next/mdx'
import type { NextConfig } from 'next'

// React dev tooling needs eval(); production never does.
const devEval = process.env.NODE_ENV === 'development' ? " 'unsafe-eval'" : ''

const ContentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${devEval} https://www.googletagmanager.com`,
  "style-src 'self' 'unsafe-inline'",
  'img-src * blob: data:',
  "font-src 'self'",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com",
  "frame-ancestors 'none'",
].join('; ')

const securityHeaders = [
  { key: 'Content-Security-Policy', value: ContentSecurityPolicy },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
]

// Code theme matching the design: lime keywords on #111, everything else near-white.
const codeTheme = {
  name: 'chriselias',
  type: 'dark',
  colors: { 'editor.background': '#111111', 'editor.foreground': '#EDEDED' },
  tokenColors: [
    { settings: { foreground: '#EDEDED' } },
    {
      scope: ['comment', 'punctuation.definition.comment'],
      settings: { foreground: '#8A8A8A', fontStyle: 'italic' },
    },
    {
      scope: ['keyword', 'storage', 'storage.type', 'storage.modifier', 'keyword.control'],
      settings: { foreground: '#D4F500' },
    },
    { scope: ['string', 'string.quoted'], settings: { foreground: '#BFE3FF' } },
    { scope: ['constant.numeric', 'constant.language'], settings: { foreground: '#FFB38A' } },
    {
      scope: ['entity.name.function', 'support.function'],
      settings: { foreground: '#FFFFFF', fontStyle: 'bold' },
    },
    { scope: ['entity.name.tag', 'support.class.component'], settings: { foreground: '#D4F500' } },
  ],
}

// Turbopack needs plugins by package name with JSON-serialisable options.
const withMDX = createMDX({
  options: {
    remarkPlugins: [
      'remark-frontmatter',
      'remark-gfm',
      'remark-unwrap-images',
      'remark-mdx-images',
    ],
    rehypePlugins: [
      'rehype-slug',
      ['rehype-pretty-code', { theme: codeTheme, keepBackground: false }],
    ],
  },
})

// Project pages from the old site. Remove a slug here before reusing it for a new project.
const oldProjectSlugs = [
  'goldn',
  'ohla',
  'project-2',
  'devlinks',
  'review-generation',
  'think-like-a-professor',
]

// URLs from the old site, so existing links and search results don't 404.
const oldSiteRedirects = [
  { source: '/blog', destination: '/writing' },
  { source: '/blog/:path*', destination: '/writing' },
  { source: '/tags', destination: '/writing' },
  { source: '/tags/:path*', destination: '/writing' },
  { source: '/about', destination: '/#about' },
  { source: '/contact', destination: '/#elsewhere' },
  { source: '/static/docs/Chris-Elias-Resume.pdf', destination: '/experience' },
  ...oldProjectSlugs.map((slug) => ({ source: `/projects/${slug}`, destination: '/projects' })),
].map((r) => ({ ...r, permanent: true }))

const nextConfig: NextConfig = {
  pageExtensions: ['ts', 'tsx', 'md', 'mdx'],
  async headers() {
    return [{ source: '/(.*)', headers: securityHeaders }]
  },
  async redirects() {
    return oldSiteRedirects
  },
}

export default withMDX(nextConfig)
