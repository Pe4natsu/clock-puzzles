<script setup lang="ts">
import { sparklePath } from '@/utils/shapes'

defineProps<{ title: string; subtitle?: string }>()

const STAR = sparklePath(19)
const STAR_MINOR = sparklePath(11)
</script>

<template>
  <div class="location-title">
    <svg class="location-title__emblem" viewBox="-20 -20 40 40" aria-hidden="true">
      <circle r="14.5" class="location-title__ring" />
      <circle r="11" class="location-title__ring location-title__ring--thin" />
      <path
        :d="STAR_MINOR"
        transform="rotate(45)"
        class="location-title__star location-title__star--minor"
      />
      <path :d="STAR" class="location-title__star" />
      <circle r="3.4" class="location-title__hub" />
    </svg>
    <div>
      <h1 class="location-title__title">{{ title }}</h1>
      <p v-if="subtitle" class="location-title__subtitle">{{ subtitle }}</p>
    </div>
  </div>
</template>

<style scoped>
.location-title {
  display: flex;
  align-items: center;
  gap: 14px;
}

.location-title__emblem {
  flex: none;
  width: 52px;
  height: 52px;
}

.location-title__ring {
  fill: rgba(16, 10, 46, 0.7);
  stroke: var(--gold);
  stroke-width: 1.4;
}

.location-title__ring--thin {
  fill: none;
  stroke-width: 0.6;
}

.location-title__star {
  fill: var(--gold);
  stroke: #5e4318;
  stroke-width: 0.4;
}

.location-title__star--minor {
  fill: var(--gold-light);
  opacity: 0.7;
}

.location-title__hub {
  fill: var(--night-1);
  stroke: var(--gold-light);
  stroke-width: 1;
}

.location-title__title {
  margin: 0;
  font: 700 clamp(1.45rem, 3vw, 2.05rem) / 1.05 var(--font-display);
  color: var(--gold);
  text-shadow: 0 2px 8px rgba(4, 2, 18, 0.8);
}

.location-title__subtitle {
  margin: 3px 0 0;
  font: 600 0.95rem/1.2 var(--font-body);
  color: var(--text-muted);
}
</style>
