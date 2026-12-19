import styles from './engraving.module.css'

function ribbon(count: number, curve: (t: number, bend: number) => string) {
  return Array.from({ length: count }, (_, i) => {
    const t = i / (count - 1)
    return curve(t, Math.sin(t * Math.PI)).replace(/-?\d+\.\d+/g, (n) =>
      Number(n).toFixed(1)
    )
  }).join(' ')
}

const left = ribbon(
  72,
  (t, b) => `M-55 ${130 + 260 * t}
 C${70 + b * 310} ${-145 + 300 * t} ${468 - 155 * t} ${180 + 550 * t} ${187 - 120 * t} ${410 - 180 * t}
 S${160 - 220 * t} ${52 + 200 * t} ${298 - 160 * t} ${452 + 160 * t}
 Q${403 - 380 * t} ${790 - b * 330} -70 ${578 - 160 * t}`
)
const right = ribbon(
  65,
  (t, b) => `M460 ${98 + 160 * t}
 C${120 + 340 * t} ${-85 + 180 * t} ${-100 + 210 * t} ${95 + 152 * t} ${159 + b * 155} ${234 + 170 * t}
 S${390 - 180 * t} ${658 - 490 * t} ${162 - 50 * t} ${578 - 156 * t}
 C${-152 + 250 * t} ${450 - 200 * t} ${230 - b * 240} ${260 + 475 * t} 470 ${375 + 244 * t}`
)

export default function Engraving() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10"
    >
      <svg
        viewBox="0 0 400 700"
        preserveAspectRatio="none"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        className="absolute -top-12 -left-4 h-[min(30%,11rem)] w-[46%] overflow-visible md:inset-y-0 md:left-0 md:h-full md:w-[25%]"
      >
        <path d={left} className={styles.drift} />
      </svg>
      <svg
        viewBox="0 0 400 700"
        preserveAspectRatio="none"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        className="absolute -right-4 -bottom-14 h-[min(32%,12rem)] w-[48%] overflow-visible md:inset-y-0 md:right-0 md:h-full md:w-[25%]"
      >
        <path d={right} className={styles.drift} />
      </svg>
    </div>
  )
}
