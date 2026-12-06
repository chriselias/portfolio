import Link from 'next/link'
import { PageIntro } from '@/components/site/PageIntro'
import { profile } from '@/content/profile'
import { Container } from '@/components/site/Container'
import { SectionLabel } from '@/components/site/SectionRow'

export default function NotFound() {
  return (
    <PageIntro copy={profile.intros.notFound} className="pt-16 pb-28">
      <Link
        href="/writing"
        className="border-ink text-ink mt-8 inline-block border-b-2 pb-px font-semibold"
      >
        ← Back to writing
      </Link>
    </PageIntro>
  )
}
