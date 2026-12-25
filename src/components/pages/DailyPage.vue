<script setup lang="ts">
import { computed, ref, watch, watchEffect } from 'vue'
import { useRouter } from 'vue-router'

import GameIcon from '@/components/atoms/GameIcon.vue'
import StableText from '@/components/atoms/StableText.vue'
import ProgressPips from '@/components/molecules/ProgressPips.vue'
import PromptBanner from '@/components/molecules/PromptBanner.vue'
import RiftFinale from '@/components/organisms/RiftFinale.vue'
import GameScreen from '@/components/templates/GameScreen.vue'
import { useClockGame } from '@/composables/useClockGame'
import { useI18n } from '@/composables/useI18n'
import type { GameAction } from '@/types/game'
import { FINALE_DEFAULTS, type FinaleConfig } from '@/utils/finale'
import { DAILY_SIZES, dailyPuzzle, formatDay } from '@/utils/modes'
import { loadDaily, saveDaily } from '@/utils/progress'
import { findSolution } from '@/utils/puzzle'

const props = withDefaults(defineProps<{ date: string; finale?: FinaleConfig }>(), {
  finale: () => FINALE_DEFAULTS,
})

const COUNT = DAILY_SIZES.length

const { t } = useI18n()

const saved = loadDaily(props.date)
const solved = ref(DAILY_SIZES.map((_, i) => saved?.solved[i] === true))
const step = ref(saved && saved.step >= 0 && saved.step < COUNT ? saved.step : 0)

const puzzle = computed(() => dailyPuzzle(props.date, step.value))
const game = useClockGame(puzzle)
const { path, status } = game
if (saved) game.load(saved.path)

const isComplete = computed(() => solved.value.every(Boolean))
const pips = computed(() =>
  DAILY_SIZES.map((size, i) => ({
    label: t.value.daily.pip(i + 1, size, solved.value[i] === true),
    isDone: solved.value[i] === true,
  })),
)

const router = useRouter()
/** True while the ending plays, right after the last unsolved puzzle is sealed. */
const isFinale = ref(false)

watch(status, (value) => {
  if (value !== 'won' || isComplete.value) return
  solved.value[step.value] = true
  isFinale.value = isComplete.value
})

function handleFinaleEnd() {
  if (props.finale.isReturningHome) void router.push({ name: 'home', state: { fromFinale: true } })
  else isFinale.value = false
}

watchEffect(() =>
  saveDaily(props.date, { solved: solved.value, step: step.value, path: path.value }),
)

function goTo(index: number) {
  if (index === step.value) return
  step.value = index
  if (!solved.value[index]) return game.reset()
  // A sealed puzzle reopens solved; Reset still replays it.
  const { values } = puzzle.value
  game.load(
    findSolution(
      values,
      values.map(() => false),
      null,
    ) ?? [],
  )
}

/** Moves to the next unsolved puzzle, wrapping around. */
function goToNext() {
  const order = DAILY_SIZES.map((_, i) => (step.value + 1 + i) % COUNT)
  const target = order.find((i) => !solved.value[i])
  if (target !== undefined) goTo(target)
}

const actions = computed<GameAction[]>(() => [
  {
    key: 'r',
    icon: 'reset',
    pick: (m) => m.actions.reset,
    run: game.reset,
    isDisabled: path.value.length === 0 || isFinale.value,
  },
  {
    key: 'n',
    icon: 'next',
    pick: (m) => m.actions.next,
    run: goToNext,
    isAccent: true,
    isDisabled: status.value !== 'won' || isComplete.value,
  },
])
</script>

<template>
  <GameScreen :game="game" :actions="actions">
    <template #subtitle>
      <StableText :pick="(m) => `${m.modes.daily.name} - ${formatDay(date, m.language.code)}`" />
    </template>
    <template #stats>
      <ProgressPips
        :label="t.daily.progress"
        :pips="pips"
        :current="step"
        is-interactive
        @select="goTo"
      >
        <GameIcon name="calendar" class="daily-page__icon" />
      </ProgressPips>
    </template>
    <template #caption>
      <PromptBanner v-if="status === 'ready'">
        <StableText is-centered :pick="(m) => m.prompt.start" />
      </PromptBanner>
      <PromptBanner v-else-if="status === 'won'" is-victory>
        <StableText is-centered :pick="(m) => m.prompt.won" />
      </PromptBanner>
      <PromptBanner v-else-if="status === 'lost'">
        <StableText is-centered :pick="(m) => m.daily.stuck" />
      </PromptBanner>
    </template>
    <template #overlay>
      <RiftFinale v-if="isFinale" :config="finale" @end="handleFinaleEnd" />
    </template>
  </GameScreen>
</template>

<style scoped>
.daily-page__icon {
  margin-left: 4px;
  color: var(--gold);
}
</style>
