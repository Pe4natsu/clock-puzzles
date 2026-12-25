<script setup lang="ts" generic="T extends string | number">
defineProps<{
  id: string
  label: string
  options: readonly { value: T; label: string }[]
}>()

const model = defineModel<T>({ required: true })

</script>

<template>
  <label class="base-select" :for="id">
    <span class="base-select__label">{{ label }}</span>
    <select :id="id" v-model="model" class="base-select__control">
      <option v-for="option in options" :key="String(option.value)" :value="option.value">
        {{ option.label }}
      </option>
    </select>
  </label>
</template>

<style scoped>
.base-select {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font-size: 0.85rem;
  color: var(--color-text-muted);
}

.base-select__label {
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.base-select__control {
  min-height: 2.5rem;
  padding: var(--space-2) var(--space-3);
  border: 1px solid var(--color-line-strong);
  border-radius: var(--radius-sm);
  font: 600 0.9rem var(--font-body);
  color: var(--color-text);
  background: var(--color-surface-strong);
  cursor: pointer;
}

.base-select__control:hover {
  border-color: var(--color-accent);
}

.base-select__control option {
  background: var(--color-bg);
}
</style>
