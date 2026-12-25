/**
 * Periodic solutions of the equal-mass planar three-body problem (G = m = 1).
 * State layout: [x1, y1, x2, y2, x3, y3, vx1, vy1, vx2, vy2, vx3, vy3].
 */
export interface Orbit {
  name: string
  state: readonly number[]
  period: number
}

export interface OrbitTrack {
  /** Body positions per sample: 6 numbers each, the last sample closes the loop. */
  frames: Float64Array
  /** Samples in one period; frame `count` equals frame 0. */
  count: number
  bounds: { minX: number; maxX: number; minY: number; maxY: number }
}

export const SAMPLES_PER_UNIT = 90
const STEP_ETA = 0.002

/** Collinear start of the Suvakov-Dmitrasinovic families (bodies at -1, +1 and 0). */
function collinear(name: string, p1: number, p2: number, period: number): Orbit {
  return { name, state: [-1, 0, 1, 0, 0, 0, p1, p2, p1, p2, -2 * p1, -2 * p2], period }
}

/** Lagrange's rotating equilateral triangle on the unit circle. */
function lagrange(): Orbit {
  const speed = 3 ** -0.25
  const state = Array.from({ length: 12 }, () => 0)
  for (let i = 0; i < 3; i++) {
    const a = Math.PI / 2 + (i * 2 * Math.PI) / 3
    state[2 * i] = Math.cos(a)
    state[2 * i + 1] = Math.sin(a)
    state[6 + 2 * i] = -Math.sin(a) * speed
    state[7 + 2 * i] = Math.cos(a) * speed
  }
  return { name: 'Lagrange', state, period: (2 * Math.PI) / speed }
}

export const ORBITS: readonly Orbit[] = [
  collinear('Figure-eight', 0.347111, 0.532728, 6.324449),
  collinear('Butterfly I', 0.306893, 0.125507, 6.235641),
  collinear('Butterfly II', 0.392955, 0.097579, 7.0039),
  collinear('Butterfly III', 0.405916, 0.230163, 13.865763),
  collinear('Moth I', 0.464445, 0.39606, 14.893911),
  collinear('Goggles', 0.0833, 0.127889, 10.466818),
  collinear('Yin-yang Ib', 0.282699, 0.327209, 10.962563),
  collinear('Moth II', 0.439166, 0.452968, 28.670278),
  collinear('Moth III', 0.383444, 0.377364, 25.840618),
  collinear('Dragonfly', 0.080584, 0.588836, 21.270975),
  collinear('Yin-yang Ia', 0.513938, 0.304736, 17.32837),
  collinear('Yin-yang II', 0.416822, 0.330333, 55.789829),
  collinear('Bumblebee', 0.184279, 0.587188, 63.534541),
  lagrange(),
]

function derivative(s: Float64Array, out: Float64Array) {
  out.fill(0)
  for (let i = 0; i < 6; i++) out[i] = s[6 + i]!
  for (let i = 0; i < 3; i++) {
    for (let j = i + 1; j < 3; j++) {
      const dx = s[2 * j]! - s[2 * i]!
      const dy = s[2 * j + 1]! - s[2 * i + 1]!
      const r2 = dx * dx + dy * dy
      const inv = 1 / (r2 * Math.sqrt(r2))
      out[6 + 2 * i]! += dx * inv
      out[7 + 2 * i]! += dy * inv
      out[6 + 2 * j]! -= dx * inv
      out[7 + 2 * j]! -= dy * inv
    }
  }
}

function minDistance(s: Float64Array) {
  let min = Infinity
  for (let i = 0; i < 3; i++) {
    for (let j = i + 1; j < 3; j++) {
      min = Math.min(min, Math.hypot(s[2 * j]! - s[2 * i]!, s[2 * j + 1]! - s[2 * i + 1]!))
    }
  }
  return min
}

function rk4Step(s: Float64Array, dt: number, scratch: Float64Array[]) {
  const [k1, k2, k3, k4, tmp] = scratch as [
    Float64Array,
    Float64Array,
    Float64Array,
    Float64Array,
    Float64Array,
  ]
  derivative(s, k1)
  for (let i = 0; i < 12; i++) tmp[i] = s[i]! + (dt / 2) * k1[i]!
  derivative(tmp, k2)
  for (let i = 0; i < 12; i++) tmp[i] = s[i]! + (dt / 2) * k2[i]!
  derivative(tmp, k3)
  for (let i = 0; i < 12; i++) tmp[i] = s[i]! + dt * k3[i]!
  derivative(tmp, k4)
  for (let i = 0; i < 12; i++) s[i]! += (dt / 6) * (k1[i]! + 2 * k2[i]! + 2 * k3[i]! + k4[i]!)
}

/** Integrates one period, sampled at even time steps. Steps shrink near close encounters. */
export function simulateOrbit(orbit: Orbit): OrbitTrack {
  const count = Math.ceil(orbit.period * SAMPLES_PER_UNIT)
  const frames = new Float64Array((count + 1) * 6)
  const state = Float64Array.from(orbit.state)
  const scratch = Array.from({ length: 5 }, () => new Float64Array(12))
  frames.set(state.subarray(0, 6), 0)
  let t = 0
  for (let k = 1; k <= count; k++) {
    const target = (k * orbit.period) / count
    while (t < target) {
      const dt = Math.min(STEP_ETA * minDistance(state) ** 1.5, target - t)
      rk4Step(state, dt, scratch)
      t += dt
    }
    frames.set(state.subarray(0, 6), k * 6)
  }
  const bounds = { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity }
  for (let i = 0; i < frames.length; i += 2) {
    bounds.minX = Math.min(bounds.minX, frames[i]!)
    bounds.maxX = Math.max(bounds.maxX, frames[i]!)
    bounds.minY = Math.min(bounds.minY, frames[i + 1]!)
    bounds.maxY = Math.max(bounds.maxY, frames[i + 1]!)
  }
  return { frames, count, bounds }
}

/** Largest distance any body ends from where it started after one period. */
export function closureError(track: OrbitTrack) {
  let max = 0
  for (let i = 0; i < 6; i += 2) {
    const end = track.count * 6 + i
    max = Math.max(
      max,
      Math.hypot(
        track.frames[end]! - track.frames[i]!,
        track.frames[end + 1]! - track.frames[i + 1]!,
      ),
    )
  }
  return max
}

/** Random orbit index, different from `exclude` when given. */
export function pickOrbit(random: () => number, exclude?: number) {
  if (exclude === undefined) return Math.floor(random() * ORBITS.length)
  const index = Math.floor(random() * (ORBITS.length - 1))
  return index >= exclude ? index + 1 : index
}
