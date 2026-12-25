<script setup lang="ts">
import RiftBackdrop from '@/components/atoms/RiftBackdrop.vue'

defineProps<{ orbit: number }>()
</script>

<template>
  <div class="game-layout">
    <RiftBackdrop :orbit="orbit" />
    <header class="game-layout__top">
      <slot name="top" />
    </header>
    <main class="game-layout__stage">
      <div class="game-layout__board">
        <slot name="board" />
      </div>
      <div class="game-layout__caption" aria-live="polite">
        <slot name="caption" />
      </div>
    </main>
    <footer class="game-layout__bottom">
      <slot name="bottom" />
    </footer>
    <slot name="overlay" />
  </div>
</template>

<style scoped>
.game-layout {
  --gutter: max(16px, 3vw);

  position: relative;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  gap: 10px;
  min-height: 100dvh;
  padding: clamp(14px, 2.4vw, 28px) var(--gutter);
  isolation: isolate;
}

/* Thin HUD guide lines, as on in-game map screens. */
.game-layout::before {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: calc(var(--gutter) + 26px);
  width: 1px;
  background: linear-gradient(
    transparent,
    rgba(230, 196, 119, 0.35) 12%,
    rgba(230, 196, 119, 0.2) 88%,
    transparent
  );
  pointer-events: none;
  z-index: -1;
}

.game-layout__top {
  padding-bottom: 12px;
  border-bottom: 1px dotted rgba(230, 196, 119, 0.3);
}

.game-layout__stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 0;
}

.game-layout__board {
  width: min(100%, max(280px, calc(100dvh - 330px)), 660px);
}

.game-layout__caption {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 54px;
}

@media (max-width: 760px) {
  .game-layout::before {
    display: none;
  }
}
</style>
