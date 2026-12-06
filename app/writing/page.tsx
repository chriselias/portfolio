import type { Metadata } from 'next'
import { Suspense } from 'react'
import { PageIntro } from '@/components/site/PageIntro'
import { profile } from '@/content/profile'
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
      <PageIntro copy={profile.intros.writing}>
        <div className="mt-7 flex flex-wrap gap-5 font-semibold">
          <a href="/rss.xml" className="border-accent text-ink border-b-[3px] pb-0.5">
            RSS
          </a>
        </div>
      </PageIntro>
      <SectionRow label="All posts" className="pt-14 pb-20">
        <Suspense fallback={<TopicFilterFallback posts={posts} />}>
          <TopicFilter posts={posts} />
        </Suspense>
        <div className="border-line text-muted border-t pt-6 text-sm">
          Posts marked “Also on” are mirrored to Medium or LinkedIn.
        </div>
      </SectionRow>
    </>
  )
}
