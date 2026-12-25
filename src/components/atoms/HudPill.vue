<template>
  <div class="hud-pill">
    <slot />
  </div>
</template>

<style scoped>
.hud-pill {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 52px;
  padding: 4px 18px 4px 10px;
  border: 1.5px solid var(--hud-line);
  border-radius: 999px;
  background: var(--hud-fill);
  box-shadow:
    inset 0 0 0 3px rgba(6, 3, 22, 0.6),
    inset 0 0 0 4px rgba(255, 255, 255, 0.08),
    0 6px 14px rgba(4, 2, 18, 0.4);
  font: 800 1.3rem/1 var(--font-body);
  font-variant-numeric: tabular-nums;
  color: var(--text);
}
</style>
