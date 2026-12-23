<template>
  <svg
    class="wi"
    :class="`wi--${kind}`"
    viewBox="0 0 64 64"
    role="img"
    :aria-label="kind"
  >
    <defs>
      <radialGradient id="wi-sol" cx="40%" cy="35%" r="70%">
        <stop offset="0%" stop-color="#fff7c2" />
        <stop offset="55%" stop-color="#fcd34d" />
        <stop offset="100%" stop-color="#f59e0b" />
      </radialGradient>
      <radialGradient id="wi-luna" cx="35%" cy="30%" r="80%">
        <stop offset="0%" stop-color="#ffffff" />
        <stop offset="100%" stop-color="#c7d2fe" />
      </radialGradient>
      <linearGradient id="wi-nube" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#ffffff" />
        <stop offset="100%" stop-color="#dbe4f0" />
      </linearGradient>
      <linearGradient id="wi-nube-osc" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#cbd5e1" />
        <stop offset="100%" stop-color="#8391a7" />
      </linearGradient>
    </defs>

    <!-- Sol -->
    <g v-if="showSun" class="wi__sun" :transform="sunShift">
      <g class="wi__rays">
        <rect
          v-for="i in 8"
          :key="i"
          x="30.5"
          y="4"
          width="3"
          height="8"
          rx="1.5"
          fill="#fbbf24"
          :transform="`rotate(${i * 45} 32 32)`"
        />
      </g>
      <circle cx="32" cy="32" r="13" fill="url(#wi-sol)" />
    </g>

    <!-- Luna -->
    <g v-if="showMoon" class="wi__moon" :transform="sunShift">
      <path
        d="M40 14a18 18 0 1 0 12 30A16 16 0 0 1 40 14z"
        fill="url(#wi-luna)"
      />
      <circle class="wi__star" cx="16" cy="14" r="1.6" fill="#fff" />
      <circle
        class="wi__star wi__star--2"
        cx="54"
        cy="12"
        r="1.2"
        fill="#fff"
      />
    </g>

    <!-- Nube -->
    <g v-if="showCloud" class="wi__cloud">
      <path
        d="M20 50h26a10 10 0 0 0 1-20 14 14 0 0 0-27-2A11 11 0 0 0 20 50z"
        :fill="darkCloud ? 'url(#wi-nube-osc)' : 'url(#wi-nube)'"
      />
    </g>

    <!-- Lluvia -->
    <g v-if="kind === 'rain'" class="wi__rain">
      <line x1="24" y1="54" x2="21" y2="61" />
      <line x1="33" y1="54" x2="30" y2="61" />
      <line x1="42" y1="54" x2="39" y2="61" />
    </g>

    <!-- Tormenta -->
    <path
      v-if="kind === 'storm'"
      class="wi__bolt"
      d="M34 50l-7 9h6l-3 7 9-11h-6l3-5z"
      fill="#facc15"
    />

    <!-- Neblina -->
    <g v-if="kind === 'fog'" class="wi__fog">
      <line x1="14" y1="54" x2="44" y2="54" />
      <line x1="22" y1="60" x2="52" y2="60" />
    </g>

    <!-- Cargando -->
    <circle
      v-if="kind === 'loading'"
      class="wi__loading"
      cx="32"
      cy="32"
      r="14"
    />
  </svg>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  // sun | moon | partly-day | partly-night | cloud | rain | storm | fog | loading
  kind: { type: String, default: 'loading' },
})

const showSun = computed(() => ['sun', 'partly-day'].includes(props.kind))
const showMoon = computed(() => ['moon', 'partly-night'].includes(props.kind))
const showCloud = computed(() =>
  ['partly-day', 'partly-night', 'cloud', 'rain', 'storm', 'fog'].includes(
    props.kind,
  ),
)
const darkCloud = computed(() => ['rain', 'storm'].includes(props.kind))

// Con nube delante, el sol o la luna se van arriba a la izquierda y más chicos
const sunShift = computed(() =>
  props.kind.startsWith('partly')
    ? 'translate(-6 -8) scale(0.82)'
    : undefined,
)
</script>

<style scoped>
.wi {
  width: 100%;
  height: 100%;
  overflow: visible;
  filter: drop-shadow(0 8px 14px rgba(0, 0, 0, 0.28));
}

.wi__rays {
  transform-origin: 32px 32px;
  animation: girar 18s linear infinite;
}

.wi__sun {
  transform-box: fill-box;
}

.wi__moon {
  animation: flotar 5s ease-in-out infinite;
}

.wi__star {
  animation: titilar 2.4s ease-in-out infinite;
}

.wi__star--2 {
  animation-delay: 1.2s;
}

.wi__cloud {
  animation: flotar 4s ease-in-out infinite;
}

.wi__rain line {
  stroke: #7dd3fc;
  stroke-width: 2.6;
  stroke-linecap: round;
  animation: llover 1s linear infinite;
}

.wi__rain line:nth-child(2) {
  animation-delay: 0.33s;
}

.wi__rain line:nth-child(3) {
  animation-delay: 0.66s;
}

.wi__bolt {
  animation: rayo 2.2s ease-in-out infinite;
}

.wi__fog line {
  stroke: rgba(255, 255, 255, 0.85);
  stroke-width: 3;
  stroke-linecap: round;
  animation: deslizar 3s ease-in-out infinite alternate;
}

.wi__loading {
  fill: none;
  stroke: rgba(255, 255, 255, 0.7);
  stroke-width: 3;
  stroke-dasharray: 60 30;
  transform-origin: 32px 32px;
  animation: girar 1s linear infinite;
}

@keyframes girar {
  to {
    transform: rotate(360deg);
  }
}

@keyframes flotar {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-3px);
  }
}

@keyframes titilar {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.2;
  }
}

@keyframes llover {
  0% {
    transform: translateY(-4px);
    opacity: 0;
  }
  30% {
    opacity: 1;
  }
  100% {
    transform: translateY(6px);
    opacity: 0;
  }
}

@keyframes rayo {
  0%,
  70%,
  100% {
    opacity: 1;
  }
  75%,
  85% {
    opacity: 0.2;
  }
}

@keyframes deslizar {
  to {
    transform: translateX(-6px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .wi * {
    animation: none !important;
  }
}
</style>
