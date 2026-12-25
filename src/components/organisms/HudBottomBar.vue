<script setup lang="ts">
import StableText from '@/components/atoms/StableText.vue'
import ActionDock from '@/components/molecules/ActionDock.vue'
import KeyLegend from '@/components/molecules/KeyLegend.vue'
import type { GameAction } from '@/types/game'

defineProps<{ actions: readonly GameAction[] }>()
</script>

<template>
  <div class="hud-bottom-bar">
    <div class="hud-bottom-bar__info">
      <KeyLegend class="hud-bottom-bar__keys" :actions="actions" />
      <p class="hud-bottom-bar__credit"><StableText :pick="(m) => m.credit" /></p>
    </div>
    <ActionDock :actions="actions" />
  </div>
</template>

<style scoped>
.hud-bottom-bar {
  display: flex;
  flex-wrap: wrap-reverse;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px 32px;
}

.hud-bottom-bar__info {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.hud-bottom-bar__credit {
  margin: 0;
  max-width: 46ch;
  font-size: 0.8rem;
  color: var(--text-muted);
}

@media (max-width: 760px), (hover: none) {
  .hud-bottom-bar {
    justify-content: center;
  }

  .hud-bottom-bar__info {
    align-items: center;
    text-align: center;
  }

  .hud-bottom-bar__keys {
    display: none;
  }
}
</style>
