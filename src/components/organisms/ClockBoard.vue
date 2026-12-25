<script setup lang="ts">
import { computed } from 'vue'

import ClockDefs from '@/components/atoms/ClockDefs.vue'
import ClockHand from '@/components/atoms/ClockHand.vue'
import ClockNode, { type ClockNodeState } from '@/components/atoms/ClockNode.vue'
import CountMarks from '@/components/atoms/CountMarks.vue'
import DialFace from '@/components/atoms/DialFace.vue'
import type { GameStatus } from '@/composables/useClockGame'
import { useI18n } from '@/composables/useI18n'
import { sparklePath } from '@/utils/shapes'

const props = defineProps<{
  values: readonly number[]
  consumed: readonly boolean[]
  current: number | null
  moves: readonly number[]
  handTargets: readonly number[]
  hint: number | null
  status: GameStatus
  /** Settings counted one by one (tutorial), in counting order. */
  marks?: readonly number[]
}>()

const emit = defineEmits<{ select: [slot: number] }>()

const { t } = useI18n()

/** Radius of the ring the crystals sit on (viewBox is -100..100). */
const RING = 64
const HUB_STAR = sparklePath(5)
const WIN_STAR = sparklePath(7.5)

const count = computed(() => props.values.length)
const cleared = computed(() => props.consumed.filter(Boolean).length)
const angleOf = (slot: number) => (slot / count.value) * 360

const nodeRadius = computed(() => Math.min(12.5, ((2 * Math.PI * RING) / count.value) * 0.3))

function stateOf(slot: number): ClockNodeState {
  if (props.consumed[slot]) return slot === props.current ? 'current' : 'consumed'
  return props.moves.includes(slot) ? 'available' : 'blocked'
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
        t.value.board.node(slot + 1, value, t.value.board.states[state]),
        slot === props.hint ? t.value.board.suggested : '',
      ]
        .filter(Boolean)
        .join(', '),
    }
  }),
)

const handLength = computed(() => RING - nodeRadius.value * 1.35 - 2)

/** One hand points clockwise, the other counter-clockwise (they overlap when v = N/2). */
const hands = computed(() => {
  const pivot = props.current === null ? null : angleOf(props.current)
  // Solved: both hands rest at 12 o'clock.
  if (props.status === 'won') {
    return ['cw', 'ccw'].map((key) => ({ key, isVisible: true, angle: 0, isBlocked: false, pivot }))
  }
  const [cw, ccw] = props.handTargets
  const isVisible = cw !== undefined
  return [
    { key: 'cw', slot: cw },
    { key: 'ccw', slot: ccw ?? cw },
  ].map((h) => ({
    key: h.key,
    isVisible,
    angle: h.slot === undefined ? 0 : angleOf(h.slot),
    isBlocked: h.slot !== undefined && props.consumed[h.slot] === true,
    pivot,
  }))
})

const boardLabel = computed(() =>
  t.value.board.face(count.value, cleared.value, t.value.board.statuses[props.status]),
)
</script>

<template>
  <svg
    class="clock-board"
    :class="`clock-board--${status}`"
    viewBox="-100 -100 200 200"
    role="group"
    :aria-label="boardLabel"
  >
    <ClockDefs />
    <DialFace :radius="RING" :ticks="count" />

    <ClockHand
      v-for="hand in hands"
      :key="hand.key"
      :angle="hand.angle"
      :length="handLength"
      :is-visible="hand.isVisible"
      :is-blocked="hand.isBlocked"
      :is-counter-clockwise="hand.key === 'ccw'"
      :pivot="hand.pivot"
    />

    <g class="clock-board__hub" aria-hidden="true">
      <circle r="9" class="clock-board__hub-boss" />
      <circle r="6.4" class="clock-board__hub-well" />
      <path
        v-if="status === 'won'"
        :d="WIN_STAR"
        class="clock-board__hub-star clock-board__hub-star--won"
      />
      <path
        v-else-if="status === 'lost'"
        class="clock-board__hub-cross"
        d="M-3 -3 L3 3 M3 -3 L-3 3"
      />
      <path v-else :d="HUB_STAR" class="clock-board__hub-star" />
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

    <CountMarks
      v-if="marks?.length"
      :key="marks.join('-')"
      :slots="marks"
      :count="count"
      :ring="RING"
      :radius="nodeRadius"
    />
  </svg>
</template>

<style scoped>
.clock-board {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}

.clock-board--won :deep(.dial-face__state) {
  stroke: rgba(126, 234, 255, 0.6);
}

.clock-board--lost :deep(.dial-face__state) {
  stroke: rgba(255, 107, 132, 0.55);
}

.clock-board__hub-boss {
  fill: url(#hub-gold);
  stroke: #5e4318;
  stroke-width: 0.5;
}

.clock-board__hub-well {
  fill: #160d48;
  stroke: rgba(94, 67, 24, 0.7);
  stroke-width: 0.5;
}

.clock-board__hub-star {
  fill: var(--gold-light);
}

.clock-board__hub-star--won {
  fill: var(--crystal);
}

.clock-board__hub-cross {
  stroke: var(--crimson);
  stroke-width: 1.6;
  stroke-linecap: round;
}
</style>
