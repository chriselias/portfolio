import Link from 'next/link'
import { topicHref, type Topic } from '@/lib/content/topics'

const pill =
  'bg-accent rounded-full px-3 py-[3px] text-[12px] font-bold tracking-[0.06em] text-[#111111] uppercase'

/** Lime topic pill. Known topics link to the Writing page filtered to that topic. */
export function TopicPill({ topic, link = false }: { topic: Topic | string; link?: boolean }) {
  if (link) {
    return (
      <Link
        href={topicHref(topic as Topic)}
        className={`lift inline-block ${pill} hover:no-underline`}
        aria-label={`More posts about ${topic}`}
      >
        {topic}
      </Link>
    )
  }
  return <span className={pill}>{topic}</span>
}
