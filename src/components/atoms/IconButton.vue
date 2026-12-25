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
  color: var(--gold-light);
  text-decoration: none;
  cursor: pointer;
}

.icon-button__medallion {
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  border: 2px solid transparent;
  border-radius: 50%;
  font-size: 1.15rem;
  background:
    radial-gradient(circle at 50% 30%, #4b3aa6, #21155e 62%, #140c3d) padding-box,
    linear-gradient(140deg, #fff4d1, #d3ac5a 40%, #7a5a22 75%, #e6c477) border-box;
  box-shadow:
    inset 0 0 0 3px rgba(10, 6, 32, 0.85),
    inset 0 0 0 4px rgba(230, 196, 119, 0.5),
    inset 0 10px 16px rgba(199, 179, 255, 0.18),
    0 8px 18px rgba(4, 2, 18, 0.55);
  transition:
    transform 0.18s var(--ease-out),
    box-shadow 0.2s var(--ease-out);
}

/* Ribbon plate with notched ends, overlapping the medallion's base. */
.icon-button__ribbon {
  margin-top: -10px;
  padding: 3px 16px 4px;
  clip-path: polygon(0 0, 100% 0, calc(100% - 8px) 50%, 100% 100%, 0 100%, 8px 50%);
  background: linear-gradient(180deg, #8f7be8, #5a43c0);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35);
  font: 800 0.8rem/1.2 var(--font-body);
  color: #fff;
  text-shadow: 0 1px 1px rgba(20, 8, 60, 0.8);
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
  box-shadow:
    inset 0 0 0 3px rgba(10, 6, 32, 0.85),
    inset 0 0 0 4px rgba(230, 196, 119, 0.7),
    inset 0 10px 16px rgba(199, 179, 255, 0.25),
    0 0 22px rgba(230, 196, 119, 0.45),
    0 10px 20px rgba(4, 2, 18, 0.55);
}

.icon-button:active:not(:disabled) .icon-button__medallion {
  transform: scale(0.94);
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

.icon-button--accent .icon-button__medallion {
  width: 78px;
  height: 78px;
  font-size: 1.4rem;
  color: #fff;
  background:
    radial-gradient(circle at 50% 30%, #f2d4ff, #a46cf2 38%, #5a2fc4 70%, #2a1278) padding-box,
    linear-gradient(140deg, #fff4d1, #d3ac5a 40%, #7a5a22 75%, #e6c477) border-box;
}

.icon-button--accent .icon-button__ribbon {
  background: linear-gradient(180deg, #f0c9f0, #b35fc7);
}

.icon-button--sm .icon-button__medallion {
  width: 48px;
  height: 48px;
  font-size: 0.95rem;
}
</style>
