import { ArrowRightIcon } from '@phosphor-icons/react/dist/ssr'
import Link from 'next/link'
import PhotoFigure from '@/components/photography/photo-figure'
import { featuredPhotography } from '@/lib/photography'

export default function Photography() {
  return (
    <section
      id="photography"
      className="mx-auto w-full max-w-[1440px] scroll-mt-24 px-5 py-14 md:px-8 md:py-20 lg:px-16"
      aria-labelledby="photography-title"
    >
      <div className="mb-9 grid gap-4 border-t border-[var(--home-line)] pt-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2
            id="photography-title"
            className="font-[family-name:var(--font-home-display)] text-[clamp(2.15rem,6vw,6rem)] leading-[1.08] font-medium tracking-[-0.04em] uppercase"
          >
            Photography
          </h2>
          <Link
            href="/photography"
            className="inline-flex items-center gap-2 text-sm hover:underline"
          >
            View all <ArrowRightIcon aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 items-start gap-x-8 gap-y-10 md:grid-cols-12 md:items-end">
        <PhotoFigure
          photo={featuredPhotography[2]}
          href={`/photography#${featuredPhotography[2].id}`}
          className="md:col-span-4"
        />
        <PhotoFigure
          photo={featuredPhotography[0]}
          href={`/photography#${featuredPhotography[0].id}`}
          className="md:col-span-8"
        />
      </div>
      <div className="mt-16 border-t border-[var(--home-line)]">
        {['Showcases', 'Log'].map((label) => (
          <Link
            key={label}
            href={label === 'Log' ? '/log' : '/showcase'}
            className="flex items-center justify-between border-b border-[var(--home-line)] py-4 text-xl tracking-tight hover:text-[var(--home-muted)] md:py-5 md:text-4xl"
          >
            {label}
            <ArrowRightIcon aria-hidden="true" />
          </Link>
        ))}
      </div>
    </section>
  )
}
