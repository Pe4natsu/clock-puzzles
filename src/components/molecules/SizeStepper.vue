<script setup lang="ts">
import GameIcon from '@/components/atoms/GameIcon.vue'
import HudPill from '@/components/atoms/HudPill.vue'
import { useI18n } from '@/composables/useI18n'

defineProps<{ min: number; max: number }>()

const size = defineModel<number>({ required: true })

const { t } = useI18n()
</script>

<template>
  <HudPill class="size-stepper" role="group" :aria-label="t.size.group">
    <GameIcon name="crystal" class="size-stepper__icon" />
    <span class="size-stepper__value">
      {{ size }}<span class="sr-only"> {{ t.size.numbersOnClock }}</span>
    </span>
    <span class="size-stepper__divider" aria-hidden="true" />
    <button
      type="button"
      class="size-stepper__step"
      :aria-label="t.size.fewer"
      :disabled="size <= min"
      @click="size = size - 1"
    >
      <GameIcon name="minus" />
    </button>
    <button
      type="button"
      class="size-stepper__step"
      :aria-label="t.size.more"
      :disabled="size >= max"
      @click="size = size + 1"
    >
      <GameIcon name="plus" />
    </button>
  </HudPill>
</template>

<style scoped>
.size-stepper {
  gap: 6px;
  padding-right: 4px;
}

.size-stepper__icon {
  width: 1.7em;
  height: 1.7em;
  margin: 0 2px 0 4px;
  color: var(--crystal);
}

.size-stepper__value {
  min-width: 1.6em;
  text-align: center;
}

.size-stepper__divider {
  align-self: stretch;
  width: 1px;
  margin: 6px 4px;
  background: var(--hud-line);
}

.size-stepper__step {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.07);
  color: var(--text);
  font-size: 0.9rem;
  cursor: pointer;
  transition: background 0.2s;
}

.size-stepper__step:hover:not(:disabled) {
  background: rgba(230, 196, 119, 0.25);
  color: var(--gold-light);
}

.size-stepper__step:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}
</style>
