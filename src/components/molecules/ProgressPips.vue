<script setup lang="ts">
import HudPill from '@/components/atoms/HudPill.vue'

export interface Pip {
  label: string
  isDone: boolean
}

defineProps<{
  label: string
  pips: readonly Pip[]
  current: number
  /** Pips become buttons that jump to their step. */
  isInteractive?: boolean
}>()

const emit = defineEmits<{ select: [index: number] }>()
</script>

<template>
  <HudPill class="progress-pips" role="group" :aria-label="label">
    <slot />
    <ol class="progress-pips__list">
      <li v-for="(pip, index) in pips" :key="index">
        <button
          v-if="isInteractive"
          type="button"
          class="progress-pips__pip"
          :class="{ 'is-done': pip.isDone, 'is-current': index === current }"
          :aria-label="pip.label"
          :aria-current="index === current ? 'step' : undefined"
          @click="emit('select', index)"
        />
        <span
          v-else
          role="img"
          class="progress-pips__pip"
          :class="{ 'is-done': pip.isDone, 'is-current': index === current }"
          :aria-label="pip.label"
          :aria-current="index === current ? 'step' : undefined"
        />
      </li>
    </ol>
  </HudPill>
</template>

<style scoped>
.progress-pips {
  gap: 6px;
}

.progress-pips__list {
  display: flex;
  align-items: center;
  margin: 0;
  padding: 0;
  list-style: none;
}

.progress-pips__pip {
  position: relative;
  display: grid;
  place-items: center;
  width: 26px;
  height: 40px;
  padding: 0;
  border: 0;
  background: none;
}

/* The visible diamond; the box around it keeps a usable touch target. */
.progress-pips__pip::before {
  content: '';
  width: 12px;
  height: 12px;
  transform: rotate(45deg);
  border: 1.5px solid var(--hud-line);
  background: rgba(255, 255, 255, 0.06);
  transition:
    transform 0.25s var(--ease-out),
    background 0.25s;
}

.progress-pips__pip.is-done::before {
  border-color: var(--gold-light);
  background: var(--crystal);
  box-shadow: 0 0 8px var(--crystal);
}

.progress-pips__pip.is-current::before {
  transform: rotate(45deg) scale(1.35);
  border-color: var(--gold);
}

button.progress-pips__pip {
  cursor: pointer;
}

@media (max-width: 480px) {
  .progress-pips {
    padding-right: 10px;
  }

  .progress-pips__pip {
    width: 16px;
  }

  button.progress-pips__pip {
    width: 24px;
  }

  .progress-pips__pip::before {
    width: 10px;
    height: 10px;
  }
}

button.progress-pips__pip:hover::before {
  border-color: var(--gold-light);
}

button.progress-pips__pip:focus-visible {
  outline: 2px solid var(--gold-light);
  outline-offset: -4px;
  border-radius: 6px;
}
</style>
