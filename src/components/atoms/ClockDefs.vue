<!-- Shared paint servers for the clock. Rendered once inside the board's <svg>. -->
<template>
  <defs>
    <linearGradient id="gold-frame" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fff4d1" />
      <stop offset="0.4" stop-color="#e6c477" />
      <stop offset="0.75" stop-color="#a07a35" />
      <stop offset="1" stop-color="#5e4318" />
    </linearGradient>
    <linearGradient id="hand-gold" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#fff4d1" />
      <stop offset="0.5" stop-color="#e6c477" />
      <stop offset="1" stop-color="#9a7430" />
    </linearGradient>
    <linearGradient id="hand-silver" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#f6fbff" />
      <stop offset="0.5" stop-color="#aac6e6" />
      <stop offset="1" stop-color="#5a7aa6" />
    </linearGradient>
    <radialGradient id="hub-gold" cx="0.35" cy="0.3" r="0.75">
      <stop offset="0" stop-color="#fff4d1" />
      <stop offset="0.55" stop-color="#d6ae5e" />
      <stop offset="1" stop-color="#6b4b1c" />
    </radialGradient>
    <radialGradient id="rift-face" cx="0.5" cy="0.42" r="0.62">
      <stop offset="0" stop-color="#f4d9ff" stop-opacity="0.55" />
      <stop offset="0.28" stop-color="#8a6be8" />
      <stop offset="0.62" stop-color="#2f1f86" />
      <stop offset="1" stop-color="#130b45" />
    </radialGradient>
    <radialGradient id="rift-aura" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0.78" stop-color="#c7b3ff" stop-opacity="0.45" />
      <stop offset="1" stop-color="#c7b3ff" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="crystal-cyan" x1="0.2" y1="0" x2="0.8" y2="1">
      <stop offset="0" stop-color="#f0feff" />
      <stop offset="0.3" stop-color="#8ff0ff" />
      <stop offset="0.7" stop-color="#2ba6d9" />
      <stop offset="1" stop-color="#123f86" />
    </linearGradient>
    <linearGradient id="crystal-dusk" x1="0.2" y1="0" x2="0.8" y2="1">
      <stop offset="0" stop-color="#9a92da" />
      <stop offset="0.35" stop-color="#4f4799" />
      <stop offset="0.75" stop-color="#261f66" />
      <stop offset="1" stop-color="#120d38" />
    </linearGradient>
    <radialGradient id="glow-cyan">
      <stop offset="0" stop-color="#7eeaff" stop-opacity="0.6" />
      <stop offset="0.5" stop-color="#7eeaff" stop-opacity="0.18" />
      <stop offset="1" stop-color="#7eeaff" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="glow-violet">
      <stop offset="0" stop-color="#e3a8ff" stop-opacity="0.6" />
      <stop offset="1" stop-color="#e3a8ff" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="glow-gold">
      <stop offset="0" stop-color="#fff1c9" stop-opacity="0.85" />
      <stop offset="0.5" stop-color="#e6c477" stop-opacity="0.3" />
      <stop offset="1" stop-color="#e6c477" stop-opacity="0" />
    </radialGradient>
  </defs>
</template>
