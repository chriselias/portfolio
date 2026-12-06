import type { ProjectMeta } from '@/lib/content/schema'

export function ResultFigures({ results }: { results: ProjectMeta['results'] }) {
  return (
    <div className="mb-8 flex flex-wrap gap-x-10 gap-y-8">
      {results.map((r) => (
        <div key={r.label} className="min-w-0 flex-[1_1_160px]">
          <div className="text-[56px] leading-none font-bold tracking-[-0.04em]">
            <span className="border-b-[6px] border-accent">{r.value}</span>
          </div>
          <div className="mt-3 text-base text-body">{r.label}</div>
        </div>
      ))}
    </div>
  )
}
