<script setup lang="ts">
import { computed } from 'vue'

import KeyCap from '@/components/atoms/KeyCap.vue'
import StableText from '@/components/atoms/StableText.vue'
import { useI18n } from '@/composables/useI18n'
import type { Messages } from '@/content/locales'
import type { GameAction } from '@/types/game'

const props = defineProps<{ actions: readonly GameAction[] }>()

const { t } = useI18n()

const keys = computed<[key: string, pick: (m: Messages) => string][]>(() => [
  ...props.actions.map((a): [string, (m: Messages) => string] => [a.key.toUpperCase(), a.pick]),
  ['?', (m) => m.actions.rules],
])
</script>

<template>
  <ul class="key-legend" :aria-label="t.actions.shortcuts">
    <li v-for="[key, pick] in keys" :key="key" class="key-legend__item">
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
