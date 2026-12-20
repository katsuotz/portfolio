import { ArrowDownIcon, ArrowUpRightIcon } from '@phosphor-icons/react/dist/ssr'
import Image from 'next/image'
import Link from 'next/link'

const actionClassName =
  'inline-flex min-h-11 items-center gap-1.5 underline-offset-4 hover:underline'

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="mx-auto max-w-[1440px] scroll-mt-20 px-5 pt-12 pb-14 md:px-8 md:pt-16 md:pb-20 lg:px-16"
    >
      <h2
        id="about-title"
        className="mb-7 font-[family-name:var(--font-home-display)] text-[clamp(2.6rem,6vw,6rem)] leading-none font-medium tracking-[-0.04em] uppercase md:mb-10"
      >
        About
      </h2>
      <div className="grid items-center gap-y-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-x-10 md:gap-y-8 lg:gap-x-20">
        <div className="min-w-0 md:col-start-2 md:row-start-1 md:self-end">
          <div className="max-w-[55ch] space-y-4 text-[length:var(--text-md)] leading-relaxed lg:text-xl">
            <p>
              Since 2019, I’ve built software for school admissions in West Java
              and shipment management at Paxel. At Shieldbase, I build tools
              that let teams put AI workflows together without writing code.
            </p>
            <p>
              In my own time, I take photos on my travels and build small
              experiments for the web.
            </p>
          </div>
        </div>
        <figure className="grid grid-cols-[44%_1fr] items-end gap-5 md:col-start-1 md:row-span-2 md:row-start-1 md:block">
          <Image
            src="/about-finisher.webp"
            alt="Muhammad looking over his shoulder with his half-marathon finisher medal"
            width={1000}
            height={1250}
            sizes="(min-width: 1440px) 493px, (min-width: 1024px) calc(40vw - 83.2px), (min-width: 768px) calc(40vw - 41.6px), calc(44vw - 17.6px)"
            className="h-auto w-full"
          />
          <figcaption className="flex flex-col gap-x-3 gap-y-1 md:mt-3 md:flex-row md:flex-wrap md:items-baseline md:justify-between">
            <span className="text-sm font-medium">Muhammad Irfan Fakhri</span>
            <span className="font-[family-name:var(--font-home-mono)] text-xs text-[var(--home-muted)]">
              Software Engineer
            </span>
          </figcaption>
        </figure>
        <div className="border-t border-[var(--home-line)] pt-4 md:col-start-2 md:row-start-2 md:self-start">
          <p className="font-[family-name:var(--font-home-mono)] text-xs text-[var(--home-muted)] sm:text-sm">
            Indonesia · GMT+7
          </p>
          <p className="mt-1 text-sm font-medium">
            Available for new opportunities
          </p>
          <div className="mt-1 flex flex-wrap gap-x-5 text-sm lg:gap-x-7">
            <a
              className={actionClassName}
              href="https://github.com/katsuotz/"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <ArrowUpRightIcon aria-hidden="true" />
            </a>
            <a
              className={actionClassName}
              href="https://www.linkedin.com/in/irfan-fakhri/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn <ArrowUpRightIcon aria-hidden="true" />
            </a>
            <Link className={actionClassName} href="#experience">
              Experience <ArrowDownIcon aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
