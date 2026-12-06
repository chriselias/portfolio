'use client'

import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import type { ArticleMeta } from '@/lib/content/schema'
import { TOPICS } from '@/lib/content/topics'
import { PostRow } from './PostRow'

const CHIPS = ['All', ...TOPICS] as const

export function TopicFilter({ posts, limit }: { posts: ArticleMeta[]; limit?: number }) {
  const params = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const raw = params.get('topic')
  const active = CHIPS.find((c) => c === raw) ?? 'All'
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
    </>
  )
}

/** Static fallback rendered on the server before search params are available. */
export function TopicFilterFallback({ posts, limit }: { posts: ArticleMeta[]; limit?: number }) {
  return (
    <div className="mt-[56px] flex flex-col">
      {posts.slice(0, limit).map((p, i) => (
        <PostRow key={p.slug} post={p} latest={i === 0} />
      ))}
    </div>
  )
}
