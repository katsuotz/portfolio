'use client'

import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { switchWithEyes } from '@/components/home/theme-motion'
import {
  applyTheme,
  getStoredTheme,
  getSystemTheme,
  SYSTEM_THEME_QUERY,
  THEME_STORAGE_KEY,
  type ResolvedSiteTheme,
} from '@/lib/site-theme'

export function useSiteTheme() {
  const [theme, setTheme] = useState<ResolvedSiteTheme | null>(null)
  const hasManualOverride = useRef(false)
  const lastSwitch = useRef(0)
  const streak = useRef(0)
  const stopMotion = useRef<(() => void) | undefined>(undefined)

  useEffect(() => {
    const storedTheme = getStoredTheme()
    const initialTheme = storedTheme ?? getSystemTheme()

    hasManualOverride.current = storedTheme !== null
    applyTheme(initialTheme)
    setTheme(initialTheme)

    const mediaQuery = window.matchMedia(SYSTEM_THEME_QUERY)
    const handleSystemThemeChange = (event: MediaQueryListEvent) => {
      if (hasManualOverride.current) return

      const nextTheme = event.matches ? 'dark' : 'light'
      applyTheme(nextTheme)
      setTheme(nextTheme)
    }

    mediaQuery.addEventListener('change', handleSystemThemeChange)
    return () => {
      mediaQuery.removeEventListener('change', handleSystemThemeChange)
      stopMotion.current?.()
    }
  }, [])

  const toggleTheme = ({ currentTarget }: MouseEvent<HTMLButtonElement>) => {
    const currentTheme = theme ?? getSystemTheme()
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark'

    hasManualOverride.current = true
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme)
    setTheme(nextTheme)

    stopMotion.current?.()
    const now = performance.now()
    streak.current = now - lastSwitch.current < 2200 ? streak.current + 1 : 1
    lastSwitch.current = now
    stopMotion.current = switchWithEyes(
      currentTarget,
      nextTheme,
      streak.current
    )
  }

  return { theme, toggleTheme }
}
