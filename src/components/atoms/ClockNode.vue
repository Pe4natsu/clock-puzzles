<script setup lang="ts">
import { computed } from 'vue'

import ClockGem from '@/components/atoms/ClockGem.vue'
import { diamondPoints } from '@/utils/shapes'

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

const frame = computed(() => diamondPoints(props.radius * 1.05, props.radius * 1.28))
const halo = computed(() => diamondPoints(props.radius * 1.5, props.radius * 1.8))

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
    <circle class="clock-node__glow" :r="radius * 1.9" />
    <polygon v-if="isHinted" class="clock-node__halo" :points="halo" />
    <polygon class="clock-node__frame" :points="frame" />
    <!-- The picked crystal fades away; undo brings it back. -->
    <Transition name="gem">
      <ClockGem
        v-if="state === 'available' || state === 'blocked'"
        class="clock-node__gem"
        :radius="radius"
        :value="value"
        :is-dim="state === 'blocked'"
      />
    </Transition>
  </g>
</template>

<style scoped>
.clock-node {
  outline: none;
}

.clock-node__glow,
.clock-node__gem {
  transform-box: fill-box;
  transform-origin: center;
}

.clock-node__glow {
  fill: url(#glow-cyan);
  opacity: 0;
  transition: opacity 0.3s var(--ease-out);
}

.clock-node__frame {
  fill: url(#gold-frame);
  stroke: #4a3512;
  stroke-width: 0.5;
  stroke-linejoin: round;
}

.clock-node__gem {
  transition: transform 0.22s var(--ease-out);
}

.gem-leave-active {
  transition:
    opacity 0.5s ease-in,
    transform 0.5s ease-out;
}
.gem-leave-to {
  opacity: 0;
  transform: scale(1.6);
}
.gem-enter-active {
  transition:
    opacity 0.25s var(--ease-out),
    transform 0.25s var(--ease-out);
}
.gem-enter-from {
  opacity: 0;
  transform: scale(0.6);
}

/* Legal move: a bright cyan crystal. */
.clock-node--available {
  cursor: pointer;
}
.clock-node--available .clock-node__glow {
  opacity: 1;
}
.clock-node--available:hover .clock-node__gem,
.clock-node--available:focus-visible .clock-node__gem {
  transform: scale(1.14);
}
.clock-node--available:focus-visible .clock-node__frame {
  stroke: var(--gold-light);
  stroke-width: 1.2;
}

/* Used: an empty gold setting. The slot the hands leapt from glows violet. */
.clock-node--consumed .clock-node__frame,
.clock-node--current .clock-node__frame {
  fill: rgba(10, 6, 40, 0.55);
  stroke: rgba(230, 196, 119, 0.55);
  stroke-width: 0.8;
}
.clock-node--current .clock-node__frame {
  stroke: rgba(214, 190, 255, 0.95);
}
.clock-node--current .clock-node__glow {
  fill: url(#glow-violet);
  opacity: 1;
}

/* Hint: a golden light that breathes around the setting; nothing changes size. */
.clock-node--hinted .clock-node__glow {
  fill: url(#glow-gold);
  opacity: 1;
}
/* A blurred copy of the setting behind it: the actual glow. */
.clock-node__halo {
  fill: #ffd98a;
  filter: blur(6px);
  animation: hint-glow 1.8s ease-in-out infinite;
}
.clock-node--hinted .clock-node__frame {
  stroke: var(--gold-light);
  stroke-width: 0.9;
  filter: drop-shadow(0 0 1.5px rgba(255, 236, 180, 0.95))
    drop-shadow(0 0 4px rgba(230, 196, 119, 0.8));
}
.clock-node--hinted .clock-node__gem {
  filter: drop-shadow(0 0 2.5px rgba(255, 230, 160, 0.85));
}

@keyframes hint-glow {
  0%,
  100% {
    opacity: 0.35;
  }
  50% {
    opacity: 0.95;
  }
}
</style>
