export function BulletList({ children }: { children: React.ReactNode }) {
  return <ul className="my-6 flex list-none flex-col gap-3.5 p-0">{children}</ul>
}

export function BulletItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="text-body flex items-start gap-3.5 text-[19px]">
      <span className="bg-accent mt-2.5 size-2.5 flex-none rounded-[2px]" aria-hidden />
      <span className="min-w-0 [&_p]:m-0">{children}</span>
    </li>
  )
}
