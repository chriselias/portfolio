import type { ProjectMeta } from '@/lib/content/schema'

export function FactStrip({ project }: { project: ProjectMeta }) {
  const facts = [
    { label: 'Role', value: project.role },
    { label: 'Year', value: String(project.year) },
    { label: 'Team', value: project.team },
    { label: 'Stack', value: project.stack.join(' · ') },
  ]
  return (
    <div className="border-t-ink border-b-line mt-14 flex flex-wrap border-t-2 border-b">
      {facts.map((f) => (
        <div key={f.label} className="min-w-0 flex-[1_1_45%] py-5 pr-6 sm:flex-[1_1_200px]">
          <div className="text-muted text-[12px] font-bold tracking-[0.08em] uppercase">
            {f.label}
          </div>
          <div className="mt-1 font-semibold">{f.value}</div>
        </div>
      ))}
    </div>
  )
}
