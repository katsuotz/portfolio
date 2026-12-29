import { applyTheme, type ResolvedSiteTheme } from '@/lib/site-theme'
import { eyePosition } from './hero-eye-motion'

type Point = { x: number; y: number }

function center(element: Element) {
  const { left, top, width, height } = element.getBoundingClientRect()
  return { x: left + width / 2, y: top + height / 2 }
}

function star({ x, y }: Point, r: number) {
  return `path('M${x} ${y - r} q0 ${r} ${r} ${r} q${-r} 0 ${-r} ${r} q0 ${-r} ${-r} ${-r} q${r} 0 ${r} ${-r}Z')`
}

function reveal(origin: Point | null): Keyframe[] {
  const start = origin
    ? star(origin, 0)
    : 'polygon(0 57%, 100% 43%, 100% 43%, 0 57%)'
  const end = origin
    ? star(origin, Math.max(innerWidth, innerHeight) * 4)
    : 'polygon(0 0%, 100% -14%, 100% 100%, 0 114%)'
  return [
    { clipPath: start, offset: 0 },
    { clipPath: start, offset: 0.28, easing: 'cubic-bezier(.65,0,.3,1)' },
    { clipPath: end, offset: 0.6 },
    { clipPath: end, offset: 1 },
  ]
}

function eyelids(light: boolean, streak: number, hero: boolean) {
  if (streak >= 6) return [1, 0.48, 0.56, 0.56, 0.56, 0.44, 0.08, 0.08, 1]
  if (streak === 5) return [1, 0.42, 0.65, 0.65, 0.65, 0.65, 1]
  if (streak === 4) return [1, 0.38, 0.5, 0.5, 0.5, 0.5, 1]
  if (streak === 3) return [1, 0.62, 0.62, 0.62, 0.62, 1]
  const open = streak === 2 ? 1.15 : 1
  if (!hero) return [0.35, open, 1, 0.77, 1]
  return light ? [1, open, 0.08, 0.32, 0.55, 0.44, 0.74, 1] : [1, 1.06, open, 1]
}

