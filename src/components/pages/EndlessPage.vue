<script setup lang="ts">
import { computed, ref, watchEffect } from 'vue'

import GameIcon from '@/components/atoms/GameIcon.vue'
import StableText from '@/components/atoms/StableText.vue'
import ProgressPips from '@/components/molecules/ProgressPips.vue'
import PromptBanner from '@/components/molecules/PromptBanner.vue'
import GameScreen from '@/components/templates/GameScreen.vue'
import { useClockGame } from '@/composables/useClockGame'
import { useI18n } from '@/composables/useI18n'
import type { GameAction } from '@/types/game'
import { ENDLESS_PUZZLES_PER_LEVEL, endlessPuzzle, endlessSizes, randomSeed } from '@/utils/modes'
import { loadEndless, saveEndless } from '@/utils/progress'

const LAST = ENDLESS_PUZZLES_PER_LEVEL - 1

const { t } = useI18n()

const saved = loadEndless()
const seed = saved?.seed ?? randomSeed()
const level = ref(saved?.level ?? 1)
const index = ref(saved?.index ?? 0)

const sizes = computed(() => endlessSizes(seed, level.value))
const game = useClockGame(computed(() => endlessPuzzle(seed, level.value, index.value)))
const { path, status } = game
if (saved) game.load(saved.path)

const isLevelCleared = computed(() => status.value === 'won' && index.value === LAST)

const pips = computed(() =>
  sizes.value.map((size, i) => {
    const isDone = i < index.value || (i === index.value && status.value === 'won')
    return { label: t.value.endless.pip(i + 1, size, isDone), isDone }
  }),
)

watchEffect(() => saveEndless({ seed, level: level.value, index: index.value, path: path.value }))

function next() {
  if (index.value < LAST) {
    index.value++
  } else {
    level.value++
    index.value = 0
  }
  game.reset()
}

const actions = computed<GameAction[]>(() => [
  {
    key: 'u',
    icon: 'undo',
    pick: (m) => m.actions.undo,
    run: game.undo,
    isDisabled: path.value.length === 0 || status.value === 'won',
  },
  {
    key: 'r',
    icon: 'reset',
    pick: (m) => m.actions.reset,
    run: game.reset,
    isDisabled: path.value.length === 0 || status.value === 'won',
  },
  {
    key: 'n',
    icon: 'next',
    pick: (m) => m.actions.next,
    run: next,
    isAccent: true,
    isDisabled: status.value !== 'won',
  },
])
</script>

<template>
  <GameScreen :game="game" :actions="actions">
    <template #subtitle><StableText :pick="(m) => m.modes.endless.name" /></template>
    <template #stats>
      <ProgressPips :label="t.endless.progress" :pips="pips" :current="index">
        <GameIcon name="infinity" class="endless-page__icon" />
        <StableText class="endless-page__level" :pick="(m) => m.endless.level(level)" />
      </ProgressPips>
    </template>
    <template #caption>
      <PromptBanner v-if="isLevelCleared" is-victory>
        <StableText is-centered :pick="(m) => m.endless.cleared(level)" />
      </PromptBanner>
      <PromptBanner v-else-if="status === 'won'" is-victory>
        <StableText is-centered :pick="(m) => m.prompt.won" />
      </PromptBanner>
      <PromptBanner v-else-if="status === 'lost'">
        <StableText is-centered :pick="(m) => m.endless.stuck" />
      </PromptBanner>
      <PromptBanner v-else-if="status === 'ready'">
        <StableText is-centered :pick="(m) => m.prompt.start" />
      </PromptBanner>
    </template>
  </GameScreen>
</template>

<style scoped>
.endless-page__icon {
  margin-left: 4px;
  color: var(--crystal);
}

.endless-page__level {
  white-space: nowrap;
}
</style>
