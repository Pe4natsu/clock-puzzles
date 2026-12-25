<script setup lang="ts">
import ControlBar from '@/components/molecules/ControlBar.vue'
import RulesCard from '@/components/molecules/RulesCard.vue'
import type { GameStatus } from '@/composables/useClockGame'

defineProps<{
  status: GameStatus
  progress: number
  sizes: readonly number[]
}>()

const emit = defineEmits<{
  newPuzzle: []
  undo: []
  reset: []
  hint: []
}>()

const size = defineModel<number>('size', { required: true })
</script>

<template>
  <aside class="game-panel">
    <p v-if="status === 'ready'" class="game-panel__prompt">Choose a starting number</p>
    <ControlBar
      v-model:size="size"
      :sizes="sizes"
      :can-undo="progress > 0"
      :can-reset="progress > 0"
      :can-hint="status === 'ready' || status === 'playing'"
      @new-puzzle="emit('newPuzzle')"
      @undo="emit('undo')"
      @reset="emit('reset')"
      @hint="emit('hint')"
    />
    <RulesCard />
  </aside>
</template>

<style scoped>
.game-panel {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.game-panel__prompt {
  margin: 0;
  font-family: var(--font-display);
  font-size: 1.25rem;
  letter-spacing: 0.03em;
  text-align: center;
}
</style>
