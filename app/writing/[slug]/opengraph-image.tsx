import { ImageResponse } from 'next/og'
import { getArticle, getArticles } from '@/lib/content'
import { loadInterBold } from '@/lib/og-font'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'Article by Chris Elias'

export function generateStaticParams() {
  return getArticles().map((a) => ({ slug: a.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getArticle(slug)
  const title = post?.title ?? 'Chris Elias'
  const footer = `chriselias.com · ${post?.topic ?? 'Writing'}`
  const font = await loadInterBold(title + footer)

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#FAFAFA',
          padding: 72,
          fontFamily: font ? 'Inter' : undefined,
        }}
      >
        <div style={{ width: 48, height: 48, borderRadius: 12, background: '#D4F500' }} />
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            color: '#111111',
            lineHeight: 1.05,
            letterSpacing: '-0.04em',
            display: 'flex',
          }}
        >
          {title}
        </div>
        <div style={{ fontSize: 28, color: '#5E5E5E', display: 'flex' }}>{footer}</div>
      </div>
    ),
    { ...size, fonts: font ? [{ name: 'Inter', data: font, weight: 700, style: 'normal' }] : [] },
  )
}
