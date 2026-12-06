import Link from 'next/link'
import type { ProjectMeta } from '@/lib/content/schema'

export function ProjectCard({ project, first = false }: { project: ProjectMeta; first?: boolean }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`flex flex-wrap gap-x-8 gap-y-2 py-9 text-ink ${
        first ? 'border-t-2 border-ink' : 'border-t border-line'
      }`}
    >
      <span className="flex-[0_0_90px] text-sm font-semibold text-muted">{project.year}</span>
      <span className="flex min-w-0 flex-[1_1_380px] flex-col gap-2.5">
        <span className="flex flex-wrap items-center gap-3">
          <span className="text-[28px] leading-[1.15] font-bold tracking-[-0.025em]">
            {project.title}
          </span>
          {project.featured && (
            <span className="self-start rounded-full bg-accent px-3 py-[3px] text-[12px] font-bold tracking-[0.06em] text-[#111111] uppercase">
              Featured
            </span>
          )}
        </span>
        <span className="text-[17px] text-body">{project.summary}</span>
        <span className="text-sm text-muted">{project.stack.join(' · ')}</span>
      </span>
      <span className="self-start border-b-[3px] border-accent pb-px font-semibold">
        Read write-up →
      </span>
    </Link>
  )
}
