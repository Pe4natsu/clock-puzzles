<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'ghost'
    type?: 'button' | 'submit' | 'reset'
  }>(),
  { variant: 'secondary', type: 'button' },
)
</script>

<template>
  <button :type="type" class="base-button" :class="`base-button--${variant}`">
    <slot />
  </button>
</template>

<style scoped>
.base-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  min-height: 2.5rem;
  padding: var(--space-2) var(--space-4);
  border: 1px solid var(--color-line-strong);
  border-radius: var(--radius-sm);
  font: 600 0.9rem/1 var(--font-body);
  letter-spacing: 0.04em;
  color: var(--color-text);
  background: var(--color-surface-strong);
  cursor: pointer;
  transition:
    background 0.2s var(--ease-out),
    border-color 0.2s var(--ease-out),
    box-shadow 0.2s var(--ease-out),
    transform 0.1s;
}

.base-button:hover:not(:disabled) {
  border-color: var(--color-accent);
  box-shadow: var(--shadow-glow);
}

.base-button:active:not(:disabled) {
  transform: translateY(1px);
}

.base-button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.base-button--primary {
  color: var(--color-bg-deep);
  background: linear-gradient(180deg, #8ff0ff, var(--color-accent));
  border-color: transparent;
}

.base-button--ghost {
  background: transparent;
}
</style>
