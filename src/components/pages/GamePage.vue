<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'

import TitleBlock from '@/components/molecules/TitleBlock.vue'
import ClockBoard from '@/components/organisms/ClockBoard.vue'
import GamePanel from '@/components/organisms/GamePanel.vue'
import GameLayout from '@/components/templates/GameLayout.vue'
import { useClockGame } from '@/composables/useClockGame'
import { MAX_SIZE, MIN_SIZE, range } from '@/utils/puzzle'

const SIZES = range(MAX_SIZE - MIN_SIZE + 1).map((i) => MIN_SIZE + i)

const game = useClockGame(7)
const {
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
} = game

function handleKeydown(event: KeyboardEvent) {
  if (event.ctrlKey || event.metaKey || event.altKey) return
  const target = event.target as HTMLElement | null
  if (target && ['INPUT', 'SELECT', 'TEXTAREA'].includes(target.tagName)) return
  const actions: Record<string, () => void> = {
    u: game.undo,
    r: game.reset,
    h: game.showHint,
    n: () => game.newPuzzle(),
  }
  const action = actions[event.key.toLowerCase()]
  if (action) {
    event.preventDefault()
    action()
  }
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <GameLayout>
    <template #header>
      <TitleBlock
        title="Hands of Time"
        tagline="Clear every number on the clock by following its hands."
      />
    </template>

    <template #board>
      <ClockBoard
        :values="values"
        :consumed="consumed"
        :current="current"
        :moves="moves"
        :hand-targets="handTargets"
        :hint="hint"
        :status="status"
        @select="game.select"
      />
    </template>

    <template #panel>
      <GamePanel
        :size="size"
        :status="status"
        :progress="path.length"
        :total="total"
        :hint-message="hintMessage"
        :sizes="SIZES"
        @update:size="game.newPuzzle"
        @new-puzzle="game.newPuzzle()"
        @undo="game.undo"
        @reset="game.reset"
        @hint="game.showHint"
      />
    </template>

    <template #footer>
      Fan-made remake of the "Hands of Time" temporal rift puzzle from Final Fantasy XIII-2. Not
      affiliated with Square Enix.
    </template>
  </GameLayout>
</template>
