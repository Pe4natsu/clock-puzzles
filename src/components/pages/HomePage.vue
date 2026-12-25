<script setup lang="ts">
import RiftBackdrop from '@/components/atoms/RiftBackdrop.vue'
import StableText from '@/components/atoms/StableText.vue'
import LanguageSwitch from '@/components/molecules/LanguageSwitch.vue'
import LocationTitle from '@/components/molecules/LocationTitle.vue'
import ModeCard from '@/components/molecules/ModeCard.vue'
import { useI18n } from '@/composables/useI18n'
import { DAILY_SIZES, dateKey, STREAK_SIZES } from '@/utils/modes'
import { loadCasual, loadDaily, loadStreak, loadStreakBest } from '@/utils/progress'
import { pickOrbit } from '@/utils/threeBody'

const { t } = useI18n()

const orbit = pickOrbit(Math.random)

const dailySolved = loadDaily(dateKey())?.solved.filter(Boolean).length ?? 0
const streak = loadStreak()
const streakSize = streak?.status === 'playing' ? STREAK_SIZES[streak.level] : undefined
const streakBest = loadStreakBest()
const casual = loadCasual()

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
        <template #subtitle><StableText :pick="(m) => m.home.tagline" /></template>
      </LocationTitle>

      <nav class="home-page__nav" :aria-label="t.menu.modes">
        <ul class="home-page__modes">
          <li>
            <ModeCard to="/daily" icon="calendar" :is-done="dailySolved === DAILY_SIZES.length">
              <template #title>
                <StableText is-centered :pick="(m) => m.modes.daily.name" />
              </template>
              <StableText is-centered :pick="(m) => m.modes.daily.description" />
              <template #status>
                <StableText :pick="(m) => m.home.daily(dailySolved, DAILY_SIZES.length)" />
              </template>
            </ModeCard>
          </li>
          <li>
            <ModeCard to="/streak" icon="flame">
              <template #title>
                <StableText is-centered :pick="(m) => m.modes.streak.name" />
              </template>
              <StableText is-centered :pick="(m) => m.modes.streak.description" />
              <template #status>
                <StableText
                  is-centered
                  :pick="
                    (m) =>
                      streakSize ? m.home.streakRun(streakSize) : m.home.streakBest(streakBest)
                  "
                />
              </template>
            </ModeCard>
          </li>
          <li>
            <ModeCard to="/casual" icon="hourglass">
              <template #title>
                <StableText is-centered :pick="(m) => m.modes.casual.name" />
              </template>
              <StableText is-centered :pick="(m) => m.modes.casual.description" />
              <template v-if="casual" #status>
                <StableText is-centered :pick="(m) => m.home.casual(casual?.size ?? 0)" />
              </template>
            </ModeCard>
          </li>
          <li>
            <ModeCard to="/tutorial" icon="book">
              <template #title>
                <StableText is-centered :pick="(m) => m.tutorial.name" />
              </template>
              <StableText is-centered :pick="(m) => m.tutorial.description" />
            </ModeCard>
          </li>
        </ul>
      </nav>
    </main>

    <div v-if="isFromFinale" class="home-page__whiteout" aria-hidden="true" />

    <footer class="home-page__credit">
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

.home-page__modes {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 270px));
  justify-content: center;
  gap: clamp(14px, 2.4vw, 26px);
  width: 100%;
  margin: 0;
  padding: 0;
  list-style: none;
}

/* Four cards: one row when wide, two by two when narrower, never an orphan. */
@media (max-width: 1100px) {
  .home-page__modes {
    grid-template-columns: repeat(2, minmax(0, 340px));
  }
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

  .home-page__modes {
    grid-template-columns: minmax(0, 1fr);
    gap: 10px;
  }

  .home-page__credit {
    font-size: 0.7rem;
  }
}
</style>
