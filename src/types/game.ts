import type { GameIconName } from '@/components/atoms/GameIcon.vue'
import type { Messages } from '@/content/locales'

/** A game command, shown both as a dock button and as a keyboard shortcut. */
export interface GameAction {
  /** Lower-case keyboard key. */
  key: string
  icon: GameIconName
  pick: (messages: Messages) => string
  run: () => void
  isDisabled?: boolean
  isAccent?: boolean
}
