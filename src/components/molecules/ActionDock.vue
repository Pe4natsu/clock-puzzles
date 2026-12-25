<script setup lang="ts">
import GameIcon from '@/components/atoms/GameIcon.vue'
import IconButton from '@/components/atoms/IconButton.vue'
import StableText from '@/components/atoms/StableText.vue'
import { useI18n } from '@/composables/useI18n'
import type { GameAction } from '@/types/game'

defineProps<{ actions: readonly GameAction[] }>()

const { t } = useI18n()
</script>

<template>
  <div class="action-dock">
    <IconButton
      v-for="action in actions"
      :key="action.key"
      :label="action.pick(t)"
      :title="`${action.pick(t)} (${action.key.toUpperCase()})`"
      :variant="action.isAccent ? 'accent' : 'default'"
      :disabled="action.isDisabled"
      @click="action.run()"
    >
      <GameIcon :name="action.icon" />
      <template #ribbon><StableText is-centered :pick="action.pick" /></template>
    </IconButton>
  </div>
</template>

<style scoped>
.action-dock {
  display: flex;
  align-items: flex-end;
  gap: clamp(10px, 2.4vw, 22px);
}
</style>
