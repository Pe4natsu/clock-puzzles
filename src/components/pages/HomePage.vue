<script setup lang="ts">
import RiftBackdrop from '@/components/atoms/RiftBackdrop.vue'
import StableText from '@/components/atoms/StableText.vue'
import LanguageSwitch from '@/components/molecules/LanguageSwitch.vue'
import LocationTitle from '@/components/molecules/LocationTitle.vue'
import ModeMenu from '@/components/organisms/ModeMenu.vue'
import { pickOrbit } from '@/utils/threeBody'

const appTag = import.meta.env.VITE_APP_TAG ?? 'dev'

const orbit = pickOrbit(Math.random)

// Arriving from the daily challenge ending: fade in from white, once.
const isFromFinale = (window.history.state as { fromFinale?: unknown } | null)?.fromFinale === true
if (isFromFinale) window.history.replaceState({ ...window.history.state, fromFinale: false }, '')
</script>

<template>
  <div class="home-page">
    <RiftBackdrop :orbit="orbit" />
    <header class="home-page__top">
      <LanguageSwitch />
    </header>

    <main class="home-page__main">
      <LocationTitle class="home-page__title">
        <StableText :pick="(m) => m.header.title" />
        <template #subtitle>
          <StableText :pick="(m) => m.home.tagline" />
        </template>
      </LocationTitle>

      <ModeMenu class="home-page__nav" />
    </main>

    <div v-if="isFromFinale" class="home-page__whiteout" aria-hidden="true" />

    <footer class="home-page__credit">
      <span class="stable-tag">{{ appTag }}</span>
      <StableText is-centered :pick="(m) => m.credit" />
    </footer>
  </div>
</template>

<style scoped>
.home-page {
  position: relative;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  gap: 20px;
  min-height: 100dvh;
  padding: clamp(14px, 2.4vw, 28px) max(16px, 3vw);
  isolation: isolate;
}

.home-page__top {
  display: flex;
  justify-content: flex-end;
}

.home-page__main {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: clamp(28px, 6vh, 56px);
}

.home-page__title :deep(h1) {
  font-size: clamp(2rem, 6vw, 3.4rem);
}

.home-page__nav {
  width: 100%;
}

.home-page__whiteout {
  position: fixed;
  inset: 0;
  z-index: 60;
  background: #fff;
  pointer-events: none;
  animation: whiteout 1.2s ease-out 0.15s forwards;
}

@keyframes whiteout {
  to {
    opacity: 0;
    visibility: hidden;
  }
}

.home-page__credit {
  max-width: 60ch;
  margin: 0 auto;
  font-size: 0.8rem;
  color: var(--text-muted);
  text-align: center;
}

.stable-tag {
  display: block;
  margin-bottom: 2px;
  font-weight: 700;
  letter-spacing: 0.04em;
}

@media (max-width: 600px) {
  .home-page {
    gap: 10px;
  }

  .home-page__main {
    gap: 14px;
  }

  .home-page__title :deep(h1) {
    font-size: 1.9rem;
  }

  .home-page__credit {
    font-size: 0.7rem;
  }
}
</style>
