<script setup lang="ts">
import { computed } from 'vue'

import { diamondPoints, sparklePath } from '@/utils/shapes'

const props = defineProps<{
  /** Radius of the ring the slots sit on. */
  radius: number
  /** Number of slots, one gold stud each. */
  ticks: number
}>()

const STUD_RING = 85.6
const MAJOR_SPIKE = diamondPoints(4.2, 7.5)
const MINOR_SPIKE = diamondPoints(2.6, 4.6)

const slotAngles = computed(() =>
  Array.from({ length: props.ticks }, (_, i) => (i / props.ticks) * 360),
)
const midAngles = computed(() => slotAngles.value.map((a) => a + 180 / props.ticks))
const sigil = computed(() => sparklePath(props.radius * 0.52))
const sigilMinor = computed(() => sparklePath(props.radius * 0.34))
</script>

<template>
  <g class="dial-face" aria-hidden="true">
    <circle class="dial-face__aura" r="100" />
    <polygon
      v-for="a in [0, 90, 180, 270]"
      :key="`M${a}`"
      class="dial-face__spike"
      :points="MAJOR_SPIKE"
      :transform="`rotate(${a}) translate(0 -91.5)`"
    />
    <polygon
      v-for="a in [45, 135, 225, 315]"
      :key="`m${a}`"
      class="dial-face__spike"
      :points="MINOR_SPIKE"
      :transform="`rotate(${a}) translate(0 -89.5)`"
    />
    <circle class="dial-face__face" r="83" />
    <circle class="dial-face__state" :r="STUD_RING" />
    <circle class="dial-face__ring" r="88" />
    <circle class="dial-face__ring dial-face__ring--thin" r="83.4" />
    <rect
      v-for="a in slotAngles"
      :key="`s${a}`"
      class="dial-face__stud"
      x="-1.3"
      y="-1.3"
      width="2.6"
      height="2.6"
      :transform="`rotate(${a}) translate(0 ${-STUD_RING}) rotate(45)`"
    />
    <circle
      v-for="a in midAngles"
      :key="`d${a}`"
      class="dial-face__dot"
      r="0.6"
      :transform="`rotate(${a}) translate(0 ${-STUD_RING})`"
    />
    <circle class="dial-face__track" :r="radius" />
    <circle class="dial-face__inner" :r="radius * 0.62" />
    <circle class="dial-face__inner dial-face__inner--faint" :r="radius * 0.56" />
    <path class="dial-face__sigil" :d="sigil" />
    <path class="dial-face__sigil dial-face__sigil--minor" :d="sigilMinor" transform="rotate(45)" />
  </g>
</template>

<style scoped>
.dial-face__aura {
  fill: url(#rift-aura);
}

.dial-face__spike {
  fill: url(#gold-frame);
  stroke: #4a3512;
  stroke-width: 0.4;
}

.dial-face__face {
  fill: url(#rift-face);
}

.dial-face__state {
  fill: none;
  stroke: transparent;
  stroke-width: 7;
  transition: stroke 0.5s var(--ease-out);
}

.dial-face__ring {
  fill: none;
  stroke: url(#gold-frame);
  stroke-width: 2;
}

.dial-face__ring--thin {
  stroke-width: 0.8;
}

.dial-face__stud,
.dial-face__dot {
  fill: var(--gold-light);
}

.dial-face__track {
  fill: none;
  stroke: rgba(255, 241, 201, 0.28);
  stroke-width: 0.5;
  stroke-dasharray: 0.8 2.4;
}

.dial-face__inner {
  fill: none;
  stroke: rgba(255, 241, 201, 0.35);
  stroke-width: 0.5;
}

.dial-face__inner--faint {
  opacity: 0.45;
}

.dial-face__sigil {
  fill: rgba(255, 241, 201, 0.05);
  stroke: rgba(255, 241, 201, 0.3);
  stroke-width: 0.5;
}

.dial-face__sigil--minor {
  opacity: 0.6;
}
</style>
