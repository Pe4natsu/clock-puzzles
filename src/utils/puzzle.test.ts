import { describe, expect, it } from 'vitest'

import {
  countSolutions,
  findSolution,
  generatePuzzle,
  jumpTargets,
  legalMoves,
  MAX_SIZE,
  MIN_SIZE,
  range,
  seededRandom,
} from './puzzle'

/** Plays a sequence of selections, asserting each is legal. */
function play(values: readonly number[], moves: readonly number[]) {
  const consumed = values.map(() => false)
  let current: number | null = null
  for (const m of moves) {
    expect(legalMoves(values, consumed, current)).toContain(m)
    consumed[m] = true
    current = m
  }
  return { consumed, current }
}

describe('jumpTargets', () => {
  it('measures distance on the full dial, wrapping around', () => {
    expect(jumpTargets([2, 1, 1, 1, 1, 1], 0)).toEqual([2, 4])
    expect(jumpTargets([1, 1, 1, 1, 1, 3], 5)).toEqual([2]) // 5+3 and 5-3 are both 2 (mod 6)
  })
})

describe('legalMoves', () => {
  it('allows any slot before the first move', () => {
    expect(legalMoves([1, 1, 1, 1, 1], [false, true, false, false, false], null)).toEqual([
      0, 2, 3, 4,
    ])
  })

  it('still counts consumed slots when jumping', () => {
    // From slot 0 (value 2), slot 1 being consumed does not shorten the jump.
    const values = [2, 1, 1, 1, 1, 1]
    expect(legalMoves(values, [true, true, false, false, false, false], 0)).toEqual([2, 4])
  })

  it('excludes consumed targets', () => {
    const values = [2, 1, 1, 1, 1, 1]
    expect(legalMoves(values, [true, false, true, false, false, false], 0)).toEqual([4])
  })
})

describe('findSolution / countSolutions', () => {
  it('detects an unsolvable puzzle', () => {
    // Slots 1..5 only jump +3 (pairs 1-4, 2-5, then 3 to 0); slot 0 jumps to 2 or 4.
    // No single path can cover both pairs, so there is no solution.
    const unsolvable = [2, 3, 3, 3, 3, 3]
    expect(
      findSolution(
        unsolvable,
        unsolvable.map(() => false),
        null,
      ),
    ).toBeNull()
    expect(countSolutions(unsolvable)).toBe(0)
  })

  it('returns a playable completion from a mid-game state', () => {
    const { values, solution } = generatePuzzle(9, seededRandom(7))
    const { consumed, current } = play(values, solution.slice(0, 4))
    const rest = findSolution(values, consumed, current)
    expect(rest).not.toBeNull()
    const final = play(values, [...solution.slice(0, 4), ...rest!])
    expect(final.consumed.every(Boolean)).toBe(true)
  })
})

describe('generatePuzzle', () => {
  it('produces solvable puzzles with in-range values for every size', () => {
    const random = seededRandom(2012)
    for (let size = MIN_SIZE; size <= MAX_SIZE; size++) {
      for (let trial = 0; trial < 20; trial++) {
        const { values, solution } = generatePuzzle(size, random, 4)
        expect(values).toHaveLength(size)
        for (const v of values) {
          expect(v).toBeGreaterThanOrEqual(1)
          expect(v).toBeLessThanOrEqual(Math.floor(size / 2))
        }
        expect([...solution].sort((a, b) => a - b)).toEqual(range(size))
        expect(play(values, solution).consumed.every(Boolean)).toBe(true)
        expect(countSolutions(values)).toBeGreaterThan(0)
      }
    }
  })

  it('is deterministic for a given seed', () => {
    expect(generatePuzzle(11, seededRandom(42))).toEqual(generatePuzzle(11, seededRandom(42)))
  })

  it('rejects sizes outside the supported range', () => {
    expect(() => generatePuzzle(MIN_SIZE - 1)).toThrow(RangeError)
    expect(() => generatePuzzle(MAX_SIZE + 1)).toThrow(RangeError)
  })
})
