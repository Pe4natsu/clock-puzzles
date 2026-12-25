<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'

import { HAND_SCROLLS, HAND_SOLIDS } from '@/utils/handShape'

const props = defineProps<{
  /** Degrees clockwise from 12 o'clock. */
  angle: number
  length: number
  isVisible: boolean
  /** The hand points at an empty setting. */
  isBlocked?: boolean
  /** Silver instead of gold, to tell the counter-clockwise hand apart. */
  isCounterClockwise?: boolean
  /** Angle of the crystal just picked: on each pick the hand swings back to it, then out to `angle`. */
  pivot?: number | null
}>()

const RETURN_MS = 350
const TURN_MS = 600

// Rotation accumulates (never wraps), so crossing 12 o'clock never spins the hand backwards.
const displayAngle = ref(props.angle)
const durationMs = ref(TURN_MS)
let timer: number | undefined

/** Signed turn the short way round. */
function shortest(from: number, to: number) {
  return ((((to - from) % 360) + 540) % 360) - 180
}

/** Signed turn in the hand's own direction: clockwise for gold, counter-clockwise for silver. */
function directed(from: number, to: number) {
  const clockwise = (((to - from) % 360) + 360) % 360
  return props.isCounterClockwise && clockwise > 0 ? clockwise - 360 : clockwise
}

function turnTo(target: number, ms: number, turn: (from: number, to: number) => number) {
  durationMs.value = ms
  displayAngle.value += turn(displayAngle.value, target)
}

watch(
  () => [props.angle, props.pivot, props.isVisible] as const,
  ([next, pivot, isVisible], [, oldPivot, wasVisible]) => {
    window.clearTimeout(timer)
    if (pivot === null || pivot === undefined || pivot === oldPivot) {
      turnTo(next, TURN_MS, shortest)
      return
    }
    // First pick: appear on the crystal instead of sweeping in from 12 o'clock.
    const returnMs = wasVisible || !isVisible ? RETURN_MS : 0
    turnTo(pivot, returnMs, shortest)
    timer = window.setTimeout(() => turnTo(next, TURN_MS, directed), returnMs || 32)
  },
)

onBeforeUnmount(() => window.clearTimeout(timer))

// A dark outline pass under the gold pass keeps edges and cutouts crisp.
const LAYERS = ['outline', 'metal'] as const

const style = computed(() => ({
  transform: `rotate(${displayAngle.value}deg)`,
  transitionDuration: `${durationMs.value}ms, 300ms`,
}))
</script>

<template>
  <g
    class="clock-hand"
    :class="{
      'clock-hand--hidden': !isVisible,
      'clock-hand--blocked': isBlocked,
      'clock-hand--ccw': isCounterClockwise,
    }"
    :style="style"
    aria-hidden="true"
  >
    <g :transform="`scale(${length / 100})`">
      <g v-for="layer in LAYERS" :key="layer" :class="`clock-hand__${layer}`">
        <path
          v-for="(d, i) in HAND_SOLIDS"
          :key="`s${i}`"
          class="clock-hand__solid"
          :d="d"
          fill-rule="evenodd"
        />
        <path v-for="(d, i) in HAND_SCROLLS" :key="`r${i}`" class="clock-hand__scroll" :d="d" />
        <path
          v-for="(d, i) in HAND_SCROLLS"
          :key="`l${i}`"
          class="clock-hand__scroll"
          :d="d"
          transform="scale(-1 1)"
        />
      </g>
    </g>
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

.clock-hand__solid,
.clock-hand__scroll {
  stroke-linecap: round;
  stroke-linejoin: round;
}

.clock-hand__scroll {
  fill: none;
}

.clock-hand__outline {
  fill: #4a3414;
  stroke: #4a3414;
}

.clock-hand__outline .clock-hand__solid {
  stroke-width: 0.9;
}

.clock-hand__outline .clock-hand__scroll {
  stroke-width: 3;
}

.clock-hand__metal .clock-hand__solid {
  fill: url(#hand-gold);
}

.clock-hand__metal .clock-hand__scroll {
  stroke: #ecd08a;
  stroke-width: 2;
}

.clock-hand--ccw .clock-hand__outline {
  fill: #1c2a4a;
  stroke: #1c2a4a;
}

.clock-hand--ccw .clock-hand__metal .clock-hand__solid {
  fill: url(#hand-silver);
}

.clock-hand--ccw .clock-hand__metal .clock-hand__scroll {
  stroke: #d6e7fb;
}

.clock-hand--blocked {
  opacity: 0.32;
}

.clock-hand--hidden {
  opacity: 0;
}
</style>
