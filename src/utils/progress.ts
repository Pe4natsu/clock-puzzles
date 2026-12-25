/** Saved sessions per mode, validated on load so stale or edited data is ignored. */
import { ENDLESS_PUZZLES_PER_LEVEL, isSeed } from '@/utils/modes'
import { MAX_SIZE, MIN_SIZE } from '@/utils/puzzle'
import { loadJson, saveJson } from '@/utils/storage'

export interface CasualSave {
  size: number
  seed: string
  path: number[]
}

export interface DailySave {
  solved: boolean[]
  step: number
  path: number[]
}

export type StreakStatus = 'playing' | 'over' | 'complete'

export interface StreakSave {
  seed: string
  level: number
  reroll: number
  path: number[]
  remainingMs: number
  /** Time spent on the levels already cleared. */
  elapsedMs: number
  status: StreakStatus
}

/** Older saves kept the size only, so their time is null. */
export interface StreakBest {
  size: number
  ms: number | null
}

export interface EndlessSave {
  seed: string
  level: number
  index: number
  path: number[]
  hints: number
}

type Fields = Record<string, unknown>

const KEEP_DAILY_DAYS = 14
const STREAK_STATUSES: readonly unknown[] = ['playing', 'over', 'complete']

const isRecord = (v: unknown): v is Fields => typeof v === 'object' && v !== null
const isInt = (v: unknown): v is number => Number.isInteger(v)
const isPath = (v: unknown): v is number[] => Array.isArray(v) && v.every(isInt)
const isSeedText = (v: unknown): v is string => typeof v === 'string' && isSeed(v)

export function loadCasual(): CasualSave | null {
  const v = loadJson('casual')
  if (!isRecord(v) || !isInt(v.size) || v.size < MIN_SIZE || v.size > MAX_SIZE) return null
  if (!isSeedText(v.seed) || !isPath(v.path)) return null
  return { size: v.size, seed: v.seed, path: v.path }
}

export function saveCasual(save: CasualSave): void {
  saveJson('casual', save)
}

function loadDailyDays(): Fields {
  const v = loadJson('daily')
  return isRecord(v) ? v : {}
}

export function loadDaily(date: string): DailySave | null {
  const v = loadDailyDays()[date]
  if (!isRecord(v) || !isInt(v.step) || !isPath(v.path)) return null
  if (!Array.isArray(v.solved) || !v.solved.every((s) => typeof s === 'boolean')) return null
  return { solved: v.solved, step: v.step, path: v.path }
}

/** Keeps the most recent days only. */
export function saveDaily(date: string, save: DailySave): void {
  const days = Object.entries({ ...loadDailyDays(), [date]: save })
    .sort(([a], [b]) => b.localeCompare(a))
    .slice(0, KEEP_DAILY_DAYS)
  saveJson('daily', Object.fromEntries(days))
}

export function loadStreak(): StreakSave | null {
  const v = loadJson('streak')
  if (!isRecord(v) || !isSeedText(v.seed) || !isInt(v.level) || !isInt(v.reroll)) return null
  if (!isPath(v.path) || typeof v.remainingMs !== 'number') return null
  if (!STREAK_STATUSES.includes(v.status)) return null
  return {
    seed: v.seed,
    level: v.level,
    reroll: v.reroll,
    path: v.path,
    remainingMs: v.remainingMs,
    elapsedMs: typeof v.elapsedMs === 'number' ? v.elapsedMs : 0,
    status: v.status as StreakStatus,
  }
}

export function saveStreak(save: StreakSave): void {
  saveJson('streak', save)
}

/** Best streak run: the largest size cleared, then the fastest time to clear it. */
export function loadStreakBest(): StreakBest {
  const v = loadJson('streak-best')
  if (isInt(v)) return { size: v, ms: null }
  if (isRecord(v) && isInt(v.size) && typeof v.ms === 'number') return { size: v.size, ms: v.ms }
  return { size: 0, ms: null }
}

/** Saves the run if it beats the record, and tells whether it did. */
export function saveStreakBest(run: { size: number; ms: number }): boolean {
  const best = loadStreakBest()
  const isBetter =
    run.size > best.size || (run.size === best.size && run.ms < (best.ms ?? Infinity))
  if (isBetter) saveJson('streak-best', run)
  return isBetter
}

export function loadEndless(): EndlessSave | null {
  const v = loadJson('endless')
  if (!isRecord(v) || !isSeedText(v.seed) || !isInt(v.level) || v.level < 1) return null
  if (!isInt(v.index) || v.index < 0 || v.index >= ENDLESS_PUZZLES_PER_LEVEL) return null
  if (!isPath(v.path)) return null
  const hints = isInt(v.hints) && v.hints > 0 ? v.hints : 0
  return { seed: v.seed, level: v.level, index: v.index, path: v.path, hints }
}

export function saveEndless(save: EndlessSave): void {
  saveJson('endless', save)
}
