<template>
  <kbd class="key-cap"><slot /></kbd>
</template>

<style scoped>
.key-cap {
  display: inline-grid;
  place-items: center;
  min-width: 28px;
  height: 28px;
  padding: 0 6px;
  border: 1.5px solid rgba(255, 255, 255, 0.85);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  font: 800 0.8rem/1 var(--font-body);
  color: #fff;
}
</style>
