/**
 * Static geometry for the decorative rift backdrop, in a 160 x 90 viewBox.
 * Generated once from a fixed seed so every visit looks the same.
 */
import { seededRandom } from '@/utils/puzzle'

const random = seededRandom(1313)
const round = (n: number) => Math.round(n * 100) / 100

function spiralPath(cx: number, cy: number, r: number, turns: number): string {
  const points = Array.from({ length: 70 }, (_, i) => {
    const t = i / 69
    const a = Math.PI + t * turns * 2 * Math.PI
    return `${round(cx + r * (1 - t * 0.85) * Math.cos(a))} ${round(cy + r * (1 - t * 0.85) * Math.sin(a))}`
  })
  return `M${points.join('L')}`
}

/** Highlight along the upper-left rim of a cloud puff. */
function rimPath(cx: number, cy: number, r: number): string {
  const rr = r * 0.82
  const start = (200 * Math.PI) / 180
  const end = (290 * Math.PI) / 180
  const p = (a: number) => `${round(cx + rr * Math.cos(a))} ${round(cy + rr * Math.sin(a))}`
  return `M${p(start)}A${round(rr)} ${round(rr)} 0 0 1 ${p(end)}`
}

type Puff = readonly [cx: number, cy: number, r: number]

const BANKS: { back: Puff[]; front: Puff[]; curls: Puff[] }[] = [
  {
    back: [
      [-6, 66, 20],
      [14, 86, 20],
      [34, 100, 16],
    ],
    front: [
      [4, 92, 15],
      [22, 99, 12],
    ],
    curls: [
      [2, 80, 7],
      [-2, 60, 7.5],
    ],
  },
  {
    back: [
      [166, 62, 20],
      [148, 84, 19],
      [128, 100, 15],
    ],
    front: [
      [156, 92, 15],
      [140, 100, 11],
    ],
    curls: [
      [156, 80, 7],
      [162, 56, 7],
    ],
  },
  {
    back: [
      [160, -2, 16],
      [143, -8, 12],
    ],
    front: [[152, -6, 10]],
    curls: [[154, 5, 5]],
  },
  { back: [[-4, 2, 13]], front: [[6, -4, 9]], curls: [[3, 7, 4.5]] },
]

export const CLOUD_BANKS = BANKS.map((bank) => ({
  back: bank.back,
  front: bank.front,
  rims: [...bank.back, ...bank.front].map(([cx, cy, r]) => rimPath(cx, cy, r)),
  curls: bank.curls.map(([cx, cy, r]) => spiralPath(cx, cy, r, 1.35)),
}))

export const STARS = Array.from({ length: 110 }, () => ({
  x: round(random() * 160),
  y: round(random() * 90),
  r: round(0.08 + random() * 0.22),
  o: round(0.25 + random() * 0.65),
}))

export const TWINKLES = Array.from({ length: 9 }, (_, i) => ({
  x: round(8 + random() * 144),
  y: round(6 + random() * 72),
  r: round(0.9 + random() * 1.3),
  delay: `${round(i * 0.7)}s`,
}))
