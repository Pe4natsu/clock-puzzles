<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { useRouter } from 'vue-router'

import StableText from '@/components/atoms/StableText.vue'
import PromptBanner from '@/components/molecules/PromptBanner.vue'
import SizeStepper from '@/components/molecules/SizeStepper.vue'
import GameScreen from '@/components/templates/GameScreen.vue'
import { useClockGame } from '@/composables/useClockGame'
import type { GameAction } from '@/types/game'
import { casualPuzzle, randomSeed } from '@/utils/modes'
import { loadCasual, saveCasual } from '@/utils/progress'
import { MAX_SIZE, MIN_SIZE } from '@/utils/puzzle'

const props = defineProps<{ size: number; seed: string }>()

const router = useRouter()

const game = useClockGame(computed(() => casualPuzzle(props.size, props.seed)))
const { path, status } = game

const saved = loadCasual()
if (saved?.size === props.size && saved.seed === props.seed) game.load(saved.path)

watchEffect(() => saveCasual({ size: props.size, seed: props.seed, path: path.value }))

function newPuzzle(size = props.size) {
  void router.replace({ name: 'casual', params: { size, seed: randomSeed() } })
}

const actions = computed<GameAction[]>(() => [
  {
    key: 'u',
    icon: 'undo',
    pick: (m) => m.actions.undo,
    run: game.undo,
    isDisabled: path.value.length === 0,
  },
  {
    key: 'r',
    icon: 'reset',
    pick: (m) => m.actions.reset,
    run: game.reset,
    isDisabled: path.value.length === 0,
  },
  {
    key: 'h',
    icon: 'hint',
    pick: (m) => m.actions.hint,
    run: game.showHint,
    isDisabled: status.value === 'won' || status.value === 'lost',
  },
  {
    key: 'n',
    icon: 'hourglass',
    pick: (m) => m.actions.newPuzzle,
    run: () => newPuzzle(),
    isAccent: true,
  },
])
</script>

<template>
  <GameScreen :game="game" :actions="actions">
    <template #subtitle><StableText :pick="(m) => m.modes.casual.name" /></template>
    <template #stats>
      <SizeStepper
        :model-value="size"
        :min="MIN_SIZE"
        :max="MAX_SIZE"
        @update:model-value="newPuzzle"
      />
    </template>
    <template #caption>
      <PromptBanner v-if="status === 'ready'">
        <StableText is-centered :pick="(m) => m.prompt.start" />
      </PromptBanner>
      <PromptBanner v-else-if="status === 'won'" is-victory>
        <StableText is-centered :pick="(m) => m.prompt.won" />
      </PromptBanner>
    </template>
  </GameScreen>
</template>
