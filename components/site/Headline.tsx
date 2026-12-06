import type { Headline as HeadlineCopy } from '@/content/profile'

/** Renders "before <marker>highlight</marker> after" with the lime marker sweep. */
export function HeadlineText({ headline }: { headline: HeadlineCopy }) {
  const joinAfter = /^[,.;:!?]/.test(headline.after) ? '' : ' '
  return (
    <>
      {headline.before} <span className="mark rounded-[10px] px-3">{headline.highlight}</span>
      {joinAfter}
      {headline.after}
    </>
  )
}
