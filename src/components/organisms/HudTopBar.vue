<script setup lang="ts">
import GameIcon from '@/components/atoms/GameIcon.vue'
import IconButton from '@/components/atoms/IconButton.vue'
import StableText from '@/components/atoms/StableText.vue'
import LanguageSwitch from '@/components/molecules/LanguageSwitch.vue'
import LocationTitle from '@/components/molecules/LocationTitle.vue'
import { useI18n } from '@/composables/useI18n'

const emit = defineEmits<{ help: [] }>()

const { t } = useI18n()
</script>

<template>
  <div class="hud-top-bar">
    <IconButton
      class="hud-top-bar__home"
      :label="t.menu.home"
      size="sm"
      :has-ribbon="false"
      :to="{ name: 'home' }"
    >
      <GameIcon name="home" />
    </IconButton>
    <LocationTitle class="hud-top-bar__title">
      <StableText :pick="(m) => m.header.title" />
      <template #subtitle><slot name="subtitle" /></template>
    </LocationTitle>
    <div class="hud-top-bar__stats">
      <slot name="stats" />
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
  grid-template-columns: auto minmax(0, 1fr) auto auto;
  grid-template-areas: 'home title stats help';
  align-items: center;
  gap: 14px;
}

.hud-top-bar__home {
  grid-area: home;
}

.hud-top-bar__title {
  grid-area: title;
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

@media (max-width: 1100px) {
  .hud-top-bar {
    grid-template-columns: auto minmax(0, 1fr) auto;
    grid-template-areas:
      'home title help'
      'stats stats stats';
  }

  .hud-top-bar__stats {
    justify-content: center;
  }
}

@media (max-width: 480px) {
  .hud-top-bar__stats {
    gap: 8px;
  }
}
</style>
