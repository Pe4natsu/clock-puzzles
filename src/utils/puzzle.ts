/**
 * Core rules of the "Hands of Time" clock puzzle (Final Fantasy XIII-2).
 *
 * N slots sit evenly around a clock face; slot i carries a number values[i].
 * Selecting a slot consumes it and points the two clock hands at
 * (i + values[i]) mod N and (i - values[i]) mod N. The next selection must be
 * one of those targets that has not been consumed yet. Consumed slots keep
 * their place on the dial, so distances are always measured on the full clock.
 * The puzzle is solved once every slot has been consumed.
 *
 * Everything here is pure and framework-free so it can be unit tested.
 */

export type Random = () => number

export const MIN_SIZE = 5
export const MAX_SIZE = 13

export interface Puzzle {
  /** values[i] is the jump distance printed on slot i (1..floor(N/2)). */
  readonly values: readonly number[]
  /** One known solution: slot indices in the order they are consumed. */
  readonly solution: readonly number[]
}

const mod = (a: number, n: number): number => ((a % n) + n) % n

export function range(n: number): number[] {
  return Array.from({ length: n }, (_, i) => i)
}

/** Fisher-Yates shuffle returning a new array. */
export function shuffle<T>(items: readonly T[], random: Random): T[] {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

/** The (one or two) slots the hands point at from `from`. */
export function jumpTargets(values: readonly number[], from: number): number[] {
  const n = values.length
  const v = values[from] ?? 0
  const clockwise = mod(from + v, n)
  const counterClockwise = mod(from - v, n)
  return clockwise === counterClockwise ? [clockwise] : [clockwise, counterClockwise]
}

/**
 * Slots the player may select now. Before the first move any slot is legal;
 * afterwards only unconsumed hand targets are.
 */
export function legalMoves(
  values: readonly number[],
  consumed: readonly boolean[],
  current: number | null,
): number[] {
  if (current === null) return range(values.length).filter((i) => !consumed[i])
  return jumpTargets(values, current).filter((t) => !consumed[t])
}

function toMask(consumed: readonly boolean[]): number {
  return consumed.reduce((mask, used, i) => (used ? mask | (1 << i) : mask), 0)
}

/**
 * Finds a way to finish the puzzle from the given state.
 * Returns the remaining slots to select, in order (empty if already solved),
 * or null when the position is a dead end.
 */
export function findSolution(
  values: readonly number[],
  consumed: readonly boolean[],
  current: number | null,
): number[] | null {
  const n = values.length
  const full = (1 << n) - 1
  const dead = new Uint8Array((1 << n) * n) // memo of known dead (mask, pos)

  const extend = (mask: number, pos: number): number[] | null => {
    if (mask === full) return []
    const key = mask * n + pos
    if (dead[key]) return null
    for (const t of jumpTargets(values, pos)) {
      if (mask & (1 << t)) continue
      const rest = extend(mask | (1 << t), t)
      if (rest) return [t, ...rest]
    }
    dead[key] = 1
    return null
  }

  const mask = toMask(consumed)
  if (current !== null) return extend(mask, current)
  if (mask === full) return []
  for (const start of range(n)) {
    if (mask & (1 << start)) continue
    const rest = extend(mask | (1 << start), start)
    if (rest) return [start, ...rest]
  }
  return null
}

/** Number of distinct complete solutions (over every possible start). */
export function countSolutions(values: readonly number[]): number {
  const n = values.length
  const full = (1 << n) - 1
  const memo = new Float64Array((1 << n) * n).fill(-1)

  const ways = (mask: number, pos: number): number => {
    if (mask === full) return 1
    const key = mask * n + pos
    const cached = memo[key]!
    if (cached >= 0) return cached
    let total = 0
    for (const t of jumpTargets(values, pos)) {
      if (!(mask & (1 << t))) total += ways(mask | (1 << t), t)
    }
    memo[key] = total
    return total
  }

  return range(n).reduce((sum, s) => sum + ways(1 << s, s), 0)
}

/**
 * Builds a puzzle that is solvable by construction: shuffle the slots into a
 * solve order, then label each slot with the shortest distance to the next.
 * The last slot's label is never used, so it gets any valid value.
 */
export function buildFromOrder(order: readonly number[], random: Random): Puzzle {
  const n = order.length
  const values = new Array<number>(n).fill(1)
  for (let k = 0; k < n - 1; k++) {
    const from = order[k]!
    const d = mod(order[k + 1]! - from, n)
    values[from] = Math.min(d, n - d)
  }
  values[order[n - 1]!] = 1 + Math.floor(random() * Math.floor(n / 2))
  return { values, solution: [...order] }
}

/**
 * Generates a random solvable puzzle. Several candidates are built and the one
 * with the fewest solutions is kept, so puzzles feel deliberate rather than
 * trivially open.
 */
export function generatePuzzle(
  size: number,
  random: Random = Math.random,
  candidates = 24,
): Puzzle {
  if (!Number.isInteger(size) || size < MIN_SIZE || size > MAX_SIZE) {
    throw new RangeError(`Puzzle size must be an integer from ${MIN_SIZE} to ${MAX_SIZE}`)
  }
  let best: Puzzle | null = null
  let bestCount = Infinity
  for (let c = 0; c < Math.max(1, candidates); c++) {
    const puzzle = buildFromOrder(shuffle(range(size), random), random)
    const count = countSolutions(puzzle.values)
    if (count < bestCount) {
      best = puzzle
      bestCount = count
    }
  }
  return best!
}

/** Small seedable PRNG (mulberry32), handy for tests and shareable seeds. */
export function seededRandom(seed: number): Random {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
