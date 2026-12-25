<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  /** Radius of the ring the slots sit on. */
  radius: number
  /** Number of slots, one tick mark each. */
  ticks: number
}>()

const tickMarks = computed(() =>
  Array.from({ length: props.ticks }, (_, i) => {
    const a = (i / props.ticks) * 2 * Math.PI
    const inner = props.radius + 17
    const outer = props.radius + 22
    return {
      x1: inner * Math.sin(a),
      y1: -inner * Math.cos(a),
      x2: outer * Math.sin(a),
      y2: -outer * Math.cos(a),
    }
  }),
)
</script>

<template>
  <g class="dial-face" aria-hidden="true">
    <circle class="dial-face__plate" :r="radius + 26" />
    <circle class="dial-face__rim" :r="radius + 24" />
    <circle class="dial-face__track" :r="radius" />
    <circle class="dial-face__inner" :r="radius * 0.62" />
    <line
      v-for="(t, i) in tickMarks"
      :key="i"
      class="dial-face__tick"
      :x1="t.x1"
      :y1="t.y1"
      :x2="t.x2"
      :y2="t.y2"
    />
  </g>
</template>

<style scoped>
.dial-face__plate {
  fill: url(#dial-gradient);
}

.dial-face__rim {
  fill: none;
  stroke: var(--color-line-strong);
  stroke-width: 1.2;
}

.dial-face__track {
  fill: none;
  stroke: var(--color-line);
  stroke-width: 0.8;
  stroke-dasharray: 1 3;
}

.dial-face__inner {
  fill: none;
  stroke: var(--color-line);
  stroke-width: 0.6;
}

.dial-face__tick {
  stroke: var(--color-line-strong);
  stroke-width: 1.4;
  stroke-linecap: round;
}
</style>
