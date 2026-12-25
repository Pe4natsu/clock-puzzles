<script setup lang="ts">
import HudPill from '@/components/atoms/HudPill.vue'
import { useI18n } from '@/composables/useI18n'
import { type Locale, LOCALES } from '@/content/locales'

const { locale, t } = useI18n()

const OPTIONS = (Object.keys(LOCALES) as Locale[]).map((code) => ({
  code,
  short: LOCALES[code].language.code,
  name: LOCALES[code].language.name,
}))
</script>

<template>
  <HudPill class="language-switch" role="group" :aria-label="t.header.languageSwitch">
    <button
      v-for="option in OPTIONS"
      :key="option.code"
      type="button"
      class="language-switch__option"
      :lang="option.code"
      :aria-label="option.name"
      :aria-pressed="locale === option.code"
      :title="option.name"
      @click="locale = option.code"
    >
      {{ option.short }}
    </button>
  </HudPill>
</template>

<style scoped>
.language-switch {
  gap: 4px;
  padding: 4px;
}

.language-switch__option {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--text-muted);
  font: 800 0.85rem/1 var(--font-body);
  letter-spacing: 0.04em;
  cursor: pointer;
  transition:
    background 0.2s,
    color 0.2s;
}

.language-switch__option:hover {
  background: rgba(230, 196, 119, 0.18);
  color: var(--gold-light);
}

.language-switch__option[aria-pressed='true'] {
  background: var(--gold);
  color: var(--night-0);
}
</style>
