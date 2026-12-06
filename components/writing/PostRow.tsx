import Link from 'next/link'
import { formatDate } from '@/lib/content/format'
import { crossPostLinks } from '@/lib/content/links'
import type { ArticleMeta } from '@/lib/content/schema'

export function PostRow({ post, latest = false }: { post: ArticleMeta; latest?: boolean }) {
  const also = crossPostLinks(post)
  return (
    <Link
      href={`/writing/${post.slug}`}
      className="group border-line text-ink flex flex-wrap items-baseline gap-x-6 gap-y-1.5 border-t py-[22px]"
    >
      <span className="text-muted flex-[0_0_90px] text-sm">{formatDate(post.date, 'short')}</span>
      <span className="min-w-0 flex-[1_1_300px] transition-transform duration-300 group-hover:translate-x-1">
        <span className="block text-xl leading-[1.3] font-semibold tracking-[-0.01em]">
          {post.title}
        </span>
        <span className="text-muted mt-1 flex flex-wrap items-center gap-2.5 text-sm">
          {post.topic} · {post.readMinutes} min
          {post.draft && (
            <span className="border-muted rounded-full border px-2.5 text-[12px] font-bold">
              Draft
            </span>
          )}
          {latest && (
            <span className="bg-accent rounded-full px-2.5 py-px text-[12px] font-bold text-[#111111]">
              Latest
            </span>
          )}
        </span>
      </span>
      {also.length > 0 && (
        <span className="text-muted text-[13px] font-medium">
          Also on {also.map((l) => l.label).join(' & ')}
        </span>
      )}
    </Link>
  )
}
