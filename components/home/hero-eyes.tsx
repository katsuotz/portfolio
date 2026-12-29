import { readFile } from 'node:fs/promises'
import path from 'node:path'
import styles from './banner.module.css'
import HeroEyeMotion from './hero-eye-motion'
import motion from './theme-motion.module.css'

const sides = ['left', 'right'] as const

async function EyeDrawings({ className }: { className: string }) {
  return Promise.all(
    sides.map(async (side) => {
      const svg = await readFile(
        path.join(process.cwd(), 'public', `eye-${side}.svg`),
        'utf8'
      )
      return (
        <div
          key={side}
          className={className}
          data-eye={side}
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      )
    })
  )
}

export default function HeroEyes() {
  return (
    <div
      id="hero-artwork"
      data-preserve-strokes=""
      aria-hidden="true"
      className={styles.artwork}
    >
      <EyeDrawings className={styles.eye} />
      <HeroEyeMotion />
    </div>
  )
}

export function ThemeEffects({ hasHero = false }: { hasHero?: boolean }) {
  return (
    <div
      id="theme-effects"
      aria-hidden="true"
      data-preserve-strokes=""
      className={`pointer-events-none fixed inset-0 z-50 overflow-hidden ${motion.stage}`}
    >
      <div className={motion.panel}>
        <div className={motion.closeup}>
          {hasHero ? (
            // Reuse the live masks, including their lids and pupils, without duplicating SVG IDs.
            sides.map((side) => (
              <svg key={side} viewBox="0 0 368 736">
                <rect
                  y="-128"
                  width="368"
                  height="864"
                  fill="currentColor"
                  mask={`url(#hero-eye-${side}-ink)`}
                />
              </svg>
            ))
          ) : (
            <EyeDrawings className={motion.drawing} />
          )}
        </div>
      </div>
      <svg
        data-irk=""
        viewBox="-36 -36 72 72"
        fill="currentColor"
        stroke="var(--color-paper)"
        strokeWidth="7"
        strokeLinejoin="round"
        paintOrder="stroke"
      >
        <path d="M-31-6L-28-16Q-13-13-14-31L-5-29Q-3-3-31-6ZM6-31L16-28Q13-13 31-14L29-5Q3-3 6-31ZM31 6L28 16Q13 13 14 31L5 29Q3 3 31 6ZM-6 31L-16 28Q-13 13-31 14L-29 5Q-3 3-6 31Z" />
      </svg>
    </div>
  )
}
