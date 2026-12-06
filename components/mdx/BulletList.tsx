export function BulletList({ children }: { children: React.ReactNode }) {
  return <ul className="my-6 flex list-none flex-col gap-3.5 p-0">{children}</ul>
}

export function BulletItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3.5 text-[19px] text-body">
      <span className="mt-2.5 size-2.5 flex-none rounded-[2px] bg-accent" aria-hidden />
      <span className="min-w-0 [&_p]:m-0">{children}</span>
    </li>
  )
}
