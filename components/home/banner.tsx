import Image from 'next/image'

export default function Banner() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[calc(100dvh_-_--spacing(18))] flex-col items-center justify-center overflow-hidden px-5 pt-[min(65vw,22rem)] pb-20 text-center lg:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[min(56vw,19rem)] overflow-hidden lg:h-full"
      >
        {['left', 'right'].map((side) => (
          <Image
            key={side}
            src={`/eye-${side}.svg`}
            alt=""
            width={368}
            height={736}
            loading="eager"
            className="absolute top-1/2 h-auto w-[46%] -translate-y-[43%] first:left-0 last:right-0 lg:top-[43%] lg:w-[23%] lg:mask-t-from-90% dark:invert"
          />
        ))}
      </div>
      <p className="font-[family-name:var(--font-home-mono)] text-xs tracking-[0.12em] uppercase sm:text-sm">
        Muhammad Irfan Fakhri
      </p>
      <h1
        id="hero-title"
        className="my-7 w-[88vw] max-w-[54rem] md:w-[74vw] lg:my-10 lg:w-[49vw]"
      >
        <span className="sr-only">Katsuotz</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 674 200"
          className="stroke-none w-full"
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
        </svg>
      </h1>
      <p className="text-lg leading-snug font-medium tracking-[-0.03em] lg:text-xl xl:text-2xl">
        Software Engineer
      </p>
      <a
        href="#about"
        aria-label="Scroll to About"
        className="group absolute bottom-4 left-1/2 grid size-12 -translate-x-1/2 place-items-center focus-visible:outline-2 focus-visible:outline-offset-2 lg:bottom-6"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="size-7 motion-safe:transition-transform motion-safe:group-hover:translate-y-1"
        >
          <path d="M12 2v19m-8-8 8 8 8-8" />
        </svg>
      </a>
    </section>
  )
}
