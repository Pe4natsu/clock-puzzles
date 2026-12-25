<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

import GameIcon, { type GameIconName } from '@/components/atoms/GameIcon.vue'

defineProps<{ to: RouteLocationRaw; icon: GameIconName; isDone?: boolean }>()
</script>

<template>
  <RouterLink :to="to" class="mode-card">
    <span class="mode-card__medallion" aria-hidden="true">
      <GameIcon :name="icon" />
    </span>
    <span class="mode-card__title"><slot name="title" /></span>
    <span class="mode-card__description"><slot /></span>
    <span v-if="$slots.status" class="mode-card__status" :class="{ 'is-done': isDone }">
      <span v-if="isDone" class="mode-card__done" aria-hidden="true"
        ><GameIcon name="check"
      /></span>
      <slot name="status" />
    </span>
  </RouterLink>
</template>

<style scoped>
.mode-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  height: 100%;
  padding: 26px 22px 22px;
  border: 1.5px solid var(--hud-line);
  border-radius: 18px;
  background: var(--hud-fill);
  box-shadow:
    inset 0 0 0 4px rgba(6, 3, 22, 0.55),
    inset 0 0 0 5px rgba(255, 255, 255, 0.07),
    0 10px 24px rgba(4, 2, 18, 0.5);
  color: var(--text);
  text-align: center;
  text-decoration: none;
  transition:
    transform 0.2s var(--ease-out),
    border-color 0.2s,
    box-shadow 0.2s;
}

.mode-card:hover,
.mode-card:focus-visible {
  transform: translateY(-4px);
  border-color: var(--gold);
  box-shadow:
    inset 0 0 0 4px rgba(6, 3, 22, 0.55),
    inset 0 0 0 5px rgba(230, 196, 119, 0.3),
    0 0 26px rgba(230, 196, 119, 0.3),
    0 12px 26px rgba(4, 2, 18, 0.55);
}

.mode-card:focus-visible {
  outline: 2px solid var(--gold-light);
  outline-offset: 4px;
}

.mode-card__medallion {
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  border: 2px solid transparent;
  border-radius: 50%;
  font-size: 1.2rem;
  color: var(--gold-light);
  background:
    radial-gradient(circle at 50% 30%, #4b3aa6, #21155e 62%, #140c3d) padding-box,
    linear-gradient(140deg, #fff4d1, #d3ac5a 40%, #7a5a22 75%, #e6c477) border-box;
  box-shadow: inset 0 0 0 3px rgba(10, 6, 32, 0.85);
}

/* Left-aligned so the check sits right against the text in every language. */
.mode-card__status.is-done {
  text-align: left;
}

.mode-card__done {
  display: grid;
  flex: none;
  place-items: center;
  width: 20px;
  height: 20px;
  border: 1.5px solid #eafff1;
  border-radius: 50%;
  background: radial-gradient(circle at 50% 30%, #7ff0a8, #2fae62 60%, #1c7a43);
  box-shadow:
    0 0 10px rgba(95, 222, 140, 0.6),
    0 2px 4px rgba(4, 2, 18, 0.5);
  color: #fff;
  font-size: 0.5rem;
  animation: seal-in 0.45s var(--ease-out) both;
}

.mode-card__done :deep(.game-icon) {
  stroke-width: 3.2;
}

@keyframes seal-in {
  from {
    transform: scale(0.3) rotate(-30deg);
    opacity: 0;
  }
}

.mode-card__title {
  font: 700 1.5rem/1.1 var(--font-display);
  color: var(--gold);
}

.mode-card__description {
  flex: 1;
  font: 600 0.95rem/1.4 var(--font-body);
  color: var(--text-muted);
}

.mode-card__status {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 4px 14px;
  border-radius: 999px;
  background: rgba(143, 123, 232, 0.25);
  font: 800 0.85rem/1.3 var(--font-body);
  color: var(--text);
}

/* Phones: a compact row (icon beside the text) so the three modes fit without scrolling. */
@media (max-width: 600px) {
  .mode-card {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    grid-template-areas:
      'icon title'
      'icon description'
      'icon status';
    align-items: center;
    justify-items: start;
    gap: 3px 14px;
    padding: 12px 14px;
    border-radius: 14px;
    text-align: left;
  }

  .mode-card:hover,
  .mode-card:focus-visible {
    transform: none;
  }

  .mode-card__medallion {
    grid-area: icon;
    width: 50px;
    height: 50px;
    font-size: 0.95rem;
  }

  .mode-card__title {
    grid-area: title;
    font-size: 1.2rem;
  }

  .mode-card__description {
    grid-area: description;
    font-size: 0.8rem;
    line-height: 1.3;
  }

  .mode-card__status {
    grid-area: status;
    margin-top: 3px;
    padding: 2px 10px;
    font-size: 0.75rem;
  }
}
</style>
