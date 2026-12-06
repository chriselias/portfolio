import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Container } from '@/components/site/Container'
import { SectionLabel } from '@/components/site/SectionRow'
import { AuthorBlock } from '@/components/writing/AuthorBlock'
import { CrossPostCard } from '@/components/writing/CrossPostCard'
import { PostRow } from '@/components/writing/PostRow'
import { TopicPill } from '@/components/writing/TopicPill'
import { topicHref } from '@/lib/content/topics'
import { crossPostLinks, getArticle, getArticles, getRelated } from '@/lib/content'
import { formatDate } from '@/lib/content/format'
import { site } from '@/lib/site'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return getArticles().map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getArticle(slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `${site.url}/writing/${slug}` },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      url: `${site.url}/writing/${slug}`,
    },
  }
}

function RailItem({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-[12px] font-bold tracking-[0.08em] uppercase">{label}</div>
      <div className="text-ink font-semibold">{children}</div>
    </div>
  )
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const post = getArticle(slug)
  if (!post) notFound()
  const { default: Body } = await import(`@/content/writing/${slug}/index.mdx`)
  const links = crossPostLinks(post)
  const related = getRelated(slug)

  return (
    <article>
      <Container className="enter-stagger pt-12 pb-14">
        <Link href="/writing" className="border-ink text-ink border-b-2 pb-px font-semibold">
          ← All writing
        </Link>
        <div className="text-muted mt-8 flex flex-wrap items-center gap-2.5 text-sm">
          <TopicPill topic={post.topic} link />
          <span>{formatDate(post.date)}</span>
          <span>·</span>
          <span>{post.readMinutes} min read</span>
          {post.draft && <span className="text-ink font-bold">· Draft</span>}
        </div>
        <h1 className="mt-5 max-w-[900px] text-[44px] leading-[1.04] font-bold tracking-[-0.04em] sm:text-[64px] sm:leading-[1.02]">
          {post.title}
        </h1>
        {post.description && (
          <p className="text-muted mt-6 max-w-[720px] text-[22px]">{post.description}</p>
        )}
      </Container>

      <div className="border-line border-t-[1.5px]">
        <Container className="flex flex-wrap gap-x-12 gap-y-8 pt-16 pb-[72px]">
          <aside className="text-muted flex flex-[0_0_100%] flex-col gap-5 text-sm sm:flex-[0_0_200px]">
            <RailItem label="Published">{formatDate(post.date)}</RailItem>
            <RailItem label="Topic">
              <Link href={topicHref(post.topic)} className="text-ink">
                {post.topic}
              </Link>
            </RailItem>
            {links.length > 0 && (
              <RailItem label="Also on">
                <span className="flex flex-col gap-0.5">
                  {links.map((l) => (
                    <a key={l.label} href={l.href} className="text-ink">
                      {l.label} ↗
                    </a>
                  ))}
                </span>
              </RailItem>
            )}
          </aside>
          <div className="max-w-[700px] min-w-0 flex-[1_1_480px]">
            <Body />
            <CrossPostCard links={links} />
            <AuthorBlock />
          </div>
        </Container>
      </div>

      {related.length > 0 && (
        <div className="border-line border-t-[1.5px]">
          <Container className="flex flex-wrap gap-x-12 gap-y-6 pt-16 pb-[72px]">
            <SectionLabel>Keep reading</SectionLabel>
            <div className="flex min-w-0 flex-[1_1_560px] flex-col">
              {related.map((p) => (
                <PostRow key={p.slug} post={p} />
              ))}
            </div>
          </Container>
        </div>
      )}
    </article>
  )
}
