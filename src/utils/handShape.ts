/**
 * Ornate filigree clock hand in design units: pointing up, pivot at 0,0, tip at y = -102.
 * Scale by `length / 100`. Solids use the even-odd rule for their cutouts; scrolls are
 * open strokes drawn on the right and mirrored for the left.
 */
type Point = readonly [number, number]
type Segment =
  readonly ['L', number, number] | readonly ['C', number, number, number, number, number, number]

const endOf = (s: Segment): Point => (s[0] === 'L' ? [s[1], s[2]] : [s[5], s[6]])

/** Closed outline from its right half, mirrored about the y axis. Start and end lie on the axis. */
function symmetric(start: Point, segments: readonly Segment[]): string {
  const points = [start, ...segments.map(endOf)]
  let d = `M${start[0]} ${start[1]}`
  for (const s of segments) {
    d += s[0] === 'L' ? `L${s[1]} ${s[2]}` : `C${s[1]} ${s[2]} ${s[3]} ${s[4]} ${s[5]} ${s[6]}`
  }
  for (let i = segments.length - 1; i >= 0; i--) {
    const s = segments[i]!
    const [x, y] = points[i]!
    d += s[0] === 'L' ? `L${-x} ${y}` : `C${-s[3]} ${s[4]} ${-s[1]} ${s[2]} ${-x} ${y}`
  }
  return `${d}Z`
}

function ring(cy: number, r: number): string {
  return `M${r} ${cy}A${r} ${r} 0 1 0 ${-r} ${cy}A${r} ${r} 0 1 0 ${r} ${cy}Z`
}

const UPPER = symmetric(
  [0, -102],
  [
    ['L', 1.1, -95],
    ['L', 0.9, -93.6],
    ['C', 3.2, -92.2, 4.5, -89.2, 3.8, -86.6],
    ['C', 3.3, -85.1, 2.1, -84.5, 1.5, -83.6],
    ['L', 1.5, -79],
    ['C', 4.3, -71, 4.3, -51, 1.6, -42],
    ['L', 1.6, -40.6],
    ['L', 2.6, -39.6],
    ['L', 2.6, -38.4],
    ['L', 1.5, -37.4],
    ['L', 1.5, -30],
    ['L', 0, -30],
  ],
)
const FLEUR_CUT = 'M0 -91.4L1.6 -88.2L0 -85.4L-1.6 -88.2Z'
const SLIT_CUT = 'M0 -75C1.7 -68 1.7 -52 0 -45C-1.7 -52 -1.7 -68 0 -75Z'

const LOWER = symmetric(
  [0, -22.4],
  [
    ['L', 1.5, -22.4],
    ['L', 1.5, 18],
    ['L', 2.8, 25],
    ['L', 0, 34],
  ],
)

export const HAND_SOLIDS = [
  `${UPPER}${FLEUR_CUT}${SLIT_CUT}`,
  `${ring(-26.5, 5)}${ring(-26.5, 2.6)}`,
  LOWER,
] as const

export const HAND_SCROLLS = [
  // Large scroll under the fleur, curling down into a spiral.
  'M1.6 -82.6C4.6 -86 9.6 -87 10.4 -82.6C11 -78.8 7.3 -77.6 6.5 -80C6 -81.8 7.7 -82.6 8.3 -81.4',
  // Small curl at the top of the shaft.
  'M1.7 -78.6C4.4 -77.8 5.3 -75.4 4.1 -74.2C3.4 -73.5 2.6 -74.2 3 -75',
  // Small curl above the ring.
  'M2 -39C4.8 -39.6 6.2 -36.6 5 -34.6C4.2 -33.4 3 -34.2 3.5 -35.2',
] as const
