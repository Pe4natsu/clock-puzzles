<script setup lang="ts">
import { ref, useId } from 'vue'

import type { FinaleConfig } from '@/utils/finale'

/** Dev-only settings for the daily finale preview. */
export interface DevFinaleConfig extends FinaleConfig {
  /** Wait before the preview plays the last move. */
  moveDelayMs: number
}

type NumberKey = Exclude<keyof DevFinaleConfig, 'isReturningHome'>

const emit = defineEmits<{ replay: []; reset: [] }>()

const config = defineModel<DevFinaleConfig>({ required: true })

const FIELDS: { key: NumberKey; label: string; min: number; max: number; step: number }[] = [
  { key: 'moveDelayMs', label: 'Last move delay', min: 0, max: 5000, step: 100 },
  { key: 'bannerDelayMs', label: 'Big banner delay', min: 0, max: 5000, step: 100 },
  { key: 'bannerHoldMs', label: 'Big banner hold', min: 0, max: 10000, step: 100 },
  { key: 'crackMs', label: 'Cracks', min: 0, max: 3000, step: 50 },
  { key: 'spreadMs', label: 'Break spread', min: 0, max: 4000, step: 50 },
  { key: 'fallMs', label: 'Shard fall', min: 100, max: 5000, step: 50 },
  { key: 'fadeMs', label: 'Fade to white', min: 0, max: 4000, step: 50 },
  { key: 'whiteHoldMs', label: 'White hold', min: 0, max: 3000, step: 50 },
  { key: 'rays', label: 'Rays (shards around)', min: 3, max: 24, step: 1 },
  { key: 'rings', label: 'Rings (shards outward)', min: 1, max: 6, step: 1 },
]

const id = useId()
const isCopied = ref(false)

function handleNumber(key: NumberKey, event: Event) {
  const value = Number((event.target as HTMLInputElement).value)
  if (Number.isFinite(value)) config.value = { ...config.value, [key]: value }
}

function handleReturnHome(event: Event) {
  config.value = { ...config.value, isReturningHome: (event.target as HTMLInputElement).checked }
}

/** Copies the finale settings, ready to paste over FINALE_DEFAULTS. */
async function handleCopy() {
  const finale = Object.fromEntries(
    Object.entries(config.value).filter(([key]) => key !== 'moveDelayMs'),
  )
  try {
    await navigator.clipboard.writeText(JSON.stringify(finale, null, 2))
    isCopied.value = true
    window.setTimeout(() => (isCopied.value = false), 1500)
  } catch {
    console.warn('Clipboard unavailable', finale)
  }
}
</script>

<template>
  <Teleport to="body">
    <aside class="dev-finale" aria-label="Finale settings">
      <details open>
        <summary>Daily finale (dev)</summary>
        <div class="dev-finale__fields">
          <label
            v-for="field in FIELDS"
            :key="field.key"
            :for="`${id}-${field.key}`"
            class="dev-finale__field"
          >
            <span>{{ field.label }}</span>
            <input
              :id="`${id}-${field.key}`"
              type="number"
              :min="field.min"
              :max="field.max"
              :step="field.step"
              :value="config[field.key]"
              @change="handleNumber(field.key, $event)"
            />
          </label>
          <label :for="`${id}-home`" class="dev-finale__field dev-finale__field--check">
            <input
              :id="`${id}-home`"
              type="checkbox"
              :checked="config.isReturningHome"
              @change="handleReturnHome"
            />
            <span>Go to main menu at the end</span>
          </label>
        </div>
        <p class="dev-finale__hint">
          Times in ms, applied on Replay. Copy, then paste over FINALE_DEFAULTS in
          src/utils/finale.ts.
        </p>
        <div class="dev-finale__buttons">
          <button type="button" @click="emit('replay')">Replay</button>
          <button type="button" @click="emit('reset')">Defaults</button>
          <button type="button" @click="handleCopy">{{ isCopied ? 'Copied' : 'Copy' }}</button>
        </div>
      </details>
    </aside>
  </Teleport>
</template>

<style scoped>
.dev-finale {
  position: fixed;
  top: 120px;
  left: 12px;
  z-index: 70;
  width: 240px;
  max-height: calc(100dvh - 140px);
  overflow: auto;
  padding: 10px 12px;
  border: 1px dashed #7ff0a8;
  border-radius: 10px;
  background: rgba(10, 6, 32, 0.92);
  color: #d8ffe6;
  font: 600 0.8rem/1.3 var(--font-body);
}

.dev-finale summary {
  color: #7ff0a8;
  font-weight: 800;
  cursor: pointer;
}

.dev-finale__fields {
  display: grid;
  gap: 6px;
  margin-top: 10px;
}

.dev-finale__field {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.dev-finale__field input[type='number'] {
  width: 74px;
  padding: 3px 6px;
  border: 1px solid rgba(127, 240, 168, 0.4);
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.06);
  color: inherit;
  font: inherit;
  text-align: right;
}

.dev-finale__field--check {
  justify-content: flex-start;
  margin-top: 4px;
}

.dev-finale__hint {
  margin: 10px 0;
  color: rgba(216, 255, 230, 0.65);
  font-size: 0.72rem;
}

.dev-finale__buttons {
  display: flex;
  gap: 6px;
}

.dev-finale__buttons button {
  flex: 1;
  padding: 6px 4px;
  border: 1px solid #7ff0a8;
  border-radius: 6px;
  background: rgba(127, 240, 168, 0.12);
  color: #7ff0a8;
  font: inherit;
  cursor: pointer;
}

.dev-finale__buttons button:hover {
  background: rgba(127, 240, 168, 0.25);
}
</style>
