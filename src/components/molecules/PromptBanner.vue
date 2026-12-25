<script setup lang="ts">
import SparkleStar from '@/components/atoms/SparkleStar.vue'

defineProps<{ isVictory?: boolean }>()
</script>

<template>
  <div class="prompt-banner" :class="{ 'prompt-banner--victory': isVictory }">
    <span class="prompt-banner__rule" aria-hidden="true" />
    <SparkleStar :size="16" />
    <p class="prompt-banner__text"><slot /></p>
    <SparkleStar :size="16" />
    <span class="prompt-banner__rule prompt-banner__rule--end" aria-hidden="true" />
  </div>
</template>

<style scoped>
.prompt-banner {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px clamp(28px, 7vw, 72px);
  background: linear-gradient(
    90deg,
    transparent,
    rgba(16, 10, 46, 0.85) 22%,
    rgba(16, 10, 46, 0.85) 78%,
    transparent
  );
  color: var(--gold);
  animation: banner-in 0.5s var(--ease-out);
}

.prompt-banner__rule {
  width: clamp(20px, 7vw, 72px);
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--gold));
}

.prompt-banner__rule--end {
  background: linear-gradient(90deg, var(--gold), transparent);
}

.prompt-banner__text {
  margin: 0;
  font: 600 clamp(1.05rem, 2.4vw, 1.4rem) / 1.2 var(--font-display);
  color: var(--gold-light);
  text-align: center;
  text-shadow: 0 0 14px rgba(230, 196, 119, 0.4);
}

/* Victory: pop in, rules sweep out, sparkles spin, then a slow shimmer across the text. */
.prompt-banner--victory {
  animation: banner-pop 0.7s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.prompt-banner--victory .prompt-banner__rule {
  transform-origin: right;
  animation: rule-grow 0.6s var(--ease-out) 0.2s backwards;
}

.prompt-banner--victory .prompt-banner__rule--end {
  transform-origin: left;
}

.prompt-banner--victory .sparkle-star {
  animation: sparkle-spin 0.9s var(--ease-out) 0.15s backwards;
}

.prompt-banner--victory .prompt-banner__text {
  background: linear-gradient(100deg, var(--gold-light) 40%, #ffffff 50%, var(--gold-light) 60%) 0
    0 / 250% 100%;
  background-clip: text;
  color: transparent;
  text-shadow: none;
  filter: drop-shadow(0 0 10px rgba(230, 196, 119, 0.55));
  animation: shimmer 2.8s ease-in-out 0.6s infinite;
}

@keyframes banner-pop {
  from {
    opacity: 0;
    transform: scale(0.7);
  }
}

@keyframes rule-grow {
  from {
    transform: scaleX(0);
  }
}

@keyframes sparkle-spin {
  from {
    opacity: 0;
    transform: rotate(-180deg) scale(0.2);
  }
}

@keyframes shimmer {
  from {
    background-position: 100% 0;
  }
  60%,
  to {
    background-position: 0 0;
  }
}

@keyframes banner-in {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
}
</style>
