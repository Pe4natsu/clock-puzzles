<script setup lang="ts">
import { sparklePath } from '@/utils/shapes'

export type GameIconName =
  | 'undo'
  | 'reset'
  | 'hint'
  | 'hourglass'
  | 'book'
  | 'crystal'
  | 'home'
  | 'next'
  | 'calendar'
  | 'flame'
  | 'infinity'
  | 'check'
  | 'minus'
  | 'plus'

defineProps<{ name: GameIconName }>()

const SPARKLE = sparklePath(8.5)
const SPARKLE_SMALL = sparklePath(3.6)
</script>

<!--
  Flat, solid glyphs in two tones: the main shape in currentColor, secondary parts
  (.game-icon__accent) in --game-icon-accent, a softer tone by default.
-->
<template>
  <svg class="game-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path
      v-if="name === 'undo'"
      d="M9.5 4.5 3 10.5l6.5 6V12H14a3.5 3.5 0 0 1 0 7h-3v3h3a6.5 6.5 0 0 0 0-13H9.5z"
    />
    <template v-else-if="name === 'reset'">
      <path
        d="M17.3 7.7A7.5 7.5 0 1 0 19.5 13"
        fill="none"
        stroke="currentColor"
        stroke-width="3"
        stroke-linecap="round"
      />
      <path class="game-icon__accent" d="M21 3.2v7.6h-7.6z" />
    </template>
    <template v-else-if="name === 'hint'">
      <path :d="SPARKLE" transform="translate(10.5 13.5)" />
      <path class="game-icon__accent" :d="SPARKLE_SMALL" transform="translate(19 5)" />
    </template>
    <template v-else-if="name === 'hourglass'">
      <path
        class="game-icon__accent"
        d="M7 5h10v1.8c0 2.6-2.6 4-4 5.2 1.4 1.2 4 2.6 4 5.2V19H7v-1.8c0-2.6 2.6-4 4-5.2C9.6 10.8 7 9.4 7 6.8z"
      />
      <path
        d="M9.6 7.6h4.8c-.5 1.1-1.5 1.9-2.4 2.6-.9-.7-1.9-1.5-2.4-2.6zM12 14.4c1.4.9 2.9 1.9 3 3.6H9c.1-1.7 1.6-2.7 3-3.6z"
      />
      <rect x="4.5" y="2" width="15" height="3.2" rx="1.6" />
      <rect x="4.5" y="18.8" width="15" height="3.2" rx="1.6" />
    </template>
    <template v-else-if="name === 'book'">
      <path d="M2 5.2c3.2-1.4 6.7-1.2 9.2.8v14.6c-2.6-1.8-6-2-9.2-.8z" />
      <path class="game-icon__accent" d="M22 5.2c-3.2-1.4-6.7-1.2-9.2.8v14.6c2.6-1.8 6-2 9.2-.8z" />
    </template>
    <template v-else-if="name === 'crystal'">
      <path d="M12 1.5 19.5 8 12 22.5 4.5 8z" />
      <path
        d="M4.5 8h15M9 8l3 14.5L15 8M12 1.5 9 8M12 1.5 15 8"
        fill="none"
        stroke="rgba(255,255,255,0.6)"
        stroke-width="0.9"
      />
    </template>
    <template v-else-if="name === 'home'">
      <path class="game-icon__accent" d="M12 2.2 1.5 11.3l1.9 2.2L12 6.1l8.6 7.4 1.9-2.2z" />
      <path d="M12 8.2 5 14.2v6.3c0 .8.7 1.5 1.5 1.5H10v-5.5h4V22h3.5c.8 0 1.5-.7 1.5-1.5v-6.3z" />
    </template>
    <path v-else-if="name === 'next'" d="M3.5 9.5H13V4.8l8 7.2-8 7.2v-4.7H3.5z" />
    <template v-else-if="name === 'calendar'">
      <path
        class="game-icon__accent"
        d="M3.5 7A2.5 2.5 0 0 1 6 4.5h12A2.5 2.5 0 0 1 20.5 7v2.2h-17z"
      />
      <path
        fill-rule="evenodd"
        d="M3.5 10.4h17v8.1a2.5 2.5 0 0 1-2.5 2.5H6a2.5 2.5 0 0 1-2.5-2.5zM12 12.4l1.1 2.3 2.3 1.1-2.3 1.1-1.1 2.3-1.1-2.3-2.3-1.1 2.3-1.1z"
      />
      <rect x="7" y="2.2" width="2.4" height="4.6" rx="1.2" />
      <rect x="14.6" y="2.2" width="2.4" height="4.6" rx="1.2" />
    </template>
    <template v-else-if="name === 'flame'">
      <path
        d="M12 1.8c.9 3.9 6.8 6 6.8 12.3a6.8 6.8 0 0 1-13.6 0c0-3.1 1.6-5.2 3.2-6.4.2 2.2 1.1 3.5 2.4 4.1C10.1 8.5 10.7 5.1 12 1.8z"
      />
      <path
        class="game-icon__accent"
        d="M12 22.2a3.2 3.2 0 0 1-3.2-3.2c0-2.1 3.2-4.4 3.2-4.4s3.2 2.3 3.2 4.4a3.2 3.2 0 0 1-3.2 3.2z"
      />
    </template>
    <template v-else-if="name === 'infinity'">
      <path
        class="game-icon__line"
        d="M12 12C10 9.4 8.4 8 6.5 8a4 4 0 0 0 0 8c1.9 0 3.5-1.4 5.5-4"
      />
      <path
        class="game-icon__line game-icon__line--accent"
        d="M12 12c2 2.6 3.6 4 5.5 4a4 4 0 0 0 0-8c-1.9 0-3.5 1.4-5.5 4"
      />
    </template>
    <path
      v-else-if="name === 'check'"
      d="M5 12.5l4.5 4.5L19 7.5"
      fill="none"
      stroke="currentColor"
      stroke-width="3"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      v-else
      :d="name === 'minus' ? 'M6 12h12' : 'M12 6v12M6 12h12'"
      fill="none"
      stroke="currentColor"
      stroke-width="1.9"
      stroke-linecap="round"
    />
  </svg>
</template>

<style scoped>
.game-icon {
  display: block;
  flex: none;
  width: 1.5em;
  height: 1.5em;
}

.game-icon__accent {
  fill: var(--game-icon-accent, currentColor);
  opacity: var(--game-icon-accent-opacity, 0.5);
}

.game-icon__line {
  fill: none;
  stroke: currentColor;
  stroke-width: 3;
  stroke-linecap: round;
}

.game-icon__line--accent {
  stroke: var(--game-icon-accent, currentColor);
  opacity: var(--game-icon-accent-opacity, 0.5);
}
</style>
