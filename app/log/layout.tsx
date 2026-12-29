import type { Metadata } from 'next'
import Link from 'next/link'
import FooterLog from '@/components/home/footer-log'
import { ThemeEffects } from '@/components/home/hero-eyes'
import ToggleDarkMode from '@/components/home/toggle-dark-mode'
import { editorialType } from '@/lib/editorial-typography'
import { cn } from '@/lib/utils'
import styles from './log.module.css'

export const metadata: Metadata = {
  title: 'Log | Katsuotz',
  description:
    'Writing about web performance, travel, and experiences by Muhammad Irfan Fakhri.',
  alternates: {
    canonical: '/log',
  },
  openGraph: {
    url: '/log',
    type: 'website',
    images: ['/photography/orange-backpacks.webp'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Log | Katsuotz',
    description:
      'Writing about web performance, travel, and experiences by Muhammad Irfan Fakhri.',
    images: ['/photography/orange-backpacks.webp'],
  },
}

export default function LogLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={cn(
        styles.log,
        editorialType.logBody,
        'mx-auto max-w-[calc(74ch+2.5rem)] px-5 wrap-anywhere selection:bg-blue-200 selection:text-blue-950 dark:text-gray-300 dark:selection:bg-blue-800 dark:selection:text-white'
      )}
    >
      <a
        href="#main-content"
        className="fixed top-3 left-3 z-50 -translate-y-[180%] bg-background px-4 py-3 focus:translate-y-0"
      >
        Skip to content
      </a>
      <header className="mb-8 flex items-center justify-between gap-2 pt-4 sm:mb-12 sm:pt-8">
        <nav
          aria-label="Main"
          className={cn(
            editorialType.secondary,
            'flex flex-wrap gap-x-3 max-[22rem]:gap-x-2 max-[22rem]:text-[0.8125rem] sm:gap-x-6 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center [&_a]:decoration-dotted [&_a]:underline-offset-6 [&_a:hover]:text-blue-700 [&_a:hover]:decoration-solid dark:[&_a:hover]:text-blue-400'
          )}
        >
          <Link href="/" className="underline">
            Home
          </Link>
          <Link href="/projects" className="underline">
            Projects
          </Link>
          <Link href="/showcase" className="underline">
            Showcases
          </Link>
          <Link
            href="/log"
            aria-current="location"
            className="font-bold text-blue-700 dark:text-blue-400"
          >
            <span aria-hidden="true">[</span>Log
            <span aria-hidden="true">]</span>
          </Link>
        </nav>
        <ToggleDarkMode />
      </header>
      <ThemeEffects />
      {children}
      <FooterLog />
    </div>
  )
}
