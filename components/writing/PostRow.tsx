import Link from 'next/link'
import { formatDate } from '@/lib/content/format'
import { crossPostLinks } from '@/lib/content/links'
import type { ArticleMeta } from '@/lib/content/schema'

export function PostRow({ post, latest = false }: { post: ArticleMeta; latest?: boolean }) {
  const also = crossPostLinks(post)
  return (
    <Link
      href={`/writing/${post.slug}`}
      className="flex flex-wrap items-baseline gap-x-6 gap-y-1.5 border-t border-line py-[22px] text-ink"
    >
      <span className="flex-[0_0_90px] text-sm text-muted">{formatDate(post.date, 'short')}</span>
      <span className="min-w-0 flex-[1_1_300px]">
        <span className="block text-xl leading-[1.3] font-semibold tracking-[-0.01em]">
          {post.title}
        </span>
        <span className="mt-1 flex flex-wrap items-center gap-2.5 text-sm text-muted">
          {post.topic} · {post.readMinutes} min
          {post.draft && (
            <span className="rounded-full border border-muted px-2.5 text-[12px] font-bold">Draft</span>
          )}
          {latest && (
            <span className="rounded-full bg-accent px-2.5 py-px text-[12px] font-bold text-[#111111]">
              Latest
            </span>
          )}
        </span>
      </span>
      {also.length > 0 && (
        <span className="text-[13px] font-medium text-muted">
          Also on {also.map((l) => l.label).join(' & ')}
        </span>
      )}
    </Link>
  )
}
