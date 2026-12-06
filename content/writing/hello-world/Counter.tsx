'use client'

import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)
  return (
    <button
      type="button"
      onClick={() => setCount((c) => c + 1)}
      className="rounded-full bg-ink px-6 py-3 font-semibold text-bg"
    >
      Clicked {count} {count === 1 ? 'time' : 'times'}
    </button>
  )
}
