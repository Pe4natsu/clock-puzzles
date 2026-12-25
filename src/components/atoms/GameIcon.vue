<script setup lang="ts">
import { sparklePath } from '@/utils/shapes'

export type GameIconName =
  'undo' | 'reset' | 'hint' | 'hourglass' | 'book' | 'crystal' | 'minus' | 'plus'

defineProps<{ name: GameIconName }>()

const SPARKLE = sparklePath(9.5)
</script>

<template>
  <svg
    class="game-icon"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.9"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <template v-if="name === 'undo'">
      <path d="M9 14 4 9l5-5" />
      <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" />
    </template>
    <template v-else-if="name === 'reset'">
      <path d="M3.5 12a8.5 8.5 0 1 0 2.8-6.3L3.5 8.2" />
      <path d="M3.5 3.5v4.7h4.7" />
    </template>
    <path
      v-else-if="name === 'hint'"
      :d="SPARKLE"
      transform="translate(12 12)"
      fill="currentColor"
      stroke="none"
    />
    <template v-else-if="name === 'hourglass'">
      <path d="M6.5 2.5h11M6.5 21.5h11" />
      <path
        d="M8 2.5v2.8c0 3 4 4.2 4 6.7s-4 3.7-4 6.7v2.8M16 2.5v2.8c0 3-4 4.2-4 6.7s4 3.7 4 6.7v2.8"
      />
    </template>
    <template v-else-if="name === 'book'">
      <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5z" />
      <path d="M8.5 7h7M8.5 11h5" />
    </template>
    <template v-else-if="name === 'crystal'">
      <path d="M12 1.5 19.5 8 12 22.5 4.5 8z" fill="currentColor" stroke="none" />
      <path
        d="M4.5 8h15M9 8l3 14.5L15 8M12 1.5 9 8M12 1.5 15 8"
        stroke="rgba(255,255,255,0.6)"
        stroke-width="0.9"
      />
    </template>
    <path v-else-if="name === 'minus'" d="M6 12h12" />
    <path v-else d="M12 6v12M6 12h12" />
  </svg>
</template>

<style scoped>
.game-icon {
  display: block;
  flex: none;
  width: 1.5em;
  height: 1.5em;
}
</style>
