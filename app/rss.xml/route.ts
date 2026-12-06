import { Feed } from 'feed'
import { getArticles } from '@/lib/content'
import { site } from '@/lib/site'

export const dynamic = 'force-static'

export function GET() {
  const feed = new Feed({
    title: site.title,
    description: site.description,
    id: site.url,
    link: site.url,
    language: 'en',
    copyright: `© ${site.name}`,
    feedLinks: { rss: `${site.url}/rss.xml` },
    author: { name: site.name, link: site.url },
  })
  for (const post of getArticles()) {
    const url = `${site.url}/writing/${post.slug}`
    feed.addItem({
      title: post.title,
      id: url,
      link: url,
      description: post.description,
      date: new Date(`${post.date}T00:00:00Z`),
      category: [{ name: post.topic }],
    })
  }
  return new Response(feed.rss2(), {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  })
}
