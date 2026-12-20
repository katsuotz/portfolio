'use client'

import { useEffect } from 'react'

const eyes = [
  { side: 'left', x: 0.43, y: 0.439, direction: 1 },
  { side: 'right', x: 0.546, y: 0.443, direction: -1 },
] as const

export default function HeroEyeMotion() {
  useEffect(() => {
    const artwork = document.getElementById('hero-artwork')
    const hero = artwork?.closest('section')
    if (!hero || !artwork) return

    const drawings = Array.from(artwork.querySelectorAll('svg'))
    const motion = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
    )
    let frame = 0

    const reset = () => {
      cancelAnimationFrame(frame)
      drawings.forEach((drawing) => {
        drawing.style.removeProperty('--hero-iris-x')
        drawing.style.removeProperty('--hero-iris-y')
      })
    }

    const track = (event: PointerEvent) => {
      if (!motion.matches || event.pointerType !== 'mouse') return

      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const positions = drawings.map((drawing, index) => {
          const { left, top, width, height } = drawing.getBoundingClientRect()
          const eye = eyes[index]
          const x = (event.clientX - left - eye.x * width) / (width / 2)
          const y = (event.clientY - top - eye.y * height) / (height / 3)

          return {
            drawing,
            x: Math.max(-1, Math.min(1, x)) * 8 * eye.direction,
            y: Math.max(-1, Math.min(1, y)) * 5,
          }
        })

        positions.forEach(({ drawing, x, y }) => {
          drawing.style.setProperty('--hero-iris-x', `${x}px`)
          drawing.style.setProperty('--hero-iris-y', `${y}px`)
        })
      })
    }

    hero.addEventListener('pointermove', track, { passive: true })
    hero.addEventListener('pointerleave', reset)
    motion.addEventListener('change', reset)

    return () => {
      hero.removeEventListener('pointermove', track)
      hero.removeEventListener('pointerleave', reset)
      motion.removeEventListener('change', reset)
      reset()
    }
  }, [])

  return null
}
