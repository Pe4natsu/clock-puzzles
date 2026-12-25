<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

import DailyPage from '@/components/pages/DailyPage.vue'
import DevFinalePanel, { type DevFinaleConfig } from '@/dev/DevFinalePanel.vue'
import { FINALE_DEFAULTS } from '@/utils/finale'
import { DAILY_SIZES, dailyPuzzle } from '@/utils/modes'
import { saveDaily } from '@/utils/progress'
import { findSolution } from '@/utils/puzzle'
import { loadJson, saveJson } from '@/utils/storage'

/**
 * Dev-only preview (#/dev/daily-complete): four daily puzzles sealed, the fifth one move from done,
 * then that move is played automatically and the finale runs with the panel's settings.
 * Uses a fixed past date so real progress is untouched.
 */
const DATE = '2000-01-01'
const LAST = DAILY_SIZES.length - 1
const STORAGE_KEY = 'dev-finale'
const DEFAULTS: DevFinaleConfig = { ...FINALE_DEFAULTS, moveDelayMs: 1200 }

function loadConfig(): DevFinaleConfig {
  const saved = loadJson(STORAGE_KEY)
  return typeof saved === 'object' && saved !== null ? { ...DEFAULTS, ...saved } : { ...DEFAULTS }
}

const config = ref(loadConfig())
watch(config, (value) => saveJson(STORAGE_KEY, value))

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

function schedule() {
  window.clearTimeout(timer)
  timer = window.setTimeout(playLastMove, config.value.moveDelayMs)
}

function replay() {
  stage()
  run.value++
  schedule()
}

stage()
onMounted(schedule)
onBeforeUnmount(() => window.clearTimeout(timer))
</script>

<template>
  <DailyPage :key="run" :date="DATE" :finale="config" />
  <DevFinalePanel v-model="config" @replay="replay" @reset="config = { ...DEFAULTS }" />
</template>
