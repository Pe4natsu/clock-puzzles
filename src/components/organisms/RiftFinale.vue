<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

import StableText from '@/components/atoms/StableText.vue'
import PromptBanner from '@/components/molecules/PromptBanner.vue'
import type { FinaleConfig } from '@/utils/finale'
import { type Point, prepareShatter } from '@/utils/shatter'

/** Daily challenge ending: a big banner, the whole screen shatters, then a fade to white. */
const props = defineProps<{ config: FinaleConfig }>()

const emit = defineEmits<{ end: [] }>()

const phase = ref<'waiting' | 'banner' | 'shatter' | 'white'>('waiting')

const timers: number[] = []
let shatter: ReturnType<typeof prepareShatter> | undefined

function at(ms: number, run: () => void) {
  timers.push(window.setTimeout(run, ms))
}

/** Copies the page into shards while the banner is up, so the break itself does not stutter. */
function prepare() {
  const root = document.getElementById('app')
  if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const board = document.querySelector('.clock-board')?.getBoundingClientRect()
  const origin: Point = board
    ? [board.x + board.width / 2, board.y + board.height / 2]
    : [window.innerWidth / 2, window.innerHeight / 2]
  shatter = prepareShatter(root, origin, props.config)
}

onMounted(() => {
  const { bannerDelayMs, bannerHoldMs, crackMs, spreadMs, fadeMs, whiteHoldMs } = props.config
  const shatterAt = bannerDelayMs + bannerHoldMs
  const whiteAt = shatterAt + crackMs + spreadMs
  at(bannerDelayMs, () => (phase.value = 'banner'))
  // Once the banner is rendered, so the copies include it.
  at(bannerDelayMs + Math.min(150, bannerHoldMs), prepare)
  at(shatterAt, () => {
    phase.value = 'shatter'
    shatter?.start()
  })
  at(whiteAt, () => (phase.value = 'white'))
  at(whiteAt + fadeMs + whiteHoldMs, () => emit('end'))
})

onBeforeUnmount(() => {
  timers.forEach((id) => window.clearTimeout(id))
  shatter?.restore()
})
</script>

<template>
  <div v-if="phase !== 'waiting'" class="rift-finale">
    <PromptBanner is-victory class="rift-finale__banner">
      <StableText is-centered :pick="(m) => m.daily.complete" />
    </PromptBanner>
  </div>
  <Teleport to="body">
    <div
      class="rift-finale__white"
      :class="{ 'is-on': phase === 'white' }"
      :style="{ transitionDuration: `${config.fadeMs}ms` }"
      aria-hidden="true"
    />
  </Teleport>
</template>

<style scoped>
.rift-finale {
  position: fixed;
  inset: 0;
  z-index: 40;
  display: grid;
  place-items: center;
  pointer-events: none;
  background: radial-gradient(ellipse at center, rgba(10, 6, 32, 0.6), transparent 70%);
  animation: finale-dim 0.6s ease-out both;
}

.rift-finale__banner {
  width: min(100%, 1040px);
  padding-block: clamp(14px, 3vh, 28px);
}

.rift-finale__banner :deep(.prompt-banner__text) {
  font-size: clamp(1.7rem, 5.4vw, 3.4rem);
}

.rift-finale__banner :deep(.prompt-banner__rule) {
  width: clamp(30px, 10vw, 150px);
}

.rift-finale__banner :deep(.sparkle-star) {
  width: 30px;
  height: 30px;
}

.rift-finale__white {
  position: fixed;
  inset: 0;
  z-index: 60;
  background: #fff;
  opacity: 0;
  pointer-events: none;
  transition-property: opacity;
  transition-timing-function: ease-in;
}

.rift-finale__white.is-on {
  opacity: 1;
  pointer-events: auto;
}

@keyframes finale-dim {
  from {
    opacity: 0;
  }
}
</style>
