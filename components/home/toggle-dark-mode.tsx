'use client'

import { MoonStarsIcon, SunIcon } from '@phosphor-icons/react'
import { useSiteTheme } from '@/hooks/use-site-theme'

export default function ToggleDarkMode() {
  const { theme, toggleTheme } = useSiteTheme()
  const isDarkMode = theme === 'dark'
  const label = isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className="-mr-2 grid size-11 shrink-0 cursor-pointer place-items-center text-slate-700 hover:text-blue-700 active:text-blue-900 dark:text-slate-300 dark:hover:text-blue-400 dark:active:text-blue-200"
      onClick={toggleTheme}
    >
      {theme !== null &&
        (isDarkMode ? <SunIcon size={20} /> : <MoonStarsIcon size={20} />)}
    </button>
  )
}
