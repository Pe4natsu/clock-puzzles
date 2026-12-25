<script setup lang="ts">
import { onBeforeUnmount, onMounted, useTemplateRef, watch } from 'vue'

import { ORBITS, type OrbitTrack, SAMPLES_PER_UNIT, simulateOrbit } from '@/utils/threeBody'

const props = defineProps<{ orbit: number }>()

const BODY_COLORS = ['255, 150, 70', '168, 178, 255', '255, 238, 205'] as const
const SECONDS_PER_UNIT = 4
const TRAIL_SAMPLES = Math.round(2.6 * SAMPLES_PER_UNIT)
const TRAIL_BANDS = 18

const canvas = useTemplateRef<HTMLCanvasElement>('canvas')
let track: OrbitTrack = simulateOrbit(ORBITS[props.orbit] ?? ORBITS[0]!)
let startedAt = performance.now()
let frameId = 0
let scale = 1
let centerX = 0
let centerY = 0
let isUpright = false
let pixelRatio = 1
const isReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

function point(index: number, body: number): [number, number] {
  const i = (((index % track.count) + track.count) % track.count) * 6 + body * 2
  const x = track.frames[i]! * scale
  const y = track.frames[i + 1]! * scale
  return isUpright ? [centerX + y, centerY + x] : [centerX + x, centerY - y]
}

function layout() {
  const el = canvas.value
  if (!el) return
  pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
  el.width = Math.round(el.clientWidth * pixelRatio)
  el.height = Math.round(el.clientHeight * pixelRatio)
  // Orbits are centred on the origin. Lay the long axis along the screen's long side and
  // let the short axis overflow a little so the bodies spend less time behind the clock.
  isUpright = el.height > el.width
  const { minX, maxX, minY, maxY } = track.bounds
  const [long, short] = isUpright ? [el.height, el.width] : [el.width, el.height]
  scale = Math.min((long * 0.94) / (maxX - minX), (short * 1.25) / (maxY - minY))
  centerX = el.width / 2
  centerY = el.height / 2
}

function drawBody(ctx: CanvasRenderingContext2D, head: number, body: number) {
  const color = BODY_COLORS[body]!
  const base = Math.floor(head)
  const band = TRAIL_SAMPLES / TRAIL_BANDS
  // Butt caps: round caps overlap where trail bands meet and add up to bright dots.
  ctx.lineCap = 'butt'
  ctx.lineJoin = 'round'
  for (let k = 0; k < TRAIL_BANDS; k++) {
    const fade = ((k + 1) / TRAIL_BANDS) ** 1.6
    ctx.beginPath()
    const from = base - TRAIL_SAMPLES + Math.floor(k * band)
    for (let i = from; i <= Math.min(base, from + Math.ceil(band)); i++)
      ctx.lineTo(...point(i, body))
    ctx.strokeStyle = `rgba(${color}, ${0.2 * fade})`
    ctx.lineWidth = 7 * pixelRatio
    ctx.stroke()
    ctx.strokeStyle = `rgba(${color}, ${0.9 * fade})`
    ctx.lineWidth = 1.8 * pixelRatio
    ctx.stroke()
  }

  const [ax, ay] = point(base, body)
  const [bx, by] = point(base + 1, body)
  const f = head - base
  const x = ax + (bx - ax) * f
  const y = ay + (by - ay) * f
  const radius = 34 * pixelRatio
  const glow = ctx.createRadialGradient(x, y, 0, x, y, radius)
  glow.addColorStop(0, 'rgba(255, 255, 255, 1)')
  glow.addColorStop(0.1, `rgba(${color}, 1)`)
  glow.addColorStop(0.24, `rgba(${color}, 0.45)`)
  glow.addColorStop(1, `rgba(${color}, 0)`)
  ctx.fillStyle = glow
  ctx.beginPath()
  ctx.arc(x, y, radius, 0, Math.PI * 2)
  ctx.fill()
}

function draw(now: number) {
  const ctx = canvas.value?.getContext('2d')
  if (!ctx) return
  const elapsed = isReducedMotion ? track.count * 0.3 : (now - startedAt) / 1000
  const head = isReducedMotion ? elapsed : (elapsed / SECONDS_PER_UNIT) * SAMPLES_PER_UNIT
  ctx.globalCompositeOperation = 'source-over'
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)
  ctx.globalCompositeOperation = 'lighter'
  for (let b = 0; b < 3; b++) drawBody(ctx, head, b)
  if (!isReducedMotion) frameId = requestAnimationFrame(draw)
}

function handleResize() {
  layout()
  if (isReducedMotion) draw(performance.now())
}

watch(
  () => props.orbit,
  (next) => {
    track = simulateOrbit(ORBITS[next] ?? ORBITS[0]!)
    startedAt = performance.now()
    handleResize()
  },
)

onMounted(() => {
  window.addEventListener('resize', handleResize)
  layout()
  frameId = requestAnimationFrame(draw)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
  cancelAnimationFrame(frameId)
})
</script>

<template>
  <canvas ref="canvas" class="orbit-canvas" />
</template>

<style scoped>
.orbit-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
</style>
