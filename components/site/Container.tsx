export function Container({
  children,
  className = '',
  id,
}: {
  children: React.ReactNode
  className?: string
  id?: string
}) {
  return (
    <div id={id} className={`mx-auto max-w-[1080px] px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  )
}
