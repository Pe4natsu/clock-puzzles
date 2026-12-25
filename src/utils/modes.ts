/** Rules and deterministic puzzles for the game modes. */
import {
  generatePuzzle,
  MAX_SIZE,
  MIN_SIZE,
  type Puzzle,
  range,
  seededRandom,
} from '@/utils/puzzle'

export const DAILY_SIZES = [5, 6, 7, 8, 9] as const
export const STREAK_SIZES = range(MAX_SIZE - MIN_SIZE + 1).map((i) => MIN_SIZE + i)
export const CASUAL_DEFAULT_SIZE = 7
/** Streak time limit per puzzle, which grows with its size. */
export const STREAK_SECONDS_PER_CRYSTAL = 20

export function streakTimeLimitMs(size: number): number {
  return size * STREAK_SECONDS_PER_CRYSTAL * 1000
}

/** Hashes the parts into one 32-bit seed (FNV-1a). */
export function mixSeed(...parts: readonly (string | number)[]): number {
  let hash = 0x811c9dc5
  for (const char of parts.join(':')) {
    hash ^= char.charCodeAt(0)
    hash = Math.imul(hash, 0x01000193)
  }
  return hash >>> 0
}

/** Short random id used in URLs, e.g. "k3j9x2". */
export function randomSeed(): string {
  return Math.floor(Math.random() * 36 ** 6)
    .toString(36)
    .padStart(6, '0')
}

export function isSeed(value: string): boolean {
  return /^[0-9a-z]{1,12}$/.test(value)
}

/** The player's local calendar day as YYYY-MM-DD. */
export function dateKey(date = new Date()): string {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export function isDateKey(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const [year, month, day] = value.split('-').map(Number) as [number, number, number]
  const date = new Date(year, month - 1, day)
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day
}

/** "December 25" / "25 décembre", in the given language. */
export function formatDay(key: string, language: string): string {
  return new Intl.DateTimeFormat(language, {
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${key}T00:00:00Z`))
}

export function casualPuzzle(size: number, seed: string): Puzzle {
  return generatePuzzle(size, seededRandom(mixSeed('casual', seed, size)))
}

/** Same five puzzles for everyone on a given day. */
export function dailyPuzzle(date: string, index: number): Puzzle {
  const size = DAILY_SIZES[index] ?? DAILY_SIZES[0]
  return generatePuzzle(size, seededRandom(mixSeed('daily', date, size)))
}

/** Each reset ("reroll") of a streak level deals a different puzzle of the same size. */
export function streakPuzzle(seed: string, level: number, reroll: number): Puzzle {
  const size = STREAK_SIZES[level] ?? MIN_SIZE
  return generatePuzzle(size, seededRandom(mixSeed('streak', seed, level, reroll)))
}

export const ENDLESS_PUZZLES_PER_LEVEL = 7
/** Every this many endless puzzles sealed earns a hint. */
export const ENDLESS_PUZZLES_PER_HINT = 5
/** The average endless size covers about 63% of the way from 5 to 13 crystals in this many levels. */
const ENDLESS_RAMP_LEVELS = 20
const ENDLESS_SIZE_SPREAD = 1.5

/**
 * Sizes of one endless level, smallest first. The average size eases from 5 toward 13
 * crystals without quite reaching it: gentle at first, and it never runs out of levels.
 */
export function endlessSizes(seed: string, level: number): number[] {
  const random = seededRandom(mixSeed('endless-sizes', seed, level))
  const ramp = 1 - Math.exp(-(level - 1) / ENDLESS_RAMP_LEVELS)
  const center = MIN_SIZE + (MAX_SIZE - MIN_SIZE) * ramp
  return range(ENDLESS_PUZZLES_PER_LEVEL)
    .map(() => Math.round(center + (random() * 2 - 1) * ENDLESS_SIZE_SPREAD))
    .map((size) => Math.min(Math.max(size, MIN_SIZE), MAX_SIZE))
    .sort((a, b) => a - b)
}

/**
 * Early levels keep the first puzzle built, which often has several solutions;
 * later levels keep the tightest of more candidates.
 */
export function endlessPuzzle(seed: string, level: number, index: number): Puzzle {
  const size = endlessSizes(seed, level)[index] ?? MIN_SIZE
  const candidates = Math.min(1 + 2 * (level - 1), 32)
  return generatePuzzle(size, seededRandom(mixSeed('endless', seed, level, index)), candidates)
}

/** "1:23", rounding up to the next second. */
export function formatClock(ms: number): string {
  const seconds = Math.ceil(ms / 1000)
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}
