<script setup lang="ts">
import ActionDock from '@/components/molecules/ActionDock.vue'
import KeyLegend from '@/components/molecules/KeyLegend.vue'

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
  <div class="hud-bottom-bar">
    <div class="hud-bottom-bar__info">
      <KeyLegend class="hud-bottom-bar__keys" />
      <p class="hud-bottom-bar__credit">
        Fan-made remake of the Hands of Time puzzle from Final Fantasy XIII-2. Not affiliated with
        Square Enix.
      </p>
    </div>
    <ActionDock
      :can-undo="canUndo"
      :can-reset="canReset"
      :can-hint="canHint"
      @undo="emit('undo')"
      @reset="emit('reset')"
      @hint="emit('hint')"
      @new-puzzle="emit('newPuzzle')"
    />
  </div>
</template>

<style scoped>
.hud-bottom-bar {
  display: flex;
  flex-wrap: wrap-reverse;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px 32px;
}

.hud-bottom-bar__info {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.hud-bottom-bar__credit {
  margin: 0;
  max-width: 46ch;
  font-size: 0.8rem;
  color: var(--text-muted);
}

@media (max-width: 760px), (hover: none) {
  .hud-bottom-bar {
    justify-content: center;
  }

  .hud-bottom-bar__info {
    align-items: center;
    text-align: center;
  }

  .hud-bottom-bar__keys {
    display: none;
  }
}
</style>
