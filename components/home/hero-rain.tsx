'use client'

import { PauseIcon, PlayIcon } from '@phosphor-icons/react'
import { useEffect, useRef, useState } from 'react'
import styles from './banner.module.css'

function createRain(ctx: CanvasRenderingContext2D) {
  const { width, height } = ctx.canvas
  const drops = Array.from(
    { length: Math.round((width * height) / 1100) },
    () => {
      const depth = Math.random()
      const floor = height - 3 - Math.round((1 - depth) * 6)
      const speed = 4 + depth * 6
      return {
        x: Math.floor(Math.random() * width),
        floor,
        speed,
        length: 3 + Math.floor(depth * 9),
        frame: Math.random() * (floor / speed + 7) - floor / speed,
      }
    }
  )

  return () => {
    ctx.clearRect(0, 0, width, height)
    for (const drop of drops) {
      const { x, floor, speed, length, frame } = drop
      drop.frame++
      if (drop.frame >= 7) {
        drop.frame = -floor / speed
        drop.x = Math.floor(Math.random() * width)
      }

      if (frame < 0) {
        ctx.globalAlpha = length / 13
        const distance = Math.round(-frame * speed)
        const head = (x + width - (Math.round(distance * 0.42) % width)) % width
        for (let i = 0; i < length; i += 2) {
          ctx.fillRect(
            head - i / 2,
            floor - distance - i,
            1,
            length > 8 ? 2 : 1
          )
        }
      } else {
        const radius = Math.round(frame * 1.6)
        const lift = frame * (7 - frame) * 0.65
        ctx.globalAlpha = 1 - frame / 7
        ctx.fillRect(x - radius - 2, floor, 3, 1)
        ctx.fillRect(x + radius, floor, 3, 1)
        for (let i = 0; i < length; i += 2) {
          const dx = Math.round((Math.random() - 0.5) * (radius + 2) * 2)
          const dy = Math.round(Math.random() ** 2 * lift)
          ctx.fillRect(x + dx, floor - dy, 1, 1)
          ctx.fillRect(x + dx, floor + Math.round(dy / 2), 2, 1)
        }
      }
    }
  }
}

export default function HeroRain() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const rain = useRef<() => void>(null)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const surface = canvas.current
    const ctx = surface?.getContext('2d')
    if (!surface || !ctx || paused) return

    let timer: number | undefined
    let visible = false
    const update = () => {
      window.clearInterval(timer)
      if (!visible || document.hidden) return

      const pixel = Math.max(2, Math.ceil(surface.clientWidth / 800))
      const width = Math.round(surface.clientWidth / pixel)
      const height = Math.round(surface.clientHeight / pixel)
      if (
        !rain.current ||
        surface.width !== width ||
        surface.height !== height
      ) {
        surface.width = width
        surface.height = height
        rain.current = createRain(ctx)
      }
      rain.current()
      timer = window.setInterval(rain.current, 1000 / 16)
    }
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    const resize = new ResizeObserver(update)
    resize.observe(surface)
    intersection.observe(surface)
    document.addEventListener('visibilitychange', update)
    return () => {
      window.clearInterval(timer)
      intersection.disconnect()
      resize.disconnect()
      document.removeEventListener('visibilitychange', update)
    }
  }, [paused])

  const label = paused ? 'Play rain' : 'Pause rain'
  const Icon = paused ? PlayIcon : PauseIcon
  return (
    <>
      <canvas
        ref={canvas}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -z-10 size-full motion-reduce:hidden dark:invert ${styles.rain}`}
      />
      <button
        type="button"
        aria-label={label}
        title={label}
        onClick={() => setPaused(!paused)}
        className="absolute right-[clamp(0.75rem,2.4vw,3rem)] bottom-4 grid size-11 cursor-pointer place-items-center bg-[var(--home-canvas)] text-[var(--home-muted)] hover:text-[var(--home-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:hidden"
      >
        <Icon aria-hidden="true" className="size-4" weight="fill" />
      </button>
    </>
  )
}
