<script setup lang="ts">
import { computed } from 'vue'

import GameIcon from '@/components/atoms/GameIcon.vue'
import HudPill from '@/components/atoms/HudPill.vue'
import { useI18n } from '@/composables/useI18n'

const props = defineProps<{ remainingMs: number }>()

const URGENT_SECONDS = 10

const { t } = useI18n()

const seconds = computed(() => Math.ceil(props.remainingMs / 1000))
const clock = computed(
  () => `${Math.floor(seconds.value / 60)}:${String(seconds.value % 60).padStart(2, '0')}`,
)
</script>

<template>
  <HudPill
    class="countdown-pill"
    :class="{ 'is-urgent': seconds <= URGENT_SECONDS }"
    role="timer"
    :aria-label="t.streak.timer"
  >
    <GameIcon name="hourglass" class="countdown-pill__icon" />
    <span class="countdown-pill__time">{{ clock }}</span>
  </HudPill>
</template>

<style scoped>
.countdown-pill__icon {
  color: var(--gold);
}

.countdown-pill__time {
  min-width: 2.6em;
}

.countdown-pill.is-urgent {
  border-color: #ff8fa3;
  color: #ffd0d8;
  animation: urgent 1s ease-in-out infinite;
}

.countdown-pill.is-urgent .countdown-pill__icon {
  color: #ff8fa3;
}

@keyframes urgent {
  50% {
    box-shadow:
      inset 0 0 0 3px rgba(6, 3, 22, 0.6),
      0 0 18px rgba(255, 110, 140, 0.55);
  }
}
</style>
