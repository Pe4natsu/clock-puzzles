<script setup lang="ts">
import { computed, ref, watch, watchEffect } from 'vue'
import { useRouter } from 'vue-router'

import GameIcon from '@/components/atoms/GameIcon.vue'
import StableText from '@/components/atoms/StableText.vue'
import CountdownPill from '@/components/molecules/CountdownPill.vue'
import ProgressPips from '@/components/molecules/ProgressPips.vue'
import PromptBanner from '@/components/molecules/PromptBanner.vue'
import GameScreen from '@/components/templates/GameScreen.vue'
import { useClockGame } from '@/composables/useClockGame'
import { useCountdown } from '@/composables/useCountdown'
import { useI18n } from '@/composables/useI18n'
import type { GameAction } from '@/types/game'
import {
  formatClock,
  randomSeed,
  STREAK_SIZES,
  streakPuzzle,
  streakTimeLimitMs,
} from '@/utils/modes'
import {
  loadStreak,
  loadStreakBest,
  saveStreak,
  saveStreakBest,
  type StreakStatus,
} from '@/utils/progress'
import { MIN_SIZE } from '@/utils/puzzle'

const props = defineProps<{ seed: string }>()

const LAST = STREAK_SIZES.length - 1

const router = useRouter()
const { t } = useI18n()

const saved = loadStreak()
const resumed = saved?.seed === props.seed ? saved : null
const level = ref(Math.min(Math.max(resumed?.level ?? 0, 0), LAST))
const reroll = ref(Math.max(resumed?.reroll ?? 0, 0))
const runStatus = ref<StreakStatus>(resumed?.status ?? 'playing')
const elapsedMs = ref(Math.max(resumed?.elapsedMs ?? 0, 0))
const best = ref(loadStreakBest())
const isNewBest = ref(false)

const size = computed(() => STREAK_SIZES[level.value] ?? MIN_SIZE)
const game = useClockGame(computed(() => streakPuzzle(props.seed, level.value, reroll.value)))
const { path, status } = game
if (resumed) game.load(resumed.path)

const limitMs = computed(() => streakTimeLimitMs(size.value))
const countdown = useCountdown(
  Math.min(resumed?.remainingMs ?? limitMs.value, limitMs.value),
  () => runStatus.value === 'playing' && status.value !== 'won',
)
const { remainingMs } = countdown
/** Time spent on the run: the cleared levels plus the current one. */
const runMs = computed(() => elapsedMs.value + limitMs.value - remainingMs.value)
const bestTime = computed(() => (best.value.ms === null ? null : formatClock(best.value.ms)))

const pips = computed(() =>
  STREAK_SIZES.map((crystals, i) => {
    const isDone = i < level.value || (i === level.value && status.value === 'won')
    return { label: t.value.streak.pip(crystals, isDone), isDone }
  }),
)

watch(
  remainingMs,
  (ms) => {
    if (ms === 0 && runStatus.value === 'playing' && status.value !== 'won') {
      runStatus.value = 'over'
    }
  },
  { immediate: true },
)

watch(status, (value) => {
  if (value !== 'won') return
  isNewBest.value = saveStreakBest({ size: size.value, ms: runMs.value })
  best.value = loadStreakBest()
  if (level.value === LAST) runStatus.value = 'complete'
})

watchEffect(() =>
  saveStreak({
    seed: props.seed,
    level: level.value,
    reroll: reroll.value,
    path: path.value,
    remainingMs: remainingMs.value,
    elapsedMs: elapsedMs.value,
    status: runStatus.value,
  }),
)

/** A reset deals a new puzzle of the same size; the clock keeps running. */
function rerollPuzzle() {
  reroll.value++
  game.reset()
}

function nextLevel() {
  elapsedMs.value = runMs.value
  level.value++
  reroll.value = 0
  game.reset()
  countdown.set(limitMs.value)
}

function newRun() {
  void router.push({ name: 'streak', params: { seed: randomSeed() } })
}

const actions = computed<GameAction[]>(() => {
  if (runStatus.value !== 'playing') {
    return [{ key: 'n', icon: 'flame', pick: (m) => m.actions.newRun, run: newRun, isAccent: true }]
  }
  return [
    {
      key: 'r',
      icon: 'reset',
      pick: (m) => m.actions.reset,
      run: rerollPuzzle,
      isDisabled: status.value === 'won',
    },
    {
      key: 'n',
      icon: 'next',
      pick: (m) => m.actions.next,
      run: nextLevel,
      isAccent: true,
      isDisabled: status.value !== 'won',
    },
  ]
})
</script>

<template>
  <GameScreen :game="game" :actions="actions" :is-locked="runStatus === 'over'">
    <template #subtitle><StableText :pick="(m) => m.modes.streak.name" /></template>
    <template #stats>
      <CountdownPill :remaining-ms="remainingMs" />
      <ProgressPips :label="t.streak.levels" :pips="pips" :current="level">
        <GameIcon name="flame" class="streak-page__icon" />
      </ProgressPips>
    </template>
    <template #caption>
      <div class="streak-page__caption">
        <PromptBanner v-if="runStatus === 'over'">
          <StableText is-centered :pick="(m) => m.streak.timeUp(size)" />
        </PromptBanner>
        <PromptBanner v-else-if="runStatus === 'complete'" is-victory>
          <StableText is-centered :pick="(m) => m.streak.complete(formatClock(runMs))" />
        </PromptBanner>
        <PromptBanner v-else-if="status === 'won'" is-victory>
          <StableText is-centered :pick="(m) => m.prompt.won" />
        </PromptBanner>
        <PromptBanner v-else-if="status === 'lost'">
          <StableText is-centered :pick="(m) => m.streak.stuck" />
        </PromptBanner>
        <PromptBanner v-else-if="status === 'ready'">
          <StableText is-centered :pick="(m) => m.prompt.start" />
        </PromptBanner>
        <p v-if="runStatus !== 'playing' && best.size > 0" class="streak-page__best">
          <StableText is-centered :pick="(m) => m.streak.best(best.size, bestTime, isNewBest)" />
        </p>
      </div>
    </template>
  </GameScreen>
</template>

<style scoped>
.streak-page__icon {
  margin-left: 4px;
  color: #ffb36b;
}

.streak-page__caption {
  display: grid;
  justify-items: center;
}

.streak-page__best {
  margin: 6px 0 0;
  font-size: 0.95rem;
  color: var(--text-muted);
  text-align: center;
}
</style>
