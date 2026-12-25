<script setup lang="ts">
import KeyCap from '@/components/atoms/KeyCap.vue'
import StableText from '@/components/atoms/StableText.vue'
import { useI18n } from '@/composables/useI18n'
import type { Messages } from '@/content/locales'

const { t } = useI18n()

const KEYS: [key: string, pick: (m: Messages) => string][] = [
  ['U', (m) => m.actions.undo],
  ['R', (m) => m.actions.reset],
  ['H', (m) => m.actions.hint],
  ['N', (m) => m.actions.newPuzzle],
  ['?', (m) => m.actions.rules],
]
</script>

<template>
  <ul class="key-legend" :aria-label="t.actions.shortcuts">
    <li v-for="[key, pick] in KEYS" :key="key" class="key-legend__item">
      <KeyCap>{{ key }}</KeyCap>
      <StableText :pick="pick" />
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
