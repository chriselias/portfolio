import { Container } from './Container'

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-muted flex flex-[0_0_100%] items-start gap-2.5 text-[13px] font-bold tracking-[0.08em] uppercase sm:flex-[0_0_200px]">
      <span className="bg-accent mt-[5px] inline-block size-3 flex-none rounded-[3px]" />
      {children}
    </div>
  )
}

export function SectionRow({
  label,
  children,
  id,
  className = 'py-16 sm:py-[72px]',
}: {
  label: React.ReactNode
  children: React.ReactNode
  id?: string
  className?: string
}) {
  return (
    <section id={id} className="border-line border-t-[1.5px]">
      <Container className={`reveal flex flex-wrap gap-x-12 gap-y-6 ${className}`}>
        <SectionLabel>{label}</SectionLabel>
        <div className="min-w-0 flex-[1_1_480px]">{children}</div>
      </Container>
    </section>
  )
}
