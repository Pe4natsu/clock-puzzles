<script setup lang="ts">
import GameIcon from '@/components/atoms/GameIcon.vue'
import IconButton from '@/components/atoms/IconButton.vue'

defineProps<{
  canUndo: boolean
  canReset: boolean
  canHint: boolean
}>()

const emit = defineEmits<{
  undo: []
  reset: []
  hint: []
  newPuzzle: []
}>()
</script>

<template>
  <div class="action-dock">
    <IconButton label="Undo" title="Undo (U)" :disabled="!canUndo" @click="emit('undo')">
      <GameIcon name="undo" />
    </IconButton>
    <IconButton label="Reset" title="Reset (R)" :disabled="!canReset" @click="emit('reset')">
      <GameIcon name="reset" />
    </IconButton>
    <IconButton label="Hint" title="Hint (H)" :disabled="!canHint" @click="emit('hint')">
      <GameIcon name="hint" />
    </IconButton>
    <IconButton
      label="New puzzle"
      title="New puzzle (N)"
      variant="accent"
      @click="emit('newPuzzle')"
    >
      <GameIcon name="hourglass" />
    </IconButton>
  </div>
</template>

<style scoped>
.action-dock {
  display: flex;
  align-items: flex-end;
  gap: clamp(10px, 2.4vw, 22px);
}
</style>
