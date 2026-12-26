'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import Logo from '@/components/home/logo'
import { ListIcon } from '@phosphor-icons/react/dist/ssr'
import ThemeToggle from '@/components/home/theme-toggle'
import { cn } from '@/lib/utils'

export type EditorialRoute =
  'home' | 'projects' | 'showcase' | 'photography' | 'log' | 'not-found'

const projectsLink = {
  href: '/projects',
  homeHref: '#selected-work',
  label: 'Projects',
  route: 'projects',
} as const

const links = [
  projectsLink,
  { href: '/#about', homeHref: '#about', label: 'About', route: undefined },
  { href: '/photography', label: 'Photography', route: 'photography' },
  { href: '/log', label: 'Log', route: 'log' },
] as const

function LinkSet({
  route,
  mobile = false,
  onNavigate,
}: {
  route: EditorialRoute
  mobile?: boolean
  onNavigate?: () => void
}) {
  return (
    <div
      className={cn(mobile ? 'grid gap-1' : 'flex items-center gap-6 xl:gap-7')}
    >
      {links.map((link) => {
        const showAllProjects =
          mobile && route === 'home' && link === projectsLink
        const href =
          route === 'home' && 'homeHref' in link && !showAllProjects
            ? link.homeHref
            : link.href
        // Native fragments move the keyboard tab sequence to the destination.
        const NavLink = href.startsWith('#') ? 'a' : Link
        const active = link.route === route
        const className = cn(
          'text-sm',
          mobile
            ? 'flex min-h-11 items-center border-b border-[var(--home-line)] px-3 font-medium last:border-b-0 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--home-accent)]'
            : 'relative inline-flex min-h-11 items-center font-medium transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-[var(--home-accent)] after:transition-transform after:duration-200 hover:text-[var(--home-ink)] hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--home-accent)] motion-reduce:transition-none after:motion-reduce:transition-none',
          active
            ? 'text-[var(--home-accent)] underline underline-offset-4'
            : 'text-[var(--home-muted)]'
        )

        return (
          <NavLink
            key={link.href}
            href={href}
            aria-current={active ? 'page' : undefined}
            className={className}
            onClick={onNavigate}
          >
            {showAllProjects ? 'All projects' : link.label}
          </NavLink>
        )
      })}
    </div>
  )
}

export default function Navbar({ route = 'home' }: { route?: EditorialRoute }) {
  const isHome = route === 'home'
  const mobileDetailsRef = useRef<HTMLDetailsElement>(null)
  const mobileSummaryRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const details = mobileDetailsRef.current
    const summary = mobileSummaryRef.current
    if (!details || !summary) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !details.open) return
      event.preventDefault()
      details.open = false
      summary.focus()
    }
    const closeOutside = (event: Event) => {
      if (
        details.open &&
        event.target instanceof Node &&
        !details.contains(event.target)
      ) {
        details.open = false
      }
    }
    details.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    return () => {
      details.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
    }
  }, [])

  return (
    <header className="sticky top-0 z-40 flex justify-center bg-[var(--home-canvas)]">
      <nav
        className="grid min-h-18 w-full max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center px-5 md:px-8 lg:px-16 max-lg:grid-cols-[auto_1fr]"
        aria-label="Primary navigation"
      >
        {isHome ? (
          <a
            className="inline-flex size-14 items-center justify-center text-[var(--home-ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--home-accent)]"
            href="#top"
            aria-label="Katsuotz home"
          >
            <Logo />
          </a>
        ) : (
          <Link
            className="inline-flex size-14 items-center justify-center text-[var(--home-ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--home-accent)]"
            href="/"
            aria-label="Katsuotz home"
          >
            <Logo />
          </Link>
        )}

        <div className="flex justify-center max-lg:hidden">
          <LinkSet route={route} />
        </div>

        <div className="flex items-center gap-2 justify-self-end">
          {isHome && (
            <a
              href={projectsLink.homeHref}
              className="inline-flex min-h-11 items-center px-2 text-sm font-medium underline-offset-4 hover:underline lg:hidden"
            >
              {projectsLink.label}
            </a>
          )}
          <a
            className={cn(
              'text-sm',
              'inline-flex items-center gap-2 px-3 underline-offset-4 hover:underline max-lg:hidden'
            )}
            href="mailto:m.irfan.fakhri66@gmail.com"
          >
            Contact <span>↗</span>
          </a>
          <ThemeToggle />
          <details
            ref={mobileDetailsRef}
            className="relative hidden max-lg:block"
          >
            <summary
              ref={mobileSummaryRef}
              aria-label="Primary navigation"
              className="grid size-11 cursor-pointer list-none place-items-center text-[var(--home-muted)] transition-[color,background-color,border-color] duration-200 hover:border-[var(--home-accent)] hover:bg-[var(--home-surface)] hover:text-[var(--home-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--home-accent)] [&::-webkit-details-marker]:hidden motion-reduce:transition-none"
            >
              <ListIcon className="size-4" aria-hidden="true" />
            </summary>
            <div className="absolute top-[calc(100%+0.75rem)] right-0 grid max-h-[calc(100dvh-5rem)] min-w-56 overflow-y-auto border border-[var(--home-line)] bg-[var(--home-canvas)] p-2">
              <LinkSet
                route={route}
                mobile
                onNavigate={() =>
                  mobileDetailsRef.current?.removeAttribute('open')
                }
              />
              <a
                href="mailto:m.irfan.fakhri66@gmail.com"
                className="flex items-center border-t border-[var(--home-line)] px-3 text-sm"
              >
                Contact ↗
              </a>
            </div>
          </details>
        </div>
      </nav>
    </header>
  )
}
