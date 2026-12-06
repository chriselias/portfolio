'use client'

import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import type { ArticleMeta } from '@/lib/content/schema'
import Link from 'next/link'
import { parseTopic, seeAllLink, TOPICS, type Topic } from '@/lib/content/topics'
import { PostRow } from './PostRow'

const CHIPS = ['All', ...TOPICS] as const

type Props = {
  posts: ArticleMeta[]
  /** Show only the newest N posts. */
  limit?: number
  /** Add the "All writing →" / "All <topic> posts →" link and RSS under the list. */
  footer?: boolean
}

export function TopicFilter({ posts, limit, footer = false }: Props) {
  const params = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const topic = parseTopic(params.get('topic'))
  const active = topic ?? 'All'
  const shown = posts.filter((p) => active === 'All' || p.topic === active).slice(0, limit)

  function pick(chip: (typeof CHIPS)[number]) {
    const next = new URLSearchParams(params)
    if (chip === 'All') next.delete('topic')
    else next.set('topic', chip)
    const qs = next.toString()
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false })
  }

  return (
    <>
      <div className="mb-3 flex flex-wrap gap-2.5" role="group" aria-label="Filter by topic">
        {CHIPS.map((chip) => (
          <button
            key={chip}
            type="button"
            aria-pressed={chip === active}
            onClick={() => pick(chip)}
            className={`lift border-ink min-h-11 rounded-full border-[1.5px] px-[18px] py-2 text-sm font-semibold ${
              chip === active ? 'bg-ink text-bg' : 'text-ink bg-transparent'
            }`}
          >
            {chip}
          </button>
        ))}
      </div>
      <div className="flex flex-col">
        {shown.map((p) => (
          <PostRow key={p.slug} post={p} latest={p.slug === posts[0]?.slug} />
        ))}
        {shown.length === 0 && (
          <p className="border-line text-muted border-t py-[22px]">Nothing here yet.</p>
        )}
      </div>
      {footer && <ListFooter topic={topic} />}
    </>
  )
}

/** Static fallback rendered on the server before search params are available. */
export function TopicFilterFallback({ posts, limit, footer = false }: Props) {
  return (
    <>
      <div className="mt-[56px] flex flex-col">
        {posts.slice(0, limit).map((p, i) => (
          <PostRow key={p.slug} post={p} latest={i === 0} />
        ))}
      </div>
      {footer && <ListFooter />}
    </>
  )
}

function ListFooter({ topic }: { topic?: Topic }) {
  const more = seeAllLink(topic)
  return (
    <div className="border-line flex flex-wrap items-center gap-6 border-t pt-6 font-semibold">
      <Link href={more.href} className="border-accent text-ink border-b-[3px] pb-0.5">
        {more.label}
      </Link>
      <a href="/rss.xml" className="text-muted font-medium">
        RSS
      </a>
    </div>
  )
}
