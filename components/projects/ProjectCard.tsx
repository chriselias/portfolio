import Link from 'next/link'
import type { ProjectMeta } from '@/lib/content/schema'

export function ProjectCard({ project, first = false }: { project: ProjectMeta; first?: boolean }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`group text-ink flex flex-wrap gap-x-8 gap-y-2 py-9 ${
        first ? 'border-ink border-t-2' : 'border-line border-t'
      }`}
    >
      <span className="text-muted flex-[0_0_90px] text-sm font-semibold">{project.year}</span>
      <span className="flex min-w-0 flex-[1_1_380px] flex-col gap-2.5">
        <span className="flex flex-wrap items-center gap-3">
          <span className="text-[28px] leading-[1.15] font-bold tracking-[-0.025em]">
            {project.title}
          </span>
          {project.featured && (
            <span className="bg-accent self-start rounded-full px-3 py-[3px] text-[12px] font-bold tracking-[0.06em] text-[#111111] uppercase">
              Featured
            </span>
          )}
        </span>
        <span className="text-body text-[17px]">{project.summary}</span>
        <span className="text-muted text-sm">{project.stack.join(' · ')}</span>
      </span>
      <span className="border-accent self-start border-b-[3px] pb-px font-semibold">
        Read write-up{' '}
        <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      </span>
    </Link>
  )
}
