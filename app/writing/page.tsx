import type { Metadata } from 'next'
import { Suspense } from 'react'
import { Container } from '@/components/site/Container'
import { SectionLabel, SectionRow } from '@/components/site/SectionRow'
import { TopicFilter, TopicFilterFallback } from '@/components/writing/TopicFilter'
import { getArticles } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Writing',
  description: 'Articles on React, engineering craft and leading teams.',
}

export default function WritingPage() {
  const posts = getArticles()
  return (
    <>
      <Container className="pt-16 pb-16">
        <SectionLabel>Writing</SectionLabel>
        <h1 className="mt-5 max-w-[900px] text-[46px] leading-[1.02] font-bold tracking-[-0.045em] sm:text-[72px] sm:leading-none">
          Notes on{' '}
          <span className="rounded-[10px] bg-accent px-3 text-[#111111]">tech</span> and
          leadership.
        </h1>
        <p className="mt-6 max-w-[660px] text-[21px] text-body">
          Articles on React, engineering craft and leading teams. Everything is published here
          first.
        </p>
        <div className="mt-7 flex flex-wrap gap-5 font-semibold">
          <a href="/rss.xml" className="border-b-[3px] border-accent pb-0.5 text-ink">
            RSS
          </a>
        </div>
      </Container>
      <SectionRow label="All posts" className="pt-14 pb-20">
        <Suspense fallback={<TopicFilterFallback posts={posts} />}>
          <TopicFilter posts={posts} />
        </Suspense>
        <div className="border-t border-line pt-6 text-sm text-muted">
          Posts marked “Also on” are mirrored to Medium or LinkedIn.
        </div>
      </SectionRow>
    </>
  )
}
