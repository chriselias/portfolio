import Link from 'next/link'
import { site } from '@/lib/site'

export function AuthorBlock() {
  return (
    <div className="border-line mt-10 border-t pt-7">
      <div className="text-lg font-bold">Written by {site.name}</div>
      <div className="text-body mt-1">
        {site.role}. I write about React, engineering craft and leadership.{' '}
        <Link href="/#about" className="border-accent text-ink border-b-2 font-semibold">
          More about me →
        </Link>
      </div>
    </div>
  )
}
