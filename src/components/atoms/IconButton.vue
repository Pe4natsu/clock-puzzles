<script setup lang="ts">
import { type RouteLocationRaw, RouterLink } from 'vue-router'

withDefaults(
  defineProps<{
    label: string
    variant?: 'default' | 'accent'
    size?: 'md' | 'sm'
    /** Show the label on a ribbon under the medallion; otherwise it is only the accessible name. */
    hasRibbon?: boolean
    /** Renders a navigation link instead of a button. */
    to?: RouteLocationRaw
  }>(),
  { variant: 'default', size: 'md', hasRibbon: true, to: undefined },
)
</script>

<template>
  <component
    :is="to ? RouterLink : 'button'"
    :to="to"
    :type="to ? undefined : 'button'"
    class="icon-button"
    :class="[`icon-button--${variant}`, `icon-button--${size}`]"
    :aria-label="hasRibbon ? undefined : label"
  >
    <span class="icon-button__medallion" aria-hidden="true">
      <slot />
    </span>
    <span v-if="hasRibbon" class="icon-button__ribbon">
      <slot name="ribbon">{{ label }}</slot>
    </span>
  </component>
</template>

<style scoped>
.icon-button {
  position: relative;
  /* Never narrower than the longest word of the label, so ribbons can't overlap. */
  min-width: auto;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  padding: 0;
  border: 0;
  background: none;
  color: var(--tile-glyph);
  text-decoration: none;
  cursor: pointer;
}

.icon-button__medallion {
  --game-icon-accent: var(--tile-glyph-soft);
  --game-icon-accent-opacity: 1;

  display: grid;
  place-items: center;
  width: 60px;
  height: 60px;
  border-radius: 16px;
  font-size: 1.35rem;
  background: var(--tile);
  box-shadow: var(--tile-shadow);
  transition:
    transform 0.18s var(--ease-out),
    background 0.2s,
    box-shadow 0.18s var(--ease-out);
}

/* Ribbon plate with notched ends, overlapping the tile's base. */
.icon-button__ribbon {
  position: relative;
  margin-top: -9px;
  padding: 3px 16px 4px;
  clip-path: polygon(0 0, 100% 0, calc(100% - 8px) 50%, 100% 100%, 0 100%, 8px 50%);
  background: #5a43c0;
  font: 800 0.8rem/1.2 var(--font-body);
  color: #fff;
  text-align: center;
  text-wrap: balance;
}

@media (max-width: 480px) {
  .icon-button__ribbon {
    padding: 3px 11px 4px;
    font-size: 0.7rem;
  }
}

.icon-button:hover:not(:disabled) .icon-button__medallion {
  transform: translateY(-3px);
  background: var(--tile-raised);
}

.icon-button:active:not(:disabled) .icon-button__medallion {
  transform: translateY(2px);
  box-shadow: 0 1px 0 rgba(8, 4, 28, 0.6);
}

.icon-button:focus-visible {
  outline: none;
}

.icon-button:focus-visible .icon-button__medallion {
  outline: 2px solid var(--gold-light);
  outline-offset: 4px;
}

.icon-button:disabled {
  cursor: not-allowed;
  opacity: 0.42;
}

/* The main action: a gold tile with an indigo glyph. */
.icon-button--accent .icon-button__medallion {
  --game-icon-accent: var(--tile);
  --game-icon-accent-opacity: 0.45;

  width: 72px;
  height: 72px;
  border-radius: 19px;
  font-size: 1.6rem;
  color: var(--tile);
  background: var(--gold);
}

.icon-button--accent:hover:not(:disabled) .icon-button__medallion {
  background: var(--gold-light);
}

.icon-button--accent .icon-button__ribbon {
  background: var(--tile-raised);
  color: var(--gold-light);
}

.icon-button--sm .icon-button__medallion {
  width: 46px;
  height: 46px;
  border-radius: 13px;
  font-size: 1.1rem;
}
</style>
