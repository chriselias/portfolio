'use client'

import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)
  return (
    <button
      type="button"
      onClick={() => setCount((c) => c + 1)}
      className="bg-ink text-bg rounded-full px-6 py-3 font-semibold"
    >
      Clicked {count} {count === 1 ? 'time' : 'times'}
    </button>
  )
}
