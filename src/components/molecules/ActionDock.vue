<script setup lang="ts">
import GameIcon from '@/components/atoms/GameIcon.vue'
import IconButton from '@/components/atoms/IconButton.vue'
import StableText from '@/components/atoms/StableText.vue'
import { useI18n } from '@/composables/useI18n'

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

const { t } = useI18n()
</script>

<template>
  <div class="action-dock">
    <IconButton
      :label="t.actions.undo"
      :title="`${t.actions.undo} (U)`"
      :disabled="!canUndo"
      @click="emit('undo')"
    >
      <GameIcon name="undo" />
      <template #ribbon><StableText is-centered :pick="(m) => m.actions.undo" /></template>
    </IconButton>
    <IconButton
      :label="t.actions.reset"
      :title="`${t.actions.reset} (R)`"
      :disabled="!canReset"
      @click="emit('reset')"
    >
      <GameIcon name="reset" />
      <template #ribbon><StableText is-centered :pick="(m) => m.actions.reset" /></template>
    </IconButton>
    <IconButton
      :label="t.actions.hint"
      :title="`${t.actions.hint} (H)`"
      :disabled="!canHint"
      @click="emit('hint')"
    >
      <GameIcon name="hint" />
      <template #ribbon><StableText is-centered :pick="(m) => m.actions.hint" /></template>
    </IconButton>
    <IconButton
      :label="t.actions.newPuzzle"
      :title="`${t.actions.newPuzzle} (N)`"
      variant="accent"
      @click="emit('newPuzzle')"
    >
      <GameIcon name="hourglass" />
      <template #ribbon><StableText is-centered :pick="(m) => m.actions.newPuzzle" /></template>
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
