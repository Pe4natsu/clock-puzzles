<script setup lang="ts">
import GameIcon from '@/components/atoms/GameIcon.vue'
import IconButton from '@/components/atoms/IconButton.vue'
import StableText from '@/components/atoms/StableText.vue'
import LanguageSwitch from '@/components/molecules/LanguageSwitch.vue'
import LocationTitle from '@/components/molecules/LocationTitle.vue'
import SizeStepper from '@/components/molecules/SizeStepper.vue'
import { useI18n } from '@/composables/useI18n'
import { MAX_SIZE, MIN_SIZE } from '@/utils/puzzle'

const emit = defineEmits<{ help: [] }>()

const size = defineModel<number>('size', { required: true })

const { t } = useI18n()
</script>

<template>
  <div class="hud-top-bar">
    <LocationTitle>
      <StableText :pick="(m) => m.header.title" />
      <template #subtitle><StableText :pick="(m) => m.header.subtitle" /></template>
    </LocationTitle>
    <div class="hud-top-bar__stats">
      <SizeStepper v-model="size" :min="MIN_SIZE" :max="MAX_SIZE" />
      <LanguageSwitch />
    </div>
    <IconButton
      class="hud-top-bar__help"
      :label="t.header.help"
      size="sm"
      :has-ribbon="false"
      @click="emit('help')"
    >
      <GameIcon name="book" />
    </IconButton>
  </div>
</template>

<style scoped>
.hud-top-bar {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto;
  grid-template-areas: 'title stats help';
  align-items: center;
  gap: 14px;
}

.hud-top-bar__stats {
  grid-area: stats;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.hud-top-bar__help {
  grid-area: help;
}

@media (max-width: 760px) {
  .hud-top-bar {
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-areas:
      'title help'
      'stats stats';
  }
}
</style>
