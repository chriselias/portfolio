'use client'

import { useTheme } from 'next-themes'
import { useSyncExternalStore } from 'react'
import { flushSync } from 'react-dom'

const subscribe = () => () => {}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )
  const dark = mounted && resolvedTheme === 'dark'

  function toggle() {
    const next = dark ? 'light' : 'dark'
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // Crossfade between themes where view transitions are supported.
    if (!document.startViewTransition || reduce) return setTheme(next)
    document.startViewTransition(() => flushSync(() => setTheme(next)))
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark mode"
      className="lift border-ink text-ink flex min-h-11 w-[134px] items-center justify-center gap-2 rounded-full border-[1.5px] px-4 py-2 text-sm font-semibold"
    >
      <span className="bg-ink relative inline-block size-3.5 overflow-hidden rounded-full">
        <span className="bg-bg absolute top-[-1px] left-[5px] size-3 rounded-full" />
      </span>
      <span className={mounted ? '' : 'invisible'}>{dark ? 'Light mode' : 'Dark mode'}</span>
    </button>
  )
}
