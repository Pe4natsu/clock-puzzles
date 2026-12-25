<script setup lang="ts">
import { computed } from 'vue'

import ClockHand from '@/components/atoms/ClockHand.vue'
import ClockNode, { type ClockNodeState } from '@/components/atoms/ClockNode.vue'
import DialFace from '@/components/atoms/DialFace.vue'
import type { GameStatus } from '@/composables/useClockGame'

const props = defineProps<{
  values: readonly number[]
  consumed: readonly boolean[]
  current: number | null
  moves: readonly number[]
  handTargets: readonly number[]
  hint: number | null
  status: GameStatus
}>()

const emit = defineEmits<{ select: [slot: number] }>()

/** Radius of the ring the numbers sit on (viewBox is -100..100). */
const RING = 66

const count = computed(() => props.values.length)
const angleOf = (slot: number) => (slot / count.value) * 360

const nodeRadius = computed(() => Math.min(13, ((2 * Math.PI * RING) / count.value) * 0.36))

function stateOf(slot: number): ClockNodeState {
  if (props.consumed[slot]) return slot === props.current ? 'current' : 'consumed'
  return props.moves.includes(slot) ? 'available' : 'blocked'
}

const STATE_LABELS: Record<ClockNodeState, string> = {
  available: 'available',
  blocked: 'not reachable now',
  consumed: 'used',
  current: 'current position',
}

const nodes = computed(() =>
  props.values.map((value, slot) => {
    const a = (angleOf(slot) * Math.PI) / 180
    const state = stateOf(slot)
    return {
      slot,
      value,
      state,
      x: RING * Math.sin(a),
      y: -RING * Math.cos(a),
      label: [
        `Position ${slot + 1}, number ${value}, ${STATE_LABELS[state]}`,
        slot === props.hint ? 'suggested next move' : '',
      ]
        .filter(Boolean)
        .join(', '),
    }
  }),
)

const handLength = computed(() => RING - nodeRadius.value - 3)

/** Hand 0 points clockwise, hand 1 counter-clockwise (they overlap when v = N/2). */
const hands = computed(() => {
  const [cw, ccw] = props.handTargets
  const isVisible = cw !== undefined
  const second = ccw ?? cw
  return [
    { key: 'cw', tone: 'primary' as const, slot: cw, isVisible },
    { key: 'ccw', tone: 'secondary' as const, slot: second, isVisible },
  ].map((h) => ({
    ...h,
    angle: h.slot === undefined ? 0 : angleOf(h.slot),
    isBlocked: h.slot !== undefined && props.consumed[h.slot] === true,
  }))
})

const STATUS_LABELS: Record<GameStatus, string> = {
  ready: 'choose a starting number',
  playing: 'follow the hands',
  won: 'solved',
  lost: 'dead end, undo or reset',
}

const boardLabel = computed(
  () =>
    `Clock face with ${count.value} numbers, ${props.consumed.filter(Boolean).length} cleared, ${STATUS_LABELS[props.status]}`,
)

const hubText = computed(() => {
  if (props.status === 'won') return '\u2713'
  if (props.status === 'lost') return '\u2715'
  return `${props.consumed.filter(Boolean).length}/${count.value}`
})
</script>

<template>
  <svg
    class="clock-board"
    :class="`clock-board--${status}`"
    viewBox="-100 -100 200 200"
    role="group"
    :aria-label="boardLabel"
  >
    <defs>
      <radialGradient id="dial-gradient" cx="50%" cy="40%" r="60%">
        <stop offset="0%" stop-color="#16305f" />
        <stop offset="70%" stop-color="#0b1838" />
        <stop offset="100%" stop-color="#060d22" />
      </radialGradient>
    </defs>

    <DialFace :radius="RING" :ticks="count" />

    <ClockHand
      v-for="hand in hands"
      :key="hand.key"
      :tone="hand.tone"
      :angle="hand.angle"
      :length="handLength"
      :is-visible="hand.isVisible"
      :is-blocked="hand.isBlocked"
    />

    <g class="clock-board__hub" aria-hidden="true">
      <circle r="14" class="clock-board__hub-plate" />
      <text class="clock-board__hub-text" text-anchor="middle" dominant-baseline="central">
        {{ hubText }}
      </text>
    </g>

    <ClockNode
      v-for="node in nodes"
      :key="`${count}-${node.slot}`"
      :x="node.x"
      :y="node.y"
      :radius="nodeRadius"
      :value="node.value"
      :state="node.state"
      :is-hinted="node.slot === hint"
      :label="node.label"
      @select="emit('select', node.slot)"
    />
  </svg>
</template>

<style scoped>
.clock-board {
  display: block;
  width: 100%;
  height: auto;
  max-width: 560px;
  margin: 0 auto;
  overflow: visible;
  filter: drop-shadow(0 18px 40px rgba(0, 0, 0, 0.55));
}

.clock-board :deep(.dial-face__rim) {
  transition: stroke 0.4s var(--ease-out);
}

.clock-board--won :deep(.dial-face__rim) {
  stroke: var(--color-success);
  stroke-width: 2;
}

.clock-board--lost :deep(.dial-face__rim) {
  stroke: var(--color-danger);
  stroke-width: 2;
}

.clock-board__hub-plate {
  fill: #0d1d3d;
  stroke: var(--color-gold);
  stroke-width: 1.2;
}

.clock-board__hub-text {
  font-family: var(--font-display);
  font-size: 8px;
  font-weight: 700;
  fill: var(--color-gold);
  font-variant-numeric: tabular-nums;
}

.clock-board--won .clock-board__hub-text {
  fill: var(--color-success);
  font-size: 13px;
}

.clock-board--lost .clock-board__hub-text {
  fill: var(--color-danger);
  font-size: 12px;
}
</style>
