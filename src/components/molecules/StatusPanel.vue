<script setup lang="ts">
import { computed } from 'vue'

import type { GameStatus } from '@/composables/useClockGame'

const props = defineProps<{
  status: GameStatus
  progress: number
  total: number
  hintMessage?: string | null
}>()

const STATUS_COPY: Record<GameStatus, { title: string; detail: string }> = {
  ready: {
    title: 'Choose a starting number',
    detail: 'Any number will do. It disappears and the hands point to your next options.',
  },
  playing: {
    title: 'Follow the hands',
    detail: 'Pick one of the glowing numbers the hands point at.',
  },
  won: {
    title: 'Clock solved!',
    detail: 'Every number has been cleared. Try a bigger clock?',
  },
  lost: {
    title: 'Dead end',
    detail: 'Both hands point at empty slots. Undo or reset to try another route.',
  },
}

const message = computed(() => STATUS_COPY[props.status])
const percent = computed(() =>
  props.total === 0 ? 0 : Math.round((props.progress / props.total) * 100),
)
</script>

<template>
  <section class="status-panel" :class="`status-panel--${status}`" role="status" aria-live="polite">
    <h2 class="status-panel__title">{{ message.title }}</h2>
    <p class="status-panel__detail">{{ hintMessage ?? message.detail }}</p>
    <div
      class="status-panel__meter"
      role="progressbar"
      :aria-valuenow="progress"
      aria-valuemin="0"
      :aria-valuemax="total"
      :aria-label="`${progress} of ${total} numbers cleared`"
    >
      <div class="status-panel__fill" :style="{ width: `${percent}%` }" />
    </div>
    <p class="status-panel__count">{{ progress }} / {{ total }} cleared</p>
  </section>
</template>

<style scoped>
.status-panel {
  padding: var(--space-4);
  border: 1px solid var(--color-line);
  border-left: 3px solid var(--color-accent);
  border-radius: var(--radius-md);
  background: var(--color-surface);
}

.status-panel--won {
  border-left-color: var(--color-success);
}

.status-panel--lost {
  border-left-color: var(--color-danger);
}

.status-panel__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: 1.25rem;
  letter-spacing: 0.03em;
}

.status-panel--won .status-panel__title {
  color: var(--color-success);
}

.status-panel--lost .status-panel__title {
  color: var(--color-danger);
}

.status-panel__detail {
  margin: var(--space-1) 0 var(--space-3);
  min-height: 3em;
  color: var(--color-text-muted);
  font-size: 0.92rem;
}

.status-panel__meter {
  height: 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  overflow: hidden;
}

.status-panel__fill {
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--color-accent), var(--color-gold));
  transition: width 0.4s var(--ease-out);
}

.status-panel--won .status-panel__fill {
  background: var(--color-success);
}

.status-panel__count {
  margin: var(--space-2) 0 0;
  font-size: 0.8rem;
  color: var(--color-text-muted);
  text-align: right;
  font-variant-numeric: tabular-nums;
}
</style>
