<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'

import GameIcon from '@/components/atoms/GameIcon.vue'
import StableText from '@/components/atoms/StableText.vue'
import ProgressPips from '@/components/molecules/ProgressPips.vue'
import PromptBanner from '@/components/molecules/PromptBanner.vue'
import GameScreen from '@/components/templates/GameScreen.vue'
import { type ClockGame, useClockGame } from '@/composables/useClockGame'
import { useI18n } from '@/composables/useI18n'
import type { Messages } from '@/content/locales'
import type { GameAction } from '@/types/game'
import { TUTORIAL_PUZZLE, TUTORIAL_STEPS, type TutorialStep } from '@/utils/tutorial'

const LAST = TUTORIAL_STEPS.length - 1

const router = useRouter()
const { t } = useI18n()

const game = useClockGame(TUTORIAL_PUZZLE)
const { path, status, current, values } = game

const stepIndex = ref(0)
const step = computed<TutorialStep>(() => TUTORIAL_STEPS[stepIndex.value] ?? TUTORIAL_STEPS[LAST]!)
const isExplaining = computed(() => step.value.kind === 'explain' && status.value !== 'won')

/** Only the guided crystal (or any legal one in free steps); none while explaining. */
const moves = computed(() => {
  const s = step.value
  if (s.kind === 'explain') return []
  return s.guide === null ? game.moves.value : game.moves.value.filter((slot) => slot === s.guide)
})
const guide = computed(() => (step.value.kind === 'pick' ? step.value.guide : null))
const marks = computed(() => (step.value.kind === 'explain' ? step.value.marks : []))

function handleSelect(slot: number) {
  if (!moves.value.includes(slot) || !game.select(slot)) return false
  if (stepIndex.value < LAST) stepIndex.value++
  return true
}

// The real game, except for which crystals are offered and highlighted.
const board: ClockGame = { ...game, moves, hint: guide, select: handleSelect }

function handleContinue() {
  if (isExplaining.value) stepIndex.value++
}

function handleRestart() {
  game.reset()
  stepIndex.value = 0
}

/** Number on the crystal just picked, used by the explanations. */
const pickedValue = computed(() =>
  current.value === null ? 0 : (values.value[current.value] ?? 0),
)

function stepText(m: Messages) {
  const s = step.value
  return s.kind === 'pick' ? m.tutorial.steps[s.text] : m.tutorial.counts[s.text](pickedValue.value)
}

const pips = computed(() =>
  TUTORIAL_STEPS.map((_, i) => {
    const isDone = i < stepIndex.value || status.value === 'won'
    return { label: t.value.tutorial.pip(i + 1, isDone), isDone }
  }),
)

const actions = computed<GameAction[]>(() => {
  const restart: GameAction = {
    key: 'r',
    icon: 'reset',
    pick: (m) => m.actions.reset,
    run: handleRestart,
    isDisabled: path.value.length === 0,
  }
  if (isExplaining.value) {
    const next: GameAction = {
      key: 'n',
      icon: 'next',
      pick: (m) => m.tutorial.continue,
      run: handleContinue,
      isAccent: true,
    }
    return [restart, next]
  }
  if (status.value !== 'won') return [restart]
  return [
    restart,
    {
      key: 'm',
      icon: 'home',
      pick: (m) => m.menu.home,
      run: () => void router.push({ name: 'home' }),
    },
    {
      key: 'n',
      icon: 'hourglass',
      pick: (m) => m.tutorial.playCasual,
      run: () => void router.push('/casual'),
      isAccent: true,
    },
  ]
})

// Enter also continues, unless it is activating a focused control.
function handleKeydown(event: KeyboardEvent) {
  if (event.key !== 'Enter' || !isExplaining.value) return
  if (event.target instanceof Element && event.target.closest('button, a, [role="button"], dialog'))
    return
  event.preventDefault()
  handleContinue()
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <GameScreen :game="board" :actions="actions" :marks="marks">
    <template #subtitle><StableText :pick="(m) => m.tutorial.name" /></template>
    <template #stats>
      <ProgressPips :label="t.tutorial.progress" :pips="pips" :current="stepIndex">
        <GameIcon name="book" class="tutorial-page__icon" />
      </ProgressPips>
    </template>
    <template #caption>
      <PromptBanner v-if="status === 'won'" is-victory>
        <StableText is-centered :pick="(m) => m.tutorial.done" />
      </PromptBanner>
      <PromptBanner v-else :key="stepIndex">
        <StableText is-centered :pick="stepText" />
      </PromptBanner>
    </template>
  </GameScreen>
</template>

<style scoped>
.tutorial-page__icon {
  margin-left: 4px;
  color: var(--gold);
}
</style>
