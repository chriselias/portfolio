import Link from 'next/link'
import { Suspense } from 'react'
import { RoleRow } from '@/components/experience/RoleRow'
import { Container } from '@/components/site/Container'
import { SectionRow } from '@/components/site/SectionRow'
import { TopicFilter, TopicFilterFallback } from '@/components/writing/TopicFilter'
import { experience } from '@/content/experience'
import { getArticles, getProjects } from '@/lib/content'
import { elsewhere } from '@/lib/site'

const LATEST = 6

export default function Home() {
  const posts = getArticles()
  const projects = getProjects().slice(0, 2)
  return (
    <>
      <Container id="top" className="pt-16 pb-20 sm:pt-[88px] sm:pb-24">
        {experience.openToWork && (
          <div className="inline-flex items-center gap-2.5 rounded-full border-[1.5px] border-ink py-[7px] pr-4 pl-3 text-sm font-semibold">
            <span className="inline-block size-3 rounded-full border-[1.5px] border-ink bg-accent" />
            Open to new opportunities
          </div>
        )}
        <h1 className="mt-8 max-w-[960px] text-[46px] leading-[1.02] font-bold tracking-[-0.045em] sm:text-[88px] sm:leading-[0.98]">
          Chris Elias builds software and{' '}
          <span className="rounded-[10px] bg-accent px-3 text-[#111111]">leads</span> the teams
          behind it.
        </h1>
        <p className="mt-8 max-w-[660px] text-[21px] text-body">
          Senior Director of Engineering at [Company]. I write about React, engineering craft and
          leadership.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3.5">
          <Link href="/experience" className="rounded-full bg-ink px-7 py-[15px] font-semibold text-bg">
            View résumé
          </Link>
          <Link
            href="/writing"
            className="rounded-full border-2 border-ink px-[26px] py-[13px] font-semibold text-ink"
          >
            Read my writing
          </Link>
          <span className="flex flex-wrap gap-5 text-[15px] font-medium sm:ml-3">
            {elsewhere.map((l) => (
              <a key={l.label} href={l.href} className="text-ink">
                {l.label} ↗
              </a>
            ))}
          </span>
        </div>
      </Container>

      <SectionRow id="about" label="About">
        <div className="flex max-w-[680px] flex-col gap-5 text-[19px] text-body">
          <p>[Paragraph one: what you do and what you care about, in a conversational voice.]</p>
          <p>
            I&apos;m a Senior Director of Engineering at [Company], where [one sentence on your
            focus and team].
          </p>
          <p>[Paragraph three: a personal note. What you do away from the keyboard.]</p>
        </div>
      </SectionRow>

      <SectionRow id="experience" label="Experience">
        <div className="flex flex-col">
          {experience.roles.slice(0, 3).map((r, i) => (
            <RoleRow key={`${r.company}-${r.title}-${i}`} role={r} first={i === 0} compact />
          ))}
          <div className="mt-10">
            <Link href="/experience" className="border-b-[3px] border-accent pb-0.5 font-semibold text-ink">
              View full résumé →
            </Link>
          </div>
        </div>
      </SectionRow>

      <SectionRow id="writing" label="Writing">
        <Suspense fallback={<TopicFilterFallback posts={posts} limit={LATEST} />}>
          <TopicFilter posts={posts} limit={LATEST} />
        </Suspense>
        <div className="flex flex-wrap items-center gap-6 border-t border-line pt-6 font-semibold">
          <Link href="/writing" className="border-b-[3px] border-accent pb-0.5 text-ink">
            All writing →
          </Link>
          <a href="/rss.xml" className="font-medium text-muted">
            RSS
          </a>
        </div>
      </SectionRow>

      <SectionRow id="projects" label="Projects">
        <div className="flex flex-col">
          {projects.map((p, i) => (
            <Link
              key={p.slug}
              href={`/projects/${p.slug}`}
              className={`flex flex-wrap justify-between gap-x-6 gap-y-2 text-ink ${
                i === 0 ? 'pb-7' : 'border-t border-line py-7'
              }`}
            >
              <span className="min-w-0 flex-[1_1_380px]">
                <span className="block text-xl font-semibold tracking-[-0.01em]">{p.title}</span>
                <span className="mt-1 block text-body">{p.summary}</span>
                <span className="mt-2 block text-[13px] text-muted">
                  {[...p.stack, p.year].join(' · ')}
                </span>
              </span>
              {p.featured && (
                <span className="self-start rounded-full bg-accent px-3 py-[3px] text-sm font-bold text-[#111111]">
                  Featured
                </span>
              )}
            </Link>
          ))}
          <Link href="/projects" className="border-t border-line pt-7 font-semibold text-ink">
            All projects →
          </Link>
        </div>
      </SectionRow>
    </>
  )
}
