<script setup lang="ts">
import ControlBar from '@/components/molecules/ControlBar.vue'
import RulesCard from '@/components/molecules/RulesCard.vue'
import StatusPanel from '@/components/molecules/StatusPanel.vue'
import type { GameStatus } from '@/composables/useClockGame'

defineProps<{
  status: GameStatus
  progress: number
  total: number
  hintMessage: string | null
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
    <StatusPanel :status="status" :progress="progress" :total="total" :hint-message="hintMessage" />
    <ControlBar
      v-model:size="size"
      :sizes="sizes"
      :can-undo="progress > 0"
      :can-reset="progress > 0"
      :can-hint="status === 'ready' || status === 'playing' || status === 'lost'"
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
</style>
