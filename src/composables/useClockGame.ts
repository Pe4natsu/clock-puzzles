import { computed, ref, shallowRef } from 'vue'

import {
  findSolution,
  generatePuzzle,
  jumpTargets,
  legalMoves,
  type Puzzle,
  type Random,
} from '@/utils/puzzle'

export type GameStatus = 'ready' | 'playing' | 'won' | 'lost'

/** Reactive game state for one clock puzzle session. */
export function useClockGame(initialSize = 7, random: Random = Math.random) {
  const size = ref(initialSize)
  const puzzle = shallowRef<Puzzle>(generatePuzzle(initialSize, random))
  /** Slots consumed so far, in selection order. */
  const path = ref<number[]>([])
  const hint = ref<number | null>(null)
  const hintMessage = ref<string | null>(null)

  const values = computed(() => puzzle.value.values)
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

  function clearHint() {
    hint.value = null
    hintMessage.value = null
  }

  function select(slot: number): boolean {
    if (!moves.value.includes(slot)) return false
    path.value = [...path.value, slot]
    clearHint()
    return true
  }

  function undo() {
    if (path.value.length === 0) return
    path.value = path.value.slice(0, -1)
    clearHint()
  }

  function reset() {
    path.value = []
    clearHint()
  }

  function newPuzzle(nextSize = size.value) {
    size.value = nextSize
    puzzle.value = generatePuzzle(nextSize, random)
    reset()
  }

  /** Highlights the next slot of a winning line from the current position. */
  function showHint() {
    if (status.value === 'won') return
    const rest = findSolution(values.value, consumed.value, current.value)
    if (rest && rest.length > 0) {
      hint.value = rest[0]!
      hintMessage.value = null
    } else {
      hint.value = null
      hintMessage.value = 'No way to finish from here. Undo a few steps.'
    }
  }

  return {
    size,
    values,
    total,
    path,
    consumed,
    current,
    moves,
    handTargets,
    status,
    hint,
    hintMessage,
    select,
    undo,
    reset,
    newPuzzle,
    showHint,
  }
}
