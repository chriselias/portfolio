export function PullQuote({ children }: { children: React.ReactNode }) {
  return (
    <blockquote className="my-11 text-[30px] leading-[1.3] font-bold tracking-[-0.025em] [&_p]:m-0 [&_p]:text-inherit">
      <span className="rounded-md bg-accent px-2.5 py-0.5 text-[#111111] [box-decoration-break:clone] [&_p]:inline">
        {children}
      </span>
    </blockquote>
  )
}