export function switchWithEyes(
  button: HTMLButtonElement,
  theme: ResolvedSiteTheme,
  streak: number
) {
  const motion = matchMedia('(prefers-reduced-motion: no-preference)')
  const stage = document.getElementById('theme-effects')
  if (!motion.matches || !stage) {
    applyTheme(theme)
    return
  }

  const root = document.documentElement
  const spark = document.getElementById('wordmark-spark')
  const drawings = Array.from(
    document.querySelectorAll<SVGSVGElement>('[data-eye] > svg')
  )
  const origin = spark && center(spark)
  const pupils = origin ? drawings.map(eyePosition) : []
  const belowHeader =
    button.closest('header')?.getBoundingClientRect().bottom ?? 0
  const visible = (point: Point) =>
    point.y > belowHeader && point.y < innerHeight
  const hero = origin !== null && visible(origin) && pupils.every(visible)
  const light = theme === 'light'
  const annoyed = streak >= 3
  const duration =
    streak >= 5 ? 1750 : streak === 4 ? 1450 : annoyed ? 1200 : hero ? 820 : 920
  const animations: Animation[] = []
  let transition: ViewTransition | undefined
  let stopped = false

  const stop = () => {
    if (stopped) return
    stopped = true
    motion.removeEventListener('change', stop)
    transition?.skipTransition()
    for (const animation of animations) animation.cancel()
    delete root.dataset.themeMotion
    delete stage.dataset.scene
    stage.style.removeProperty('--duration')
    if (root.dataset.homeTheme !== theme) applyTheme(theme)
  }

  const change = () => {
    if (stopped) return
    applyTheme(theme)
    if (!hero) {
      stage.style.setProperty('--duration', `${duration}ms`)
      stage.dataset.scene = 'panel'
    } else if (streak >= 4) {
      stage.dataset.scene = 'hero'
    }
  }

  const play = () => {
    if (stopped) return
    if (transition) {
      animations.push(
        root.animate(reveal(hero ? origin : null), {
          duration,
          pseudoElement: '::view-transition-new(root)',
        })
      )
    }

    const lids = eyelids(light, streak, hero)
    const scale = annoyed
      ? [1, 0.65, 0.65, 0.65, 0.65, 1]
      : light
        ? [1, 0.65, 0.4, 1]
        : [1, 1.5, 1]
    const timing = { duration, easing: annoyed ? 'linear' : 'ease-in-out' }
    const target = annoyed ? center(button) : null
    const eyes =
      !annoyed || hero
        ? pupils
        : Array.from(
            stage.querySelectorAll<SVGSVGElement>(':scope > div svg'),
            eyePosition
          )
    drawings.forEach((drawing, index) => {
      animations.push(drawing.animate({ '--hero-lid': lids }, timing))
      const pupil = drawing.querySelector('[data-pupil]')
      if (pupil) animations.push(pupil.animate({ scale }, timing))

      if (!target) return
      const { x, y, direction } = eyes[index]
      const angle = Math.atan2(target.y - y, target.x - x)
      const glance = `${Math.cos(angle) * direction * 52}px ${Math.sin(angle) * 42}px`
      const rest = '0px 0px'
      let gaze = [rest, glance, glance, glance, glance, rest]
      if (streak === 5) gaze = [rest, glance, glance, rest, rest, rest, rest]
      if (streak >= 6)
        gaze = [
          rest,
          glance,
          glance,
          '0px -48px',
          `${-direction * 42}px -24px`,
          rest,
          rest,
          rest,
          rest,
        ]

      const iris = drawing.querySelector('[data-iris]')
      if (iris) animations.push(iris.animate({ translate: gaze }, timing))

      // The masks mirror each other, but their resting lids have different slopes.
      const tilt = `${(index === 0 ? 10 : 17) * (streak === 3 ? 0.5 : 1)}deg`
      const lid = drawing.querySelector('[data-lid]')
      if (lid)
        animations.push(
          lid.animate(
            { rotate: ['0deg', tilt, tilt, tilt, tilt, '0deg'] },
            timing
          )
        )
      const brow = drawing.querySelector('[data-brow]')
      if (brow) {
        const ink = streak === 3 ? 0.65 : 1
        animations.push(
          brow.animate(
            [
              { opacity: 0, translate: '0 -28px' },
              { opacity: ink, translate: '0 0', offset: 0.16 },
              { opacity: ink, translate: '0 0', offset: 0.82 },
              { opacity: 0, translate: '0 -28px' },
            ],
            timing
          )
        )
      }
    })
    if (hero && spark && !light && !annoyed) {
      animations.push(
        spark.animate([{ opacity: 1, scale: 1.5, offset: 0.5 }], {
          duration: 360,
          delay: 390,
          easing: 'ease-in-out',
        })
      )
    }
    const irk = streak >= 4 && stage.querySelector('[data-irk]')
    if (irk) {
      const { x, y, width } = eyes[1]
      const brow = `translate(${x - width * 0.16}px, ${y - Math.min(width * 0.4, innerHeight * 0.145)}px)`
      const pulse = (size: number, tilt: number) =>
        `${brow} rotate(${tilt}deg) scale(${size})`
      animations.push(
        irk.animate(
          {
            transform: [
              pulse(0.6, -12),
              pulse(1.22, 14),
              pulse(0.95, 6),
              pulse(1.16, 14),
              pulse(1, 10),
              pulse(1, 10),
              pulse(0.8, 10),
            ],
            opacity: [0, 1, 1, 1, 1, 1, 0],
            offset: [0.08, 0.18, 0.27, 0.37, 0.46, 0.77, 0.86],
          },
          timing
        )
      )
    }
    if (!transition) animations[0].onfinish = stop
  }

  motion.addEventListener('change', stop)
  if (!annoyed && document.startViewTransition) {
    root.dataset.themeMotion = hero ? 'hero' : 'panel'
    transition = document.startViewTransition(change)
    transition.ready.then(play, stop)
    transition.finished.then(stop, stop)
  } else {
    change()
    play()
  }
  return stop
}
