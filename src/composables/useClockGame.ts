import { computed, type MaybeRefOrGetter, ref, toValue } from 'vue'

import { findSolution, jumpTargets, legalMoves, type Puzzle } from '@/utils/puzzle'

export type GameStatus = 'ready' | 'playing' | 'won' | 'lost'

/**
 * Reactive play state for one clock puzzle. The puzzle comes from the caller (a mode page);
 * when the caller switches puzzles it also calls `reset` or `load`.
 */
export function useClockGame(puzzle: MaybeRefOrGetter<Puzzle>) {
  /** Slots consumed so far, in selection order. */
  const path = ref<number[]>([])
  const hint = ref<number | null>(null)

  const values = computed(() => toValue(puzzle).values)
  const total = computed(() => values.value.length)
  const consumed = computed(() => {
    const flags = values.value.map(() => false)
    for (const i of path.value) flags[i] = true
    return flags
  })
  const current = computed(() => path.value.at(-1) ?? null)
  const moves = computed(() => legalMoves(values.value, consumed.value, current.value))
  /** Where the hands point (consumed or not), or [] before the first move. */
  const handTargets = computed(() =>
    current.value === null ? [] : jumpTargets(values.value, current.value),
  )

  const status = computed<GameStatus>(() => {
    if (path.value.length === 0) return 'ready'
    if (path.value.length === total.value) return 'won'
    return moves.value.length === 0 ? 'lost' : 'playing'
  })

  function select(slot: number): boolean {
    if (!moves.value.includes(slot)) return false
    path.value = [...path.value, slot]
    hint.value = null
    return true
  }

  function undo() {
    if (path.value.length === 0) return
    path.value = path.value.slice(0, -1)
    hint.value = null
  }

  function reset() {
    path.value = []
    hint.value = null
  }

  /** Replays a saved path, stopping at the first move that is not legal for this puzzle. */
  function load(saved: readonly number[]) {
    reset()
    for (const slot of saved) {
      if (!select(slot)) break
    }
  }

  /** Highlights the next slot of a winning line from the current position. */
  function showHint() {
    if (status.value === 'won') return
    hint.value = findSolution(values.value, consumed.value, current.value)?.[0] ?? null
  }

  return {
    values,
    total,
    path,
    consumed,
    current,
    moves,
    handTargets,
    status,
    hint,
    select,
    undo,
    reset,
    load,
    showHint,
  }
}

export type ClockGame = ReturnType<typeof useClockGame>
