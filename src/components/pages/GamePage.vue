<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

import StableText from '@/components/atoms/StableText.vue'
import PromptBanner from '@/components/molecules/PromptBanner.vue'
import RulesDialog from '@/components/molecules/RulesDialog.vue'
import ClockBoard from '@/components/organisms/ClockBoard.vue'
import HudBottomBar from '@/components/organisms/HudBottomBar.vue'
import HudTopBar from '@/components/organisms/HudTopBar.vue'
import GameLayout from '@/components/templates/GameLayout.vue'
import { useClockGame } from '@/composables/useClockGame'
import { pickOrbit } from '@/utils/threeBody'

const game = useClockGame(7)
const { size, values, path, consumed, current, moves, handTargets, status, hint } = game

const isRulesOpen = ref(false)

// A fresh three-body choreography behind every new puzzle.
const orbit = ref(pickOrbit(Math.random))
watch(values, () => (orbit.value = pickOrbit(Math.random, orbit.value)))

function handleKeydown(event: KeyboardEvent) {
  if (isRulesOpen.value || event.ctrlKey || event.metaKey || event.altKey) return
  const actions: Record<string, () => void> = {
    u: game.undo,
    r: game.reset,
    h: game.showHint,
    n: () => game.newPuzzle(),
    '?': () => (isRulesOpen.value = true),
  }
  const action = actions[event.key.toLowerCase()]
  if (!action) return
  event.preventDefault()
  action()
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <GameLayout :orbit="orbit">
    <template #top>
      <HudTopBar :size="size" @update:size="game.newPuzzle" @help="isRulesOpen = true" />
    </template>

    <template #board>
      <ClockBoard
        :values="values"
        :consumed="consumed"
        :current="current"
        :moves="moves"
        :hand-targets="handTargets"
        :hint="hint"
        :status="status"
        @select="game.select"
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

    <template #bottom>
      <HudBottomBar
        :can-undo="path.length > 0"
        :can-reset="path.length > 0"
        :can-hint="status === 'ready' || status === 'playing'"
        @undo="game.undo"
        @reset="game.reset"
        @hint="game.showHint"
        @new-puzzle="game.newPuzzle()"
      />
    </template>

    <template #overlay>
      <RulesDialog v-model:open="isRulesOpen" />
    </template>
  </GameLayout>
</template>
