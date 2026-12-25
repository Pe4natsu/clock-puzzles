<script setup lang="ts">
import OrbitCanvas from '@/components/atoms/OrbitCanvas.vue'
import { CLOUD_BANKS, STARS, TWINKLES } from '@/utils/backdrop'

defineProps<{ orbit: number }>()
</script>

<template>
  <div class="rift-backdrop" aria-hidden="true">
    <svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="cloud-back" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#5b40c4" />
          <stop offset="1" stop-color="#22145e" />
        </linearGradient>
        <linearGradient id="cloud-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#a18af5" />
          <stop offset="0.55" stop-color="#5d42c6" />
          <stop offset="1" stop-color="#2a1872" />
        </linearGradient>
        <radialGradient id="orb-glow">
          <stop offset="0" stop-color="#ffffff" />
          <stop offset="0.16" stop-color="#fff1c9" />
          <stop offset="0.4" stop-color="#e6c477" stop-opacity="0.35" />
          <stop offset="1" stop-color="#e6c477" stop-opacity="0" />
        </radialGradient>
      </defs>
      <circle
        v-for="(s, i) in STARS"
        :key="`s${i}`"
        class="rift-backdrop__star"
        :cx="s.x"
        :cy="s.y"
        :r="s.r"
        :opacity="s.o"
      />
      <g v-for="(bank, b) in CLOUD_BANKS" :key="`b${b}`">
        <circle
          v-for="([cx, cy, r], i) in bank.back"
          :key="`k${i}`"
          class="rift-backdrop__cloud"
          :cx="cx"
          :cy="cy"
          :r="r"
        />
        <circle
          v-for="([cx, cy, r], i) in bank.front"
          :key="`f${i}`"
          class="rift-backdrop__cloud rift-backdrop__cloud--front"
          :cx="cx"
          :cy="cy"
          :r="r"
        />
        <path v-for="(d, i) in bank.rims" :key="`r${i}`" class="rift-backdrop__rim" :d="d" />
        <path v-for="(d, i) in bank.curls" :key="`p${i}`" class="rift-backdrop__curl" :d="d" />
      </g>
      <circle
        v-for="(t, i) in TWINKLES"
        :key="`t${i}`"
        class="rift-backdrop__twinkle"
        :cx="t.x"
        :cy="t.y"
        :r="t.r"
        :style="{ animationDelay: t.delay }"
      />
    </svg>
    <OrbitCanvas :orbit="orbit" />
  </div>
</template>

<style scoped>
.rift-backdrop {
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background:
    radial-gradient(ellipse 42% 46% at 50% 50%, rgba(241, 185, 234, 0.2), transparent 70%),
    radial-gradient(ellipse 60% 60% at 50% 48%, rgba(123, 85, 232, 0.45), transparent 72%),
    radial-gradient(ellipse at 50% 50%, var(--night-2) 0%, var(--night-1) 50%, var(--night-0) 100%);
}

.rift-backdrop svg {
  width: 100%;
  height: 100%;
}

.rift-backdrop__star {
  fill: #f2ecff;
}

.rift-backdrop__cloud {
  fill: url(#cloud-back);
  stroke: rgba(199, 179, 255, 0.35);
  stroke-width: 0.3;
}

.rift-backdrop__cloud--front {
  fill: url(#cloud-front);
  stroke: rgba(230, 220, 255, 0.6);
}

.rift-backdrop__rim {
  fill: none;
  stroke: rgba(255, 255, 255, 0.32);
  stroke-width: 0.7;
  stroke-linecap: round;
}

.rift-backdrop__curl {
  fill: none;
  stroke: rgba(240, 232, 255, 0.7);
  stroke-width: 0.7;
  stroke-linecap: round;
}

.rift-backdrop__twinkle {
  fill: url(#orb-glow);
  transform-box: fill-box;
  transform-origin: center;
  animation: twinkle 4.2s ease-in-out infinite;
}

@keyframes twinkle {
  0%,
  100% {
    opacity: 0.15;
    scale: 0.6;
  }
  50% {
    opacity: 1;
    scale: 1;
  }
}
</style>
