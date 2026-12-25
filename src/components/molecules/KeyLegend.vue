<script setup lang="ts">
import KeyCap from '@/components/atoms/KeyCap.vue'

const KEYS = [
  ['U', 'Undo'],
  ['R', 'Reset'],
  ['H', 'Hint'],
  ['N', 'New puzzle'],
  ['?', 'Rules'],
] as const
</script>

<template>
  <ul class="key-legend" aria-label="Keyboard shortcuts">
    <li v-for="[key, action] in KEYS" :key="key" class="key-legend__item">
      <KeyCap>{{ key }}</KeyCap>
      <span>{{ action }}</span>
    </li>
  </ul>
</template>

<style scoped>
.key-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 22px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.key-legend__item {
  display: flex;
  align-items: center;
  gap: 8px;
  font: 600 1rem/1 var(--font-body);
  color: var(--text);
  text-shadow: 0 1px 3px rgba(4, 2, 18, 0.9);
}
</style>
