import { describe, expect, it } from 'vitest'

import {
  DAILY_SIZES,
  dailyPuzzle,
  dateKey,
  isDateKey,
  isSeed,
  randomSeed,
  STREAK_SIZES,
  streakPuzzle,
} from '@/utils/modes'

describe('modes', () => {
  it('formats and validates calendar days', () => {
    expect(dateKey(new Date(2026, 0, 5))).toBe('2026-01-05')
    expect(isDateKey('2026-02-28')).toBe(true)
    expect(isDateKey('2026-02-30')).toBe(false)
    expect(isDateKey('26-2-1')).toBe(false)
  })

  it('deals the same five daily puzzles for a day, and others the next day', () => {
    const today = DAILY_SIZES.map((_, i) => dailyPuzzle('2026-12-25', i).values)
    expect(today.map((v) => v.length)).toEqual([5, 6, 7, 8, 9])
    expect(DAILY_SIZES.map((_, i) => dailyPuzzle('2026-12-25', i).values)).toEqual(today)
    expect(dailyPuzzle('2026-12-26', 4).values).not.toEqual(today[4])
  })

  it('climbs from 5 to 13 crystals, and a reroll deals another puzzle', () => {
    expect(STREAK_SIZES).toEqual([5, 6, 7, 8, 9, 10, 11, 12, 13])
    const first = streakPuzzle('abc123', 8, 0).values
    expect(first).toHaveLength(13)
    expect(streakPuzzle('abc123', 8, 0).values).toEqual(first)
    expect(streakPuzzle('abc123', 8, 1).values).not.toEqual(first)
  })

  it('makes URL-safe seeds', () => {
    expect(isSeed(randomSeed())).toBe(true)
    expect(isSeed('Abc')).toBe(false)
  })
})
