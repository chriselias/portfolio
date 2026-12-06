import type { Topic } from '@/lib/content/schema'

export function TopicPill({ topic }: { topic: Topic | string }) {
  return (
    <span className="rounded-full bg-accent px-3 py-[3px] text-[12px] font-bold tracking-[0.06em] text-[#111111] uppercase">
      {topic}
    </span>
  )
}
