export function CrossPostCard({ links }: { links: { label: string; href: string }[] }) {
  if (links.length === 0) return null
  const names = links.map((l) => l.label).join(' and ')
  return (
    <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-ink px-7 py-6">
      <div>
        <div className="text-lg font-bold">Also published on {names}</div>
        <div className="text-[15px] text-muted">Join the conversation where you already read.</div>
      </div>
      <div className="flex flex-wrap gap-2.5">
        {links.map((l, i) => (
          <a
            key={l.label}
            href={l.href}
            className={
              i === 0
                ? 'rounded-full bg-ink px-[18px] py-[11px] text-sm font-semibold text-bg'
                : 'rounded-full border-2 border-ink px-4 py-[9px] text-sm font-semibold text-ink'
            }
          >
            {l.label === 'LinkedIn' ? 'Discuss on LinkedIn ↗' : `Read on ${l.label} ↗`}
          </a>
        ))}
      </div>
    </div>
  )
}
