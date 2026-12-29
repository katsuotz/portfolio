'use client'

import { ArrowSquareUpIcon } from '@phosphor-icons/react'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

export default function BackToTop({
  variant = 'default',
}: {
  variant?: 'editorial' | 'default'
}) {
  const [showBackToTop, setShowBackToTop] = useState(false)

  const handleShowBackToTop = () => {
    setShowBackToTop(window.pageYOffset > window.innerHeight / 2)
  }

  useEffect(() => {
    handleShowBackToTop()

    window.addEventListener('scroll', handleShowBackToTop, { passive: true })
    return () => window.removeEventListener('scroll', handleShowBackToTop)
  }, [])

  const scrollToTop = () => {
    if (window.location.hash) {
      window.history.replaceState(
        window.history.state,
        '',
        `${window.location.pathname}${window.location.search}`
      )
    }

    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    })
  }

  return (
    <div
      className={cn(
        variant === 'editorial'
          ? 'fixed right-5 bottom-5 z-50 transition-all duration-500 sm:right-10 sm:bottom-10'
          : 'absolute top-6 right-0 z-10 lg:fixed lg:right-10 lg:top-auto lg:bottom-10 lg:motion-safe:transition-opacity',
        showBackToTop
          ? 'visible translate-y-0 opacity-100'
          : 'invisible pointer-events-none translate-y-10 opacity-0'
      )}
    >
      <button
        onClick={scrollToTop}
        className={
          variant === 'editorial'
            ? 'group flex size-12 cursor-pointer items-center justify-center border border-[var(--home-line)] bg-[color-mix(in_srgb,var(--home-surface-raised)_88%,transparent)] text-[var(--home-muted)] shadow-lg backdrop-blur-md transition-[color,background-color,border-color,transform] hover:-translate-y-1 hover:border-[var(--home-accent)] hover:text-[var(--home-accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--home-accent)] motion-reduce:transform-none motion-reduce:transition-none'
            : 'grid size-11 cursor-pointer place-items-center border border-slate-400 bg-background text-blue-700 hover:border-current active:text-blue-900 dark:border-slate-600 dark:text-blue-400 dark:hover:border-current dark:active:text-blue-200'
        }
        aria-label="Back to top"
      >
        <ArrowSquareUpIcon
          className={variant === 'editorial' ? 'size-5' : 'size-6'}
          weight="light"
        />
      </button>
    </div>
  )
}
