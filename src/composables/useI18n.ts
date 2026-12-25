import { computed, ref, watchEffect } from 'vue'

import { DEFAULT_LOCALE, isLocale, type Locale, LOCALES } from '@/content/locales'

const STORAGE_KEY = 'clock-puzzles:locale'

/** Saved choice first, then the browser language, then the default. */
function initialLocale(): Locale {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (isLocale(saved)) return saved
  const browser = navigator.language.slice(0, 2).toLowerCase()
  return isLocale(browser) ? browser : DEFAULT_LOCALE
}

// One app-wide language, shared by every component that calls useI18n().
const locale = ref<Locale>(initialLocale())
const t = computed(() => LOCALES[locale.value])

watchEffect(() => {
  localStorage.setItem(STORAGE_KEY, locale.value)
  document.documentElement.lang = locale.value
  document.title = t.value.meta.title
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute('content', t.value.meta.description)
})

export function useI18n() {
  return { locale, t }
}
