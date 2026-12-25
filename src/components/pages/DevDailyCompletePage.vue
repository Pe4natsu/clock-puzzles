<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

import DailyPage from '@/components/pages/DailyPage.vue'
import { DAILY_SIZES, dailyPuzzle } from '@/utils/modes'
import { saveDaily } from '@/utils/progress'
import { findSolution } from '@/utils/puzzle'

/**
 * Dev-only preview (#/dev/daily-complete): four daily puzzles sealed, the fifth one move from done,
 * then that move is played automatically. Uses a fixed past date so real progress is untouched.
 */
const DATE = '2000-01-01'
const LAST = DAILY_SIZES.length - 1
const DELAY_MS = 1200

const run = ref(0)
let timer: number | undefined

function stage() {
  const { values } = dailyPuzzle(DATE, LAST)
  const line =
    findSolution(
      values,
      values.map(() => false),
      null,
    ) ?? []
  saveDaily(DATE, {
    solved: DAILY_SIZES.map((_, i) => i < LAST),
    step: LAST,
    path: line.slice(0, -1),
  })
}

// Clicks the only crystal left, like a player would.
function playLastMove() {
  document
    .querySelector('[role="button"][aria-label^="Position"]')
    ?.dispatchEvent(new MouseEvent('click', { bubbles: true }))
}

function replay() {
  window.clearTimeout(timer)
  stage()
  run.value++
  timer = window.setTimeout(playLastMove, DELAY_MS)
}

stage()
onMounted(() => (timer = window.setTimeout(playLastMove, DELAY_MS)))
onBeforeUnmount(() => window.clearTimeout(timer))
</script>

<template>
  <DailyPage :key="run" :date="DATE" />
  <button type="button" class="dev-replay" @click="replay">Replay last move</button>
</template>

<style scoped>
.dev-replay {
  position: fixed;
  top: 50%;
  left: 12px;
  z-index: 10;
  padding: 8px 14px;
  border: 1px dashed #7ff0a8;
  border-radius: 8px;
  background: rgba(10, 6, 32, 0.85);
  color: #7ff0a8;
  font: 700 0.85rem/1 var(--font-body);
  cursor: pointer;
}
</style>
