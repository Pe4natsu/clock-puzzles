<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

import RulesDialog from '@/components/molecules/RulesDialog.vue'
import ClockBoard from '@/components/organisms/ClockBoard.vue'
import HudBottomBar from '@/components/organisms/HudBottomBar.vue'
import HudTopBar from '@/components/organisms/HudTopBar.vue'
import GameLayout from '@/components/templates/GameLayout.vue'
import type { ClockGame, GameStatus } from '@/composables/useClockGame'
import type { GameAction } from '@/types/game'
import { pickOrbit } from '@/utils/threeBody'

/** Shared screen of every mode: HUD, board, shortcuts and rules. Modes fill the slots. */
const props = defineProps<{
  game: ClockGame
  actions: readonly GameAction[]
  /** Freezes the board as a dead end, e.g. when the streak timer runs out. */
  isLocked?: boolean
  /** Settings counted one by one on the board (tutorial). */
  marks?: readonly number[]
}>()

const { values, consumed, current, handTargets, hint } = props.game

const isRulesOpen = ref(false)

const moves = computed(() => (props.isLocked ? [] : props.game.moves.value))
const status = computed<GameStatus>(() => (props.isLocked ? 'lost' : props.game.status.value))

// A fresh three-body choreography behind every new puzzle.
const orbit = ref(pickOrbit(Math.random))
watch(values, () => (orbit.value = pickOrbit(Math.random, orbit.value)))

function handleSelect(slot: number) {
  if (!props.isLocked) props.game.select(slot)
}

function handleKeydown(event: KeyboardEvent) {
  if (isRulesOpen.value || event.ctrlKey || event.metaKey || event.altKey) return
  if (event.key === '?') {
    event.preventDefault()
    isRulesOpen.value = true
    return
  }
  const action = props.actions.find((a) => a.key === event.key.toLowerCase())
  if (!action || action.isDisabled) return
  event.preventDefault()
  action.run()
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <GameLayout :orbit="orbit">
    <template #top>
      <HudTopBar @help="isRulesOpen = true">
        <template #subtitle><slot name="subtitle" /></template>
        <template #stats><slot name="stats" /></template>
      </HudTopBar>
    </template>

    <template #board>
      <ClockBoard
        :values="values"
        :consumed="consumed"
        :current="current"
        :moves="moves"
        :hand-targets="handTargets"
        :hint="isLocked ? null : hint"
        :status="status"
        :marks="marks"
        @select="handleSelect"
      />
    </template>

    <template #caption>
      <slot name="caption" />
    </template>

    <template #bottom>
      <HudBottomBar :actions="actions" />
    </template>

    <template #overlay>
      <RulesDialog v-model:open="isRulesOpen" />
      <slot name="overlay" />
    </template>
  </GameLayout>
</template>
