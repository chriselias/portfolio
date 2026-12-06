/** Frame for a live, interactive component embedded in an article or project. */
export function Demo({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <div className="border-line my-10 overflow-hidden rounded-2xl border-[1.5px]">
      <div className="border-line text-muted flex items-center gap-2.5 border-b-[1.5px] px-5 py-3 text-[12px] font-bold tracking-[0.08em] uppercase">
        <span className="bg-accent inline-block size-2.5 rounded-full" />
        Live demo{title ? ` · ${title}` : ''}
      </div>
      <div className="p-6">{children}</div>
    </div>
  )
}
