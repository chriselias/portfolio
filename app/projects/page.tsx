import type { Metadata } from 'next'
import { ProjectCard } from '@/components/projects/ProjectCard'
import { Container } from '@/components/site/Container'
import { SectionLabel, SectionRow } from '@/components/site/SectionRow'
import { getProjects } from '@/lib/content'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Things Chris Elias has built, and what they taught him.',
}

export default function ProjectsPage() {
  const projects = getProjects()
  return (
    <>
      <Container className="pt-16 pb-16">
        <SectionLabel>Projects</SectionLabel>
        <h1 className="mt-5 max-w-[900px] text-[46px] leading-[1.02] font-bold tracking-[-0.045em] sm:text-[72px] sm:leading-none">
          Things I have{' '}
          <span className="rounded-[10px] bg-accent px-3 text-[#111111]">built</span>, and what
          they taught me.
        </h1>
        <p className="mt-6 max-w-[660px] text-[21px] text-body">
          [One or two sentences on the kind of work you build and how you choose it.] Each project
          has a write-up covering the problem, the approach and what I would do differently.
        </p>
      </Container>
      <SectionRow label="All projects" className="pt-14 pb-20">
        <div className="-mt-9 flex flex-col">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} first={i === 0} />
          ))}
          {projects.length === 0 && <p className="py-9 text-muted">Write-ups coming soon.</p>}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-7 text-muted">
            <span>More code on GitHub.</span>
            <a href={site.social.github} className="border-b-[3px] border-accent pb-0.5 font-semibold text-ink">
              View GitHub ↗
            </a>
          </div>
        </div>
      </SectionRow>
    </>
  )
}
