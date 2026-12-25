<script setup lang="ts">
const CORNERS = ['tl', 'tr', 'bl', 'br'] as const
</script>

<template>
  <div class="ornate-frame">
    <svg
      v-for="corner in CORNERS"
      :key="corner"
      class="ornate-frame__corner"
      :class="`ornate-frame__corner--${corner}`"
      viewBox="0 0 40 40"
      aria-hidden="true"
    >
      <path d="M5 36V13Q5 5 13 5H36" class="ornate-frame__line" />
      <path d="M10 36V16Q10 10 16 10H36" class="ornate-frame__line ornate-frame__line--thin" />
      <rect
        x="1.5"
        y="1.5"
        width="7"
        height="7"
        transform="rotate(45 5 5)"
        class="ornate-frame__gem"
      />
    </svg>
    <slot />
  </div>
</template>

<style scoped>
.ornate-frame {
  position: relative;
  padding: clamp(26px, 5vw, 44px);
  border: 1px solid rgba(230, 196, 119, 0.75);
  border-radius: 6px;
  background:
    radial-gradient(ellipse at 50% 0%, rgba(199, 179, 255, 0.22), transparent 60%),
    linear-gradient(180deg, #24175f, #120a38);
  box-shadow:
    inset 0 0 0 6px rgba(18, 10, 56, 0.9),
    inset 0 0 0 7px rgba(230, 196, 119, 0.35),
    0 24px 70px rgba(2, 1, 12, 0.7);
}

.ornate-frame__corner {
  position: absolute;
  width: 40px;
  height: 40px;
}

.ornate-frame__corner--tl {
  top: -7px;
  left: -7px;
}

.ornate-frame__corner--tr {
  top: -7px;
  right: -7px;
  transform: scaleX(-1);
}

.ornate-frame__corner--bl {
  bottom: -7px;
  left: -7px;
  transform: scaleY(-1);
}

.ornate-frame__corner--br {
  right: -7px;
  bottom: -7px;
  transform: scale(-1);
}

.ornate-frame__line {
  fill: none;
  stroke: var(--gold);
  stroke-width: 1.6;
}

.ornate-frame__line--thin {
  stroke-width: 0.9;
  opacity: 0.6;
}

.ornate-frame__gem {
  fill: var(--gold-light);
}
</style>
