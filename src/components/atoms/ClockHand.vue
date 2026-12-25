<script setup lang="ts">
import { ref, watch } from 'vue'

const props = defineProps<{
  /** Degrees clockwise from 12 o'clock. */
  angle: number
  length: number
  isVisible: boolean
  /** The hand points at a consumed slot. */
  isBlocked?: boolean
  tone: 'primary' | 'secondary'
}>()

// Accumulate rotation so the hand always turns the short way round
// instead of spinning backwards when crossing 12 o'clock.
const displayAngle = ref(props.angle)
watch(
  () => props.angle,
  (next) => {
    const delta = ((((next - displayAngle.value) % 360) + 540) % 360) - 180
    displayAngle.value += delta
  },
)
</script>

<template>
  <g
    class="clock-hand"
    :class="[
      `clock-hand--${tone}`,
      { 'clock-hand--hidden': !isVisible, 'clock-hand--blocked': isBlocked },
    ]"
    :style="{ transform: `rotate(${displayAngle}deg)` }"
    aria-hidden="true"
  >
    <path class="clock-hand__blade" :d="`M -3 7 L 0 ${-length} L 3 7 Z`" />
  </g>
</template>

<style scoped>
.clock-hand {
  transform-box: view-box;
  transform-origin: 0 0;
  transition:
    transform 0.55s var(--ease-out),
    opacity 0.3s var(--ease-out);
  pointer-events: none;
}

.clock-hand__blade {
  stroke-width: 0.8;
  stroke-linejoin: round;
  transition:
    fill 0.3s,
    stroke 0.3s;
}

.clock-hand--primary .clock-hand__blade {
  fill: var(--color-accent);
  stroke: #c9f6ff;
  filter: drop-shadow(0 0 3px rgba(95, 225, 255, 0.7));
}

.clock-hand--secondary .clock-hand__blade {
  fill: var(--color-gold);
  stroke: #fff1c4;
  filter: drop-shadow(0 0 3px rgba(255, 214, 107, 0.7));
}

.clock-hand--blocked {
  opacity: 0.3;
}

.clock-hand--hidden {
  opacity: 0;
}
</style>
