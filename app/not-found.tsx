import Engraving from '@/components/home/engraving'
import type { Metadata } from 'next'
import Link from 'next/link'
import EditorialShell from '@/components/home/editorial-shell'
import { cn } from '@/lib/utils'
import { editorialType } from '@/lib/editorial-typography'

export const metadata: Metadata = {
  title: 'Page not found | Katsuotz',
  robots: {
    index: false,
    follow: false,
  },
}

export default function NotFound() {
  return (
    <EditorialShell route="not-found">
      <section className="relative isolate flex min-h-[72svh] w-full flex-col items-center justify-center overflow-hidden text-center px-5 py-24 sm:px-8 lg:px-16">
        <div className="absolute inset-0 -z-10 -scale-y-100 skew-x-6">
          <Engraving />
        </div>
        <p
          className={cn(
            'font-[family-name:var(--font-home-mono)] uppercase tracking-[0.18em] text-[var(--home-accent)]',
            editorialType.micro
          )}
        >
          Error / 404
        </p>
        <h1 className="mt-6 md:max-w-[46vw] text-balance font-[family-name:var(--font-home-display)] text-[clamp(2.6rem,6vw,6rem)] leading-[1.1] font-medium uppercase tracking-[-0.04em] text-[var(--home-ink)]">
          Page not found.
        </h1>
        <p
          className={cn(
            'mt-8 max-w-[32ch] text-[var(--home-muted)]',
            editorialType.body
          )}
        >
          The address may have moved, or the page no longer exists.
        </p>
        <Link
          href="/"
          className={cn(
            'mt-10 inline-flex min-h-11 w-fit items-center gap-3 border border-[var(--home-accent)] bg-[var(--home-accent)] px-5 py-3 font-[family-name:var(--font-home-mono)] uppercase tracking-[0.12em] text-[var(--home-on-accent)] transition-colors hover:bg-[var(--home-accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--home-accent)] motion-reduce:transition-none',
            editorialType.micro
          )}
        >
          Return home <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </EditorialShell>
  )
}
