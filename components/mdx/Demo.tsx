/** Frame for a live, interactive component embedded in an article or project. */
export function Demo({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <div className="my-10 overflow-hidden rounded-2xl border-[1.5px] border-line">
      <div className="flex items-center gap-2.5 border-b-[1.5px] border-line px-5 py-3 text-[12px] font-bold tracking-[0.08em] text-muted uppercase">
        <span className="inline-block size-2.5 rounded-full bg-accent" />
        Live demo{title ? ` · ${title}` : ''}
      </div>
      <div className="p-6">{children}</div>
    </div>
  )
}
