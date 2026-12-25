<script setup lang="ts">
import { sparklePath } from '@/utils/shapes'

withDefaults(defineProps<{ size?: number }>(), { size: 14 })

const PATH = sparklePath(12)
</script>

<template>
  <svg class="sparkle-star" :width="size" :height="size" viewBox="-12 -12 24 24" aria-hidden="true">
    <path :d="PATH" />
  </svg>
</template>

<style scoped>
.sparkle-star {
  flex: none;
  fill: currentColor;
}
</style>
