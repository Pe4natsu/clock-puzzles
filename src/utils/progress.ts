/** Saved sessions per mode, validated on load so stale or edited data is ignored. */
import { isSeed } from '@/utils/modes'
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
  status: StreakStatus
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
    status: v.status as StreakStatus,
  }
}

export function saveStreak(save: StreakSave): void {
  saveJson('streak', save)
}

/** Largest puzzle size cleared in any streak run, or 0. */
export function loadStreakBest(): number {
  const v = loadJson('streak-best')
  return isInt(v) ? v : 0
}

export function saveStreakBest(size: number): void {
  if (size > loadStreakBest()) saveJson('streak-best', size)
}
