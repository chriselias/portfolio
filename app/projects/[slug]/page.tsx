import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { FactStrip } from '@/components/projects/FactStrip'
import { SectionHeading, makeProjectSections } from '@/components/projects/ProjectSections'
import { Container } from '@/components/site/Container'
import { getProject, getProjectArticle, getProjects } from '@/lib/content'
import { site } from '@/lib/site'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return {}
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `${site.url}/projects/${slug}` },
  }
}

const linkLabels = { github: 'View on GitHub ↗', docs: 'Documentation ↗', live: 'Open the app ↗' } as const

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()
  const { default: Body } = await import(`@/content/projects/${slug}/index.mdx`)
  const article = getProjectArticle(project)
  // MDX content without a wrapper returns a fragment of its top-level nodes;
  // ProjectSections regroups them under each `##` heading.
  const sections = Body({ components: { h2: SectionHeading } }) as React.ReactElement<{
    children: React.ReactNode
  }>
  const ProjectSections = makeProjectSections(project.results)
  const links = (Object.keys(linkLabels) as (keyof typeof linkLabels)[]).filter((k) => project.links[k])

  return (
    <article>
      <Container className="pt-12 pb-14">
        <Link href="/projects" className="border-b-2 border-ink pb-px font-semibold text-ink">
          ← All projects
        </Link>
        {project.featured && (
          <div className="mt-8">
            <span className="rounded-full bg-accent px-3 py-[3px] text-[12px] font-bold tracking-[0.06em] text-[#111111] uppercase">
              Featured project
            </span>
          </div>
        )}
        <h1 className="mt-5 max-w-[900px] text-[44px] leading-[1.04] font-bold tracking-[-0.04em] sm:text-[64px] sm:leading-[1.02]">
          {project.title}
        </h1>
        <p className="mt-6 max-w-[720px] text-[22px] text-muted">{project.summary}</p>
        {links.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-3.5">
            {links.map((k, i) => (
              <a
                key={k}
                href={project.links[k]}
                className={
                  i === 0
                    ? 'rounded-full bg-ink px-[26px] py-3.5 font-semibold text-bg'
                    : 'rounded-full border-2 border-ink px-6 py-3 font-semibold text-ink'
                }
              >
                {linkLabels[k]}
              </a>
            ))}
          </div>
        )}
        <FactStrip project={project} />
      </Container>

      <ProjectSections>{sections.props.children}</ProjectSections>

      <div className="border-t-[1.5px] border-line">
        <Container className="flex flex-wrap items-center justify-between gap-4 pt-14 pb-[72px]">
          {article ? (
            <Link
              href={`/writing/${article.slug}`}
              className="text-[28px] font-bold tracking-[-0.02em] text-ink"
            >
              Read the case-study article →
            </Link>
          ) : (
            <span />
          )}
          <Link href="/projects" className="border-b-[3px] border-accent pb-0.5 font-semibold text-ink">
            All projects →
          </Link>
        </Container>
      </div>
    </article>
  )
}
