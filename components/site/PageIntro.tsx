import type { Headline } from '@/content/profile'
import { Container } from './Container'
import { HeadlineText } from './Headline'
import { SectionLabel } from './SectionRow'

/** Header used on Writing, Projects, Experience and 404. Copy comes from content/profile.ts. */
export function PageIntro({
  copy,
  children,
  className = 'pt-16 pb-16',
}: {
  copy: { label: string; headline: Headline; intro: string }
  children?: React.ReactNode
  className?: string
}) {
  return (
    <Container className={`enter-stagger ${className}`}>
      <SectionLabel>{copy.label}</SectionLabel>
      <h1 className="mt-5 max-w-[900px] text-[46px] leading-[1.02] font-bold tracking-[-0.045em] sm:text-[72px] sm:leading-none">
        <HeadlineText headline={copy.headline} />
      </h1>
      <p className="text-body mt-6 max-w-[660px] text-[21px]">{copy.intro}</p>
      {children}
    </Container>
  )
}
