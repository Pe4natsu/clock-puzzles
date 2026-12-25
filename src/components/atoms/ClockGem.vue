<script setup lang="ts">
import { computed } from 'vue'

import { diamondPoints } from '@/utils/shapes'

const props = defineProps<{
  radius: number
  value: number
  /** Out of reach: a dim dusk crystal instead of a bright cyan one. */
  isDim?: boolean
}>()

const crystal = computed(() => diamondPoints(props.radius * 0.82, props.radius * 1.02))
// Light catching the upper-left face of the crystal.
const facet = computed(() => {
  const w = props.radius * 0.82
  const h = props.radius * 1.02
  return `0,${-h} ${-w},0 ${-w * 0.45},0 0,${-h * 0.45}`
})
</script>

<template>
  <g class="clock-gem" :class="{ 'clock-gem--dim': isDim }">
    <polygon class="clock-gem__crystal" :points="crystal" />
    <polygon class="clock-gem__facet" :points="facet" />
    <text
      class="clock-gem__value"
      text-anchor="middle"
      dominant-baseline="central"
      :y="radius * 0.06"
      :font-size="radius * 1.02"
    >
      {{ value }}
    </text>
  </g>
</template>

<style scoped>
.clock-gem__crystal {
  fill: url(#crystal-cyan);
  stroke: rgba(10, 6, 40, 0.5);
  stroke-width: 0.5;
  stroke-linejoin: round;
}

.clock-gem__facet {
  fill: rgba(255, 255, 255, 0.3);
}

.clock-gem__value {
  fill: #fff;
  stroke: #0d3a78;
  font-family: var(--font-display);
  font-weight: 700;
  font-variant-numeric: lining-nums;
  paint-order: stroke;
  stroke-width: 1.3;
  stroke-linejoin: round;
  pointer-events: none;
  user-select: none;
}

.clock-gem--dim .clock-gem__crystal {
  fill: url(#crystal-dusk);
}

.clock-gem--dim .clock-gem__facet {
  opacity: 0.45;
}

.clock-gem--dim .clock-gem__value {
  fill: #d9d0ff;
  stroke: #120d38;
  opacity: 0.85;
}
</style>
