import { createRouter, createWebHashHistory, type RouterHistory } from 'vue-router'

import { CASUAL_DEFAULT_SIZE, dateKey, isDateKey, isSeed, randomSeed } from '@/utils/modes'
import { loadCasual, loadStreak } from '@/utils/progress'
import { MAX_SIZE, MIN_SIZE } from '@/utils/puzzle'

function isCasualSize(value: unknown): boolean {
  const size = Number(value)
  return Number.isInteger(size) && size >= MIN_SIZE && size <= MAX_SIZE
}

/**
 * Hash URLs (#/daily/2026-12-25) work on GitHub Pages without server rewrites.
 * Mode entry points (/casual, /daily, /streak) redirect to the saved session when there is one.
 */
export function createAppRouter(history: RouterHistory = createWebHashHistory()) {
  return createRouter({
    history,
    scrollBehavior: () => ({ top: 0 }),
    routes: [
      { path: '/', name: 'home', component: () => import('@/components/pages/HomePage.vue') },
      {
        path: '/casual',
        redirect: () => {
          const saved = loadCasual()
          const params = saved
            ? { size: saved.size, seed: saved.seed }
            : { size: CASUAL_DEFAULT_SIZE, seed: randomSeed() }
          return { name: 'casual', params }
        },
      },
      {
        path: '/casual/:size/:seed',
        name: 'casual',
        component: () => import('@/components/pages/CasualPage.vue'),
        beforeEnter: (to) =>
          (isCasualSize(to.params.size) && isSeed(String(to.params.seed))) || { path: '/casual' },
        props: (to) => ({ size: Number(to.params.size), seed: String(to.params.seed) }),
      },
      { path: '/daily', redirect: () => ({ name: 'daily', params: { date: dateKey() } }) },
      {
        path: '/daily/:date',
        name: 'daily',
        component: () => import('@/components/pages/DailyPage.vue'),
        beforeEnter: (to) => {
          const date = String(to.params.date)
          return (isDateKey(date) && date <= dateKey()) || { path: '/daily' }
        },
        props: true,
      },
      {
        path: '/streak',
        redirect: () => {
          const saved = loadStreak()
          const seed = saved?.status === 'playing' ? saved.seed : randomSeed()
          return { name: 'streak', params: { seed } }
        },
      },
      {
        path: '/streak/:seed',
        name: 'streak',
        component: () => import('@/components/pages/StreakPage.vue'),
        beforeEnter: (to) => isSeed(String(to.params.seed)) || { path: '/streak' },
        props: true,
      },
      {
        path: '/endless',
        name: 'endless',
        component: () => import('@/components/pages/EndlessPage.vue'),
      },
      {
        path: '/tutorial',
        name: 'tutorial',
        component: () => import('@/components/pages/TutorialPage.vue'),
      },
      // Dev server only: replays the end of a daily challenge (dropped from production builds).
      ...(import.meta.env.DEV
        ? [
            {
              path: '/dev/daily-complete',
              component: () => import('@/dev/DevDailyCompletePage.vue'),
            },
          ]
        : []),
      { path: '/:pathMatch(.*)*', redirect: '/' },
    ],
  })
}
