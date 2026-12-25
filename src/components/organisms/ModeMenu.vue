<script setup lang="ts">
import StableText from '@/components/atoms/StableText.vue'
import ModeCard from '@/components/molecules/ModeCard.vue'
import { useI18n } from '@/composables/useI18n'
import {
  DAILY_SIZES,
  dateKey,
  ENDLESS_PUZZLES_PER_LEVEL,
  endlessSizes,
  formatClock,
  STREAK_SIZES,
} from '@/utils/modes'
import { loadCasual, loadDaily, loadEndless, loadStreak, loadStreakBest } from '@/utils/progress'

const { t } = useI18n()

const dailySolved = loadDaily(dateKey())?.solved.filter(Boolean).length ?? 0
const streak = loadStreak()
const streakSize = streak?.status === 'playing' ? STREAK_SIZES[streak.level] : undefined
const streakBest = loadStreakBest()
const streakBestTime = streakBest.ms === null ? null : formatClock(streakBest.ms)
const casual = loadCasual()
const endless = loadEndless()
const endlessLevel = endless?.level ?? 1
// A path through every crystal means the current puzzle is already sealed.
const endlessSolved = endless
  ? endless.index +
  Number(endless.path.length === endlessSizes(endless.seed, endless.level)[endless.index])
  : 0
</script>

<template>
  <nav :aria-label="t.menu.modes">
    <ul class="mode-menu">
      <li>
        <ModeCard to="/tutorial" icon="book">
          <template #title>
            <StableText is-centered :pick="(m) => m.tutorial.name" />
          </template>
          <StableText is-centered :pick="(m) => m.tutorial.description" />
        </ModeCard>
      </li>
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
        <ModeCard to="/endless" icon="infinity">
          <template #title>
            <StableText is-centered :pick="(m) => m.modes.endless.name" />
          </template>
          <StableText is-centered :pick="(m) => m.modes.endless.description" />
          <template #status>
            <StableText is-centered
              :pick="(m) => m.home.endless(endlessLevel, endlessSolved, ENDLESS_PUZZLES_PER_LEVEL)" />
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
        <ModeCard to="/streak" icon="flame">
          <template #title>
            <StableText is-centered :pick="(m) => m.modes.streak.name" />
          </template>
          <StableText is-centered :pick="(m) => m.modes.streak.description" />
          <template #status>
            <StableText is-centered :pick="(m) =>
              streakSize
                ? m.home.streakRun(streakSize)
                : m.home.streakBest(streakBest.size, streakBestTime)
              " />
          </template>
        </ModeCard>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.mode-menu {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 250px));
  justify-content: center;
  gap: clamp(14px, 2vw, 24px);
  width: 100%;
  margin: 0;
  padding: 0;
  list-style: none;
}

/* Five cards, centered: one row on laptops, then three over two, then two, two and one. */
@media (max-width: 1180px) {
  .mode-menu {
    grid-template-columns: repeat(6, minmax(0, 150px));
  }

  .mode-menu>li {
    grid-column: span 2;
  }

  .mode-menu>li:nth-child(4) {
    grid-column: 2 / span 2;
  }
}

@media (max-width: 900px) {
  .mode-menu {
    grid-template-columns: repeat(4, minmax(0, 170px));
  }

  .mode-menu>li:nth-child(4) {
    grid-column: span 2;
  }

  .mode-menu>li:last-child {
    grid-column: 2 / span 2;
  }
}

@media (max-width: 600px) {
  .mode-menu {
    grid-template-columns: minmax(0, 1fr);
    gap: 10px;
  }

  .mode-menu>li:nth-child(n) {
    grid-column: auto;
  }
}
</style>
