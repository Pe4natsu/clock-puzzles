<script setup lang="ts">
import { useTemplateRef, watch } from 'vue'

import BaseButton from '@/components/atoms/BaseButton.vue'
import OrnateFrame from '@/components/atoms/OrnateFrame.vue'
import SparkleStar from '@/components/atoms/SparkleStar.vue'
import StableText from '@/components/atoms/StableText.vue'

const open = defineModel<boolean>('open', { required: true })

const dialog = useTemplateRef<HTMLDialogElement>('dialog')

watch(open, (isOpen) => {
  const el = dialog.value
  if (!el) return
  if (isOpen && !el.open) el.showModal()
  if (!isOpen && el.open) el.close()
})

function handleClose() {
  open.value = false
}
</script>

<template>
  <dialog ref="dialog" class="rules-dialog" aria-labelledby="rules-title" @close="handleClose">
    <OrnateFrame>
      <h2 id="rules-title" class="rules-dialog__title">
        <SparkleStar :size="16" />
        <StableText :pick="(m) => m.rules.title" />
        <SparkleStar :size="16" />
      </h2>
      <ol class="rules-dialog__list">
        <li><StableText :pick="(m) => m.rules.pick" /></li>
        <li>
          <StableText v-slot="{ value: h }" :pick="(m) => m.rules.hands"
            >{{ h.lead }}<em class="rules-dialog__cw">{{ h.gold }}</em
            >{{ h.clockwise }}<em class="rules-dialog__ccw">{{ h.silver }}</em
            >{{ h.counterClockwise }}</StableText
          >
        </li>
        <li><StableText :pick="(m) => m.rules.next" /></li>
        <li><StableText :pick="(m) => m.rules.empty" /></li>
        <li><StableText :pick="(m) => m.rules.goal" /></li>
      </ol>
      <div class="rules-dialog__actions">
        <BaseButton @click="open = false"><StableText :pick="(m) => m.rules.close" /></BaseButton>
      </div>
    </OrnateFrame>
  </dialog>
</template>

<style scoped>
.rules-dialog {
  width: min(580px, calc(100vw - 32px));
  max-width: none;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--text);
  overflow: visible;
}

.rules-dialog::backdrop {
  background: rgba(6, 3, 22, 0.72);
  backdrop-filter: blur(3px);
}

.rules-dialog__title {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin: 0 0 var(--space-4);
  text-align: center;
  font: 700 clamp(1.5rem, 4vw, 2rem) / 1.1 var(--font-display);
  color: var(--gold);
}

.rules-dialog__list {
  margin: 0;
  padding-left: 1.3rem;
  font-size: 1.05rem;
  line-height: 1.6;
}

.rules-dialog__list li + li {
  margin-top: var(--space-2);
}

.rules-dialog__list li::marker {
  font-family: var(--font-display);
  color: var(--gold);
}

.rules-dialog__list em {
  font-style: normal;
  font-weight: 800;
}

.rules-dialog__cw {
  color: var(--gold);
}

.rules-dialog__ccw {
  color: #c4dcf6;
}

.rules-dialog__actions {
  display: flex;
  justify-content: center;
  margin-top: var(--space-5);
}
</style>
