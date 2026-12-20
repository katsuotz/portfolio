import { readFile } from 'node:fs/promises'
import path from 'node:path'
import styles from './banner.module.css'
import HeroEyeMotion from './hero-eye-motion'

const drawings = ['eye-left.svg', 'eye-right.svg'] as const

export default async function HeroEyes() {
  const artwork = await Promise.all(
    drawings.map((filename) =>
      readFile(path.join(process.cwd(), 'public', filename), 'utf8')
    )
  )

  return (
    <div
      id="hero-artwork"
      data-preserve-strokes=""
      aria-hidden="true"
      className={styles.artwork}
    >
      {artwork.map((svg, index) => (
        <div
          key={drawings[index]}
          className={styles.eye}
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      ))}
      <HeroEyeMotion />
    </div>
  )
}
