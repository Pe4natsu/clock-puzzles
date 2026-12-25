<script setup lang="ts">
defineProps<{ title: string; tagline?: string }>()
</script>

<template>
  <div class="title-block">
    <h1 class="title-block__title">{{ title }}</h1>
    <p v-if="tagline" class="title-block__tagline">{{ tagline }}</p>
  </div>
</template>

<style scoped>
.title-block {
  text-align: center;
}

.title-block__title {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  background: linear-gradient(180deg, #ffffff 10%, var(--color-accent) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  text-shadow: 0 0 30px rgba(95, 225, 255, 0.25);
}

.title-block__tagline {
  margin: var(--space-1) 0 0;
  font-size: 0.95rem;
  color: var(--color-text-muted);
  letter-spacing: 0.04em;
}
</style>
