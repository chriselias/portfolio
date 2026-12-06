import Link from 'next/link'
import { Container } from '@/components/site/Container'
import { SectionLabel } from '@/components/site/SectionRow'

export default function NotFound() {
  return (
    <Container className="pt-16 pb-28">
      <SectionLabel>404</SectionLabel>
      <h1 className="mt-5 text-[46px] leading-[1.02] font-bold tracking-[-0.045em] sm:text-[72px] sm:leading-none">
        That page <span className="rounded-[10px] bg-accent px-3 text-[#111111]">isn&apos;t</span>{' '}
        here.
      </h1>
      <p className="mt-6 max-w-[660px] text-[21px] text-body">
        It may have moved, or never existed.
      </p>
      <Link href="/writing" className="mt-8 inline-block border-b-2 border-ink pb-px font-semibold text-ink">
        ← Back to writing
      </Link>
    </Container>
  )
}
