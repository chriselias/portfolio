export function Callout({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <aside className="border-ink my-8 rounded-2xl border-2 px-7 py-6 [&_p:last-child]:mb-0">
      {title && <div className="mb-2 text-lg font-bold">{title}</div>}
      {children}
    </aside>
  )
}
