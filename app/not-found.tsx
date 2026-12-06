import Link from 'next/link'
import { Container } from '@/components/site/Container'
import { SectionLabel } from '@/components/site/SectionRow'

export default function NotFound() {
  return (
    <Container className="pt-16 pb-28">
      <SectionLabel>404</SectionLabel>
      <h1 className="mt-5 text-[46px] leading-[1.02] font-bold tracking-[-0.045em] sm:text-[72px] sm:leading-none">
        That page <span className="bg-accent rounded-[10px] px-3 text-[#111111]">isn&apos;t</span>{' '}
        here.
      </h1>
      <p className="text-body mt-6 max-w-[660px] text-[21px]">
        It may have moved, or never existed.
      </p>
      <Link
        href="/writing"
        className="border-ink text-ink mt-8 inline-block border-b-2 pb-px font-semibold"
      >
        ← Back to writing
      </Link>
    </Container>
  )
}
