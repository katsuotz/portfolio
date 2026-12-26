import HeroEyes from './hero-eyes'
import HeroRain from './hero-rain'
import styles from './banner.module.css'

export default function Banner() {
  return (
    <section
      aria-labelledby="hero-title"
      className={`relative isolate grid h-[calc(100dvh_-_--spacing(18))] min-h-min grid-cols-1 overflow-hidden pt-4 pb-6 text-center [@media(max-height:36rem)]:py-3 ${styles.hero}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -z-20 ${styles.frame}`}
      />
      <HeroRain />
      <div className="row-start-2 grid justify-items-center">
        <HeroEyes />
        <h1 id="hero-title" className="grid justify-items-center">
          <span className="sr-only">Katsuotz</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 674 200"
            className={`block stroke-none ${styles.wordmark}`}
            fill="currentColor"
            fillRule="evenodd"
          >
            <path d="M0 3H27V87L57 3H85L49 93L73 197H45L29 124L27 131V197H0Z" />
            <path d="M78 197L108 3H143L172 197H143L138 155H111L105 197ZM114 132H135L125 43Z" />
            <path id="wordmark-t" d="M157 3H237V28H211V197H183V28H157Z" />
            <path d="M318 65H291V39Q291 24 279 24Q267 24 267 39V57C267 83 318 100 318 138V160Q318 200 279 200Q239 200 239 160V132H267V161Q267 176 279 176Q291 176 291 161V142C291 116 239 96 239 60V40Q239 0 279 0Q318 0 318 40Z" />
            <path d="M325 3H353V159Q353 176 366 176Q379 176 379 159V3H407V157Q407 200 366 200Q325 200 325 157Z" />
            <path d="M414 46Q414 0 459 0Q504 0 504 46V154Q504 200 459 200Q414 200 414 154ZM459 20C456 85 452 96 425 100C452 104 456 115 459 180C462 115 466 104 493 100C466 96 462 85 459 20Z" />
            <use href="#wordmark-t" x="350" />
            <path d="M592 3H674V25L621 172H674V197H591V175L644 28H592Z" />
            <path
              className={styles.spark}
              d="M459 49C457 90 455 97 438 100C455 103 457 110 459 151C461 110 463 103 480 100C463 97 461 90 459 49Z"
            />
          </svg>
          <span className="mt-5 text-[clamp(1.125rem,2vw,1.625rem)] leading-tight font-semibold tracking-tight lg:mt-7 [@media(max-height:24rem)]:mt-3">
            Muhammad Irfan Fakhri
          </span>
          <span className="mt-1 font-[family-name:var(--font-home-mono)] text-xs tracking-[0.1em] text-[var(--home-muted)] uppercase sm:text-sm">
            Software Engineer
          </span>
        </h1>
      </div>
      <a
        href="#about"
        aria-label="Scroll to About"
        className="group row-start-3 grid h-12 min-w-16 scroll-mt-20 self-end justify-self-center place-items-center content-center gap-1 px-2 font-[family-name:var(--font-home-mono)] text-xs tracking-[0.1em] uppercase focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        About
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="size-5 motion-safe:transition-transform motion-safe:group-hover:translate-y-0.5 motion-safe:group-focus-visible:translate-y-0.5"
        >
          <path d="M12 2v19m-8-8 8 8 8-8" />
        </svg>
      </a>
    </section>
  )
}
