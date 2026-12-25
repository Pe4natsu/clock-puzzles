<script setup lang="ts">
import { computed } from 'vue'

export type ClockNodeState = 'available' | 'blocked' | 'consumed' | 'current'

const props = defineProps<{
  x: number
  y: number
  radius: number
  value: number
  state: ClockNodeState
  isHinted?: boolean
  label: string
}>()

const emit = defineEmits<{ select: [] }>()

const isInteractive = computed(() => props.state === 'available')

function handleActivate() {
  if (isInteractive.value) emit('select')
}
</script>

<template>
  <g
    class="clock-node"
    :class="[`clock-node--${state}`, { 'clock-node--hinted': isHinted }]"
    :transform="`translate(${x} ${y})`"
    :role="isInteractive ? 'button' : 'img'"
    :tabindex="isInteractive ? 0 : undefined"
    :aria-label="label"
    @click="handleActivate"
    @keydown.enter.prevent="handleActivate"
    @keydown.space.prevent="handleActivate"
  >
    <circle class="clock-node__halo" :r="radius * 1.4" />
    <circle class="clock-node__body" :r="radius" />
    <text
      v-if="state !== 'consumed'"
      class="clock-node__value"
      text-anchor="middle"
      dominant-baseline="central"
      :font-size="radius * 1.15"
    >
      {{ value }}
    </text>
  </g>
</template>

<style scoped>
.clock-node {
  outline: none;
}

.clock-node__halo,
.clock-node__body {
  transform-box: fill-box;
  transform-origin: center;
  transition:
    fill 0.25s var(--ease-out),
    stroke 0.25s var(--ease-out),
    opacity 0.25s var(--ease-out),
    transform 0.25s var(--ease-out);
}

.clock-node__halo {
  fill: var(--color-accent-soft);
  opacity: 0;
}

.clock-node__body {
  fill: #0d1d3d;
  stroke: var(--color-line-strong);
  stroke-width: 1.2;
}

.clock-node__value {
  font-family: var(--font-display);
  font-weight: 700;
  fill: var(--color-text);
  pointer-events: none;
  user-select: none;
  transition: fill 0.25s var(--ease-out);
}

/* Legal move: glowing cyan, clickable. */
.clock-node--available {
  cursor: pointer;
}
.clock-node--available .clock-node__body {
  fill: #11305a;
  stroke: var(--color-accent);
  stroke-width: 1.6;
}
.clock-node--available .clock-node__halo {
  opacity: 0.8;
}
.clock-node--available:hover .clock-node__body,
.clock-node--available:focus-visible .clock-node__body {
  transform: scale(1.12);
  fill: #164274;
}
.clock-node--available:focus-visible .clock-node__halo {
  fill: var(--color-gold-soft);
  opacity: 1;
}

/* Present but not reachable right now. */
.clock-node--blocked .clock-node__value {
  fill: var(--color-text-muted);
}

/* Already used: an empty socket that still occupies its slot. */
.clock-node--consumed .clock-node__body {
  fill: transparent;
  stroke: var(--color-line);
  stroke-dasharray: 2 2.5;
}

/* The slot the hands are jumping from. */
.clock-node--current .clock-node__body {
  fill: #2e2711;
  stroke: var(--color-gold);
  stroke-width: 1.6;
}
.clock-node--current .clock-node__value {
  fill: var(--color-gold);
}

/* Hint: pulsing gold halo. */
.clock-node--hinted .clock-node__halo {
  fill: var(--color-gold-soft);
  opacity: 1;
  animation: hint-pulse 1.1s ease-in-out infinite;
}
.clock-node--hinted .clock-node__body {
  stroke: var(--color-gold);
}

@keyframes hint-pulse {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.3);
  }
}
</style>
