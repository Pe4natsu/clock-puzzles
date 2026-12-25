<script setup lang="ts">
import { computed } from 'vue'

import BaseButton from '@/components/atoms/BaseButton.vue'
import BaseSelect from '@/components/atoms/BaseSelect.vue'

const props = defineProps<{
  sizes: readonly number[]
  canUndo: boolean
  canReset: boolean
  canHint: boolean
}>()

const emit = defineEmits<{
  newPuzzle: []
  undo: []
  reset: []
  hint: []
}>()

const size = defineModel<number>('size', { required: true })

const sizeOptions = computed(() => props.sizes.map((n) => ({ value: n, label: `${n} numbers` })))
</script>

<template>
  <div class="control-bar">
    <div class="control-bar__row">
      <BaseSelect id="puzzle-size" v-model="size" label="Size" :options="sizeOptions" />
      <BaseButton variant="primary" @click="emit('newPuzzle')">New puzzle</BaseButton>
    </div>
    <div class="control-bar__row">
      <BaseButton :disabled="!canUndo" title="Undo (U)" @click="emit('undo')">Undo</BaseButton>
      <BaseButton :disabled="!canReset" title="Reset (R)" @click="emit('reset')">Reset</BaseButton>
      <BaseButton variant="ghost" :disabled="!canHint" title="Hint (H)" @click="emit('hint')"
        >Hint</BaseButton
      >
    </div>
  </div>
</template>

<style scoped>
.control-bar {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.control-bar__row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  align-items: center;
}

.control-bar__row > :deep(.base-button) {
  flex: 1 1 auto;
}
</style>
