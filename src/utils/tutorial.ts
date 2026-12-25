import type { Messages } from '@/content/locales'
import type { Puzzle } from '@/utils/puzzle'

/**
 * Hand-made 6-crystal clock (slots numbered clockwise from the top). The guided picks
 * 0 -> 4 -> 1 show both hands, then a jump over the empty top setting; from there every
 * legal move still wins, so the player finishes alone.
 */
export const TUTORIAL_PUZZLE: Puzzle = {
  values: [2, 2, 1, 2, 3, 3],
  solution: [0, 4, 1, 3, 5, 2],
}

type PickText = keyof Messages['tutorial']['steps']
type CountText = keyof Messages['tutorial']['counts']

export type TutorialStep =
  /** The player picks: the guided crystal, or any legal one when `guide` is null. */
  | { kind: 'pick'; text: PickText; guide: number | null }
  /** Explanation, advanced with Continue; `marks` are the settings counted, in order. */
  | { kind: 'explain'; text: CountText; marks: readonly number[] }

export const TUTORIAL_STEPS: readonly TutorialStep[] = [
  { kind: 'pick', text: 'start', guide: 0 },
  { kind: 'explain', text: 'value', marks: [] },
  { kind: 'explain', text: 'gold', marks: [1, 2] },
  { kind: 'explain', text: 'silver', marks: [5, 4] },
  { kind: 'pick', text: 'pick', guide: 4 },
  { kind: 'explain', text: 'empty', marks: [5, 0, 1] },
  { kind: 'explain', text: 'meet', marks: [3, 2, 1] },
  { kind: 'pick', text: 'pickMeet', guide: 1 },
  { kind: 'pick', text: 'free', guide: null },
  { kind: 'pick', text: 'finish', guide: null },
]
