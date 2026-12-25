<script setup lang="ts">
import { computed } from 'vue'

/** Settings counted one by one: a ring around each and its number badge, toward the hub. */
const props = defineProps<{
  /** Slots in counting order. */
  slots: readonly number[]
  /** Slots on the clock, ring radius and crystal radius, as on the board. */
  count: number
  ring: number
  radius: number
}>()

/** Seconds between two counted settings. */
const STEP_S = 0.45

const spots = computed(() =>
  props.slots.map((slot) => {
    const a = (slot / props.count) * 2 * Math.PI
    const inner = props.ring - props.radius * 1.55 - 8
    return {
      x: props.ring * Math.sin(a),
      y: -props.ring * Math.cos(a),
      bx: inner * Math.sin(a),
      by: -inner * Math.cos(a),
    }
  }),
)
</script>

<template>
  <g class="count-marks" aria-hidden="true">
    <g
      v-for="(spot, i) in spots"
      :key="i"
      class="count-marks__mark"
      :style="{ animationDelay: `${0.2 + i * STEP_S}s` }"
    >
      <circle :cx="spot.x" :cy="spot.y" :r="radius * 1.55" class="count-marks__ring" />
      <circle :cx="spot.bx" :cy="spot.by" r="5.4" class="count-marks__badge" />
      <text :x="spot.bx" :y="spot.by" class="count-marks__number">{{ i + 1 }}</text>
    </g>
  </g>
</template>

<style scoped>
.count-marks {
  pointer-events: none;
}

/* Backwards fill: hidden until its turn, and still visible if animations are turned off. */
.count-marks__mark {
  animation: count-in 0.35s var(--ease-out) backwards;
}

.count-marks__ring {
  fill: none;
  stroke: var(--gold-light);
  stroke-width: 1.4;
  stroke-dasharray: 3 2;
  filter: drop-shadow(0 0 2px rgba(230, 196, 119, 0.9));
}

.count-marks__badge {
  fill: var(--gold);
  stroke: #fff4d1;
  stroke-width: 0.8;
}

.count-marks__number {
  font: 800 6.4px var(--font-body);
  fill: #21155e;
  text-anchor: middle;
  dominant-baseline: central;
}

@keyframes count-in {
  from {
    opacity: 0;
  }
}
</style>
