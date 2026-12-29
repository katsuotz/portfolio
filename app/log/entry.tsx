import Link from 'next/link'
import type { ReactNode } from 'react'
import { editorialType } from '@/lib/editorial-typography'
import { cn } from '@/lib/utils'

export function EntryHeader({
  title,
  published,
  updated,
  author,
}: {
  title: string
  published: string
  updated?: string
  author?: string
}) {
  return (
    <header className="mb-8 text-center">
      <h1 className="text-[1.5rem] leading-tight font-bold text-balance text-blue-700 sm:text-3xl dark:text-blue-400">
        {title}
      </h1>
      <div
        className={cn(
          'mt-3 text-slate-600 tabular-nums dark:text-slate-400',
          editorialType.secondary
        )}
      >
        {author && `${author} · `}
        <time dateTime={published}>{published.replaceAll('-', '/')}</time>
        {updated && (
          <>
            {' '}
            · Updated{' '}
            <time dateTime={updated}>{updated.replaceAll('-', '/')}</time>
          </>
        )}
      </div>
    </header>
  )
}

export function JumpLinks({ children }: { children: ReactNode }) {
  return (
    <nav
      aria-label="On this page"
      className="my-5 flex items-baseline gap-x-4 text-sm leading-6 sm:text-base"
    >
      <span className="shrink-0 text-slate-600 dark:text-slate-400">
        Jump to:
      </span>
      <div className="flex flex-wrap gap-x-4 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center">
        {children}
      </div>
    </nav>
  )
}

export function EntryFooter({
  related,
}: {
  related?: { url: string; title: string }
}) {
  return (
    <nav
      aria-label="Log navigation"
      className="mt-10 flex flex-wrap items-baseline justify-between gap-x-8 border-t border-dotted border-slate-400 pt-4 text-base dark:border-slate-600 [&_a]:py-2.5"
    >
      <Link href="/log" className="shrink-0">
        <span aria-hidden="true">← </span>Back to Log
      </Link>
      {related && (
        <Link href={related.url} className="max-w-[46ch] text-pretty">
          {related.title} <span aria-hidden="true">→</span>
        </Link>
      )}
    </nav>
  )
}
