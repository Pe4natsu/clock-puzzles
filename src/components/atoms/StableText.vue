<script setup lang="ts" generic="T">
import { computed } from 'vue'

import { useI18n } from '@/composables/useI18n'
import { type Locale, LOCALES, type Messages } from '@/content/locales'

/**
 * Renders a message in every language, stacked in one grid cell, and shows only the current
 * one. The box is always sized by the longest translation, so switching language never
 * moves the layout.
 */
const props = defineProps<{
  pick: (messages: Messages) => T
  /**
   * Centre shorter translations vertically, for single-line labels such as ribbons.
   * By default every translation starts at the top, so first lines (and list markers) align.
   */
  isCentered?: boolean
}>()

defineSlots<{ default?: (props: { value: T }) => unknown }>()

const { locale } = useI18n()

const variants = computed(() =>
  (Object.keys(LOCALES) as Locale[]).map((code) => ({
    code,
    value: props.pick(LOCALES[code]),
    isCurrent: code === locale.value,
  })),
)
</script>

<template>
  <span class="stable-text" :class="{ 'stable-text--centered': isCentered }">
    <span
      v-for="variant in variants"
      :key="variant.code"
      class="stable-text__variant"
      :class="{ 'stable-text__variant--hidden': !variant.isCurrent }"
      :lang="variant.code"
      :aria-hidden="variant.isCurrent ? undefined : 'true'"
    >
      <slot :value="variant.value">{{ variant.value }}</slot>
    </span>
  </span>
</template>

<style scoped>
.stable-text {
  display: inline-grid;
}

.stable-text__variant {
  grid-area: 1 / 1;
  align-self: start;
}

.stable-text--centered .stable-text__variant {
  align-self: center;
}

.stable-text__variant--hidden {
  visibility: hidden;
}
</style>
