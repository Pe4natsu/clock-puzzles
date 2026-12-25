<template>
  <div class="game-layout">
    <header class="game-layout__header">
      <slot name="header" />
    </header>
    <main class="game-layout__main">
      <div class="game-layout__board">
        <slot name="board" />
      </div>
      <div class="game-layout__panel">
        <slot name="panel" />
      </div>
    </main>
    <footer class="game-layout__footer">
      <slot name="footer" />
    </footer>
  </div>
</template>

<style scoped>
.game-layout {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
  max-width: 1080px;
  min-height: 100vh;
  margin: 0 auto;
  padding: var(--space-5) var(--space-4);
}

.game-layout__main {
  flex: 1;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-5);
  align-items: center;
}

@media (min-width: 860px) {
  .game-layout__main {
    grid-template-columns: minmax(0, 1.5fr) minmax(300px, 1fr);
    gap: var(--space-6);
  }
}

.game-layout__footer {
  text-align: center;
  font-size: 0.78rem;
  color: var(--color-text-muted);
  opacity: 0.8;
}
</style>
