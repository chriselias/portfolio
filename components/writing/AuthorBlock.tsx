import Link from 'next/link'
import { site } from '@/lib/site'

export function AuthorBlock() {
  return (
    <div className="mt-10 border-t border-line pt-7">
      <div className="text-lg font-bold">Written by {site.name}</div>
      <div className="mt-1 text-body">
        {site.role}. I write about React, engineering craft and leadership.{' '}
        <Link href="/#about" className="border-b-2 border-accent font-semibold text-ink">
          More about me →
        </Link>
      </div>
    </div>
  )
}
