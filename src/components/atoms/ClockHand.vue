<script setup lang="ts">
import { computed, ref, watch } from 'vue'

import { diamondPoints } from '@/utils/shapes'

const props = defineProps<{
  /** Degrees clockwise from 12 o'clock. */
  angle: number
  length: number
  isVisible: boolean
  /** The hand points at an empty setting. */
  isBlocked?: boolean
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

const TAIL = diamondPoints(2.4, 4.2)

const shaft = computed(
  () => `M-1.3 6 L-0.55 ${-props.length + 7} L0.55 ${-props.length + 7} L1.3 6 Z`,
)
// Barbed arrowhead whose point sits just past the end of the shaft.
const arrow = computed(() => {
  const tip = -props.length - 1.5
  return `M0 ${tip} L4.2 ${tip + 8.5} L0 ${tip + 6.2} L-4.2 ${tip + 8.5} Z`
})
const style = computed(() => ({ transform: `rotate(${displayAngle.value}deg)` }))
</script>

<template>
  <g
    class="clock-hand"
    :class="{ 'clock-hand--hidden': !isVisible, 'clock-hand--blocked': isBlocked }"
    :style="style"
    aria-hidden="true"
  >
    <line class="clock-hand__halo" x1="0" y1="6" x2="0" :y2="-length + 4" />
    <path class="clock-hand__metal" :d="shaft" />
    <polygon class="clock-hand__metal" :points="TAIL" transform="translate(0 10)" />
    <path class="clock-hand__metal clock-hand__tip" :d="arrow" />
  </g>
</template>

<style scoped>
.clock-hand {
  transform-box: view-box;
  transform-origin: 0 0;
  pointer-events: none;
  transition:
    transform 0.6s var(--ease-out),
    opacity 0.3s var(--ease-out);
}

.clock-hand__halo {
  stroke: rgba(255, 241, 201, 0.28);
  stroke-width: 3.4;
  stroke-linecap: round;
}

.clock-hand__metal {
  fill: url(#hand-gold);
  stroke: #5e4318;
  stroke-width: 0.35;
  stroke-linejoin: round;
}

.clock-hand__tip {
  fill: var(--gold-light);
}

.clock-hand--blocked {
  opacity: 0.32;
}

.clock-hand--hidden {
  opacity: 0;
}
</style>
