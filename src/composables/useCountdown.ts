import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

const TICK_MS = 200

/**
 * Countdown that only runs while `isRunning()` is true and the tab is visible,
 * so leaving the page or switching tabs pauses it.
 */
export function useCountdown(initialMs: number, isRunning: () => boolean) {
  const remainingMs = ref(Math.max(0, initialMs))
  const isVisible = ref(document.visibilityState !== 'hidden')

  const isActive = computed(() => isRunning() && isVisible.value && remainingMs.value > 0)

  watch(
    isActive,
    (active, _, onCleanup) => {
      if (!active) return
      let last = performance.now()
      const id = window.setInterval(() => {
        const now = performance.now()
        remainingMs.value = Math.max(0, remainingMs.value - (now - last))
        last = now
      }, TICK_MS)
      onCleanup(() => window.clearInterval(id))
    },
    { immediate: true },
  )

  function handleVisibility() {
    isVisible.value = document.visibilityState !== 'hidden'
  }

  onMounted(() => document.addEventListener('visibilitychange', handleVisibility))
  onBeforeUnmount(() => document.removeEventListener('visibilitychange', handleVisibility))

  function set(ms: number) {
    remainingMs.value = Math.max(0, ms)
  }

  return { remainingMs, set }
}
