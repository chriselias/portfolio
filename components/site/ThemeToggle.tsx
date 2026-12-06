'use client'

import { useTheme } from 'next-themes'
import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = useSyncExternalStore(subscribe, () => true, () => false)
  const dark = mounted && resolvedTheme === 'dark'

  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? 'light' : 'dark')}
      aria-label="Switch between light and dark mode"
      className="flex min-h-11 w-[134px] items-center justify-center gap-2 rounded-full border-[1.5px] border-ink px-4 py-2 text-sm font-semibold text-ink"
    >
      <span className="relative inline-block size-3.5 overflow-hidden rounded-full bg-ink">
        <span className="absolute top-[-1px] left-[5px] size-3 rounded-full bg-bg" />
      </span>
      <span className={mounted ? '' : 'invisible'}>{dark ? 'Light mode' : 'Dark mode'}</span>
    </button>
  )
}
