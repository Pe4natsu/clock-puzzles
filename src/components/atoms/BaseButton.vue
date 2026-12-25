<script setup lang="ts">
withDefaults(defineProps<{ type?: 'button' | 'submit' | 'reset' }>(), { type: 'button' })
</script>

<template>
  <button :type="type" class="base-button">
    <slot />
  </button>
</template>

<style scoped>
.base-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  min-height: 50px;
  padding: 6px 34px;
  border: 1.5px solid var(--hud-line);
  border-radius: 999px;
  background: var(--hud-fill);
  box-shadow:
    inset 0 0 0 3px rgba(6, 3, 22, 0.6),
    inset 0 0 0 4px rgba(255, 255, 255, 0.08);
  font: 700 1.1rem/1 var(--font-body);
  color: var(--text);
  cursor: pointer;
  transition:
    border-color 0.2s,
    color 0.2s,
    box-shadow 0.2s;
}

.base-button:hover {
  border-color: var(--gold);
  color: var(--gold-light);
  box-shadow:
    inset 0 0 0 3px rgba(6, 3, 22, 0.6),
    inset 0 0 0 4px rgba(230, 196, 119, 0.25),
    0 0 18px rgba(230, 196, 119, 0.3);
}
</style>
