import type { Role } from '@/content/experience'

function Tag({ children, strong }: { children: React.ReactNode; strong: boolean }) {
  return strong ? (
    <span className="bg-accent rounded-full px-3 py-[3px] text-[13px] font-semibold text-[#111111]">
      {children}
    </span>
  ) : (
    <span className="border-muted text-ink rounded-full border-[1.5px] px-3 py-[1.5px] text-[13px] font-medium">
      {children}
    </span>
  )
}

/** One role. `compact` is the home-page variant (no highlights, narrower date column). */
export function RoleRow({
  role,
  first,
  compact = false,
}: {
  role: Role
  first?: boolean
  compact?: boolean
}) {
  const current = role.end === 'Present'
  return (
    <div
      className={`flex flex-wrap gap-x-8 gap-y-2 ${
        compact ? (first ? 'pb-9' : 'border-line border-t py-9') : 'border-line border-t py-9'
      }`}
    >
      <div
        className={`${compact ? 'flex-[0_0_130px]' : 'flex-[0_0_150px]'} text-muted text-sm font-semibold`}
      >
        {role.start} –{' '}
        {current ? (
          <span className="bg-accent rounded-md px-2 py-px font-bold text-[#111111]">Present</span>
        ) : (
          role.end
        )}
        {!compact && role.city && <div className="mt-0.5 font-normal">{role.city}</div>}
      </div>
      <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-2.5">
        <div className={`${compact ? 'text-xl' : 'text-[22px]'} font-semibold tracking-[-0.01em]`}>
          {role.title} · {role.company}
        </div>
        <div className="text-body">{role.summary}</div>
        {!compact &&
          role.highlights.map((h, i) => (
            <div key={i} className="flex items-start gap-3">
              <span className="bg-accent mt-2.5 size-2 flex-none rounded-[2px]" aria-hidden />
              <span className="text-body">{h}</span>
            </div>
          ))}
        {role.tags.length > 0 && (
          <div className="mt-1 flex flex-wrap gap-2">
            {role.tags.map((t) => (
              <Tag key={t} strong={current}>
                {t}
              </Tag>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
