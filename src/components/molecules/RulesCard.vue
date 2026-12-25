<template>
  <details class="rules-card">
    <summary class="rules-card__summary">How to play</summary>
    <ol class="rules-card__list">
      <li>Select any number on the clock to start. It disappears once used.</li>
      <li>
        The number tells the two hands how far to move: that many slots <em>clockwise</em> and that
        many <em>counter-clockwise</em>.
      </li>
      <li>Your next pick must be one of the numbers the hands point at.</li>
      <li>Empty slots still count when the hands move. The clock face never shrinks.</li>
      <li>
        Clear every number to solve the clock. If both hands point at empty slots, you're stuck.
      </li>
    </ol>
    <p class="rules-card__keys">
      Keyboard: <kbd>Tab</kbd> + <kbd>Enter</kbd> to pick, <kbd>U</kbd> undo, <kbd>R</kbd> reset,
      <kbd>H</kbd> hint, <kbd>N</kbd> new puzzle
    </p>
  </details>
</template>

<style scoped>
.rules-card {
  padding: var(--space-3) var(--space-4);
  border: 1px solid var(--color-line);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  font-size: 0.9rem;
}

.rules-card__summary {
  cursor: pointer;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--color-accent);
}

.rules-card__list {
  margin: var(--space-3) 0 var(--space-2);
  padding-left: 1.3rem;
  color: var(--color-text-muted);
}

.rules-card__list li + li {
  margin-top: var(--space-1);
}

.rules-card__list em {
  color: var(--color-text);
  font-style: normal;
  font-weight: 600;
}

.rules-card__keys {
  margin: 0;
  font-size: 0.8rem;
  color: var(--color-text-muted);
}

kbd {
  padding: 0 0.35em;
  border: 1px solid var(--color-line-strong);
  border-radius: 4px;
  font: 600 0.75rem var(--font-body);
  color: var(--color-text);
  background: var(--color-surface-strong);
}
</style>
