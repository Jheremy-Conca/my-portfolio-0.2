<template>
  <svg class="sky" viewBox="0 0 200 200" role="img" :aria-label="period">
    <defs>
      <clipPath id="sky-circle"><circle cx="100" cy="100" r="100" /></clipPath>
      <linearGradient id="sky-bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" :stop-color="pal.top" />
        <stop offset="100%" :stop-color="pal.bottom" />
      </linearGradient>
      <radialGradient id="sky-glow">
        <stop offset="0%" :stop-color="pal.glow" stop-opacity="0.9" />
        <stop offset="100%" :stop-color="pal.glow" stop-opacity="0" />
      </radialGradient>
    </defs>

    <g clip-path="url(#sky-circle)">
      <rect width="200" height="200" fill="url(#sky-bg)" />

      <!-- Estrellas -->
      <g v-if="pal.stars" class="sky__stars">
        <circle
          v-for="(s, i) in stars"
          :key="i"
          :cx="s.x"
          :cy="s.y"
          :r="s.r"
          fill="#fff"
          :style="{ animationDelay: `${s.d}s` }"
        />
      </g>

      <!-- Sol o luna -->
      <circle :cx="astro.x" :cy="astro.y" r="46" fill="url(#sky-glow)" />
      <g v-if="pal.moon" class="sky__astro">
        <mask id="sky-moon-cut">
          <circle :cx="astro.x" :cy="astro.y" r="15" fill="#fff" />
          <circle :cx="astro.x + 8" :cy="astro.y - 6" r="13" fill="#000" />
        </mask>
        <circle
          :cx="astro.x"
          :cy="astro.y"
          r="15"
          fill="#f1f5f9"
          mask="url(#sky-moon-cut)"
        />
      </g>
      <circle
        v-else
        class="sky__astro"
        :cx="astro.x"
        :cy="astro.y"
        r="16"
        :fill="pal.sun"
      />

      <!-- Nubes que pasan -->
      <g class="sky__cloud sky__cloud--a" :opacity="pal.cloud">
        <ellipse cx="40" cy="62" rx="22" ry="8" fill="#fff" />
        <ellipse cx="52" cy="56" rx="14" ry="9" fill="#fff" />
      </g>
      <g class="sky__cloud sky__cloud--b" :opacity="pal.cloud * 0.8">
        <ellipse cx="150" cy="44" rx="18" ry="6" fill="#fff" />
        <ellipse cx="158" cy="40" rx="10" ry="7" fill="#fff" />
      </g>

      <!-- Cerros de Lima, en capas -->
      <path
        d="M0 128 L26 112 L48 120 L78 98 L104 116 L130 102 L160 118 L184 106 L200 114 V200 H0z"
        :fill="pal.hill1"
      />
      <path
        d="M0 146 L30 132 L60 142 L92 126 L124 140 L150 130 L178 142 L200 134 V200 H0z"
        :fill="pal.hill2"
      />
      <path
        d="M0 168 C40 154 70 160 100 156 C130 152 160 160 200 154 V200 H0z"
        :fill="pal.hill3"
      />

      <!-- Luces de la ciudad de noche -->
      <g v-if="pal.lights" class="sky__lights">
        <circle
          v-for="(l, i) in lights"
          :key="i"
          :cx="l.x"
          :cy="l.y"
          r="1.3"
          fill="#fde68a"
          :style="{ animationDelay: `${l.d}s` }"
        />
      </g>
    </g>

    <circle
      cx="100"
      cy="100"
      r="98.5"
      fill="none"
      stroke="rgba(255,255,255,0.55)"
      stroke-width="3"
    />
  </svg>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  // madrugada | amanecer | manana | mediodia | tarde | anochecer | noche
  period: { type: String, default: 'manana' },
})

const PALETAS = {
  madrugada: {
    top: '#0b1026', bottom: '#2a2f5a', glow: '#a5b4fc', sun: '#fff',
    moon: true, stars: true, lights: true, cloud: 0.15,
    hill1: '#2b2d52', hill2: '#1f2142', hill3: '#151632',
  },
  amanecer: {
    top: '#3b5b9a', bottom: '#fca37a', glow: '#fed7aa', sun: '#fdba74',
    cloud: 0.7, hill1: '#7c5a6e', hill2: '#5b4258', hill3: '#3d2c40',
  },
  manana: {
    top: '#4fa3e0', bottom: '#cde9f8', glow: '#fff7c2', sun: '#fde68a',
    cloud: 0.95, hill1: '#b9a27e', hill2: '#9c845f', hill3: '#7d6a4b',
  },
  mediodia: {
    top: '#2b8fe0', bottom: '#a9dbf7', glow: '#fffbe6', sun: '#fef3c7',
    cloud: 0.95, hill1: '#c2a878', hill2: '#a68a5c', hill3: '#866f49',
  },
  tarde: {
    top: '#4b8fd0', bottom: '#f6d39b', glow: '#fde68a', sun: '#fcd34d',
    cloud: 0.85, hill1: '#b58a5f', hill2: '#946c48', hill3: '#6f5136',
  },
  anochecer: {
    top: '#3b2a63', bottom: '#f08a5d', glow: '#fb923c', sun: '#fb923c',
    stars: true, cloud: 0.55, hill1: '#6b3f5a', hill2: '#4c2c45', hill3: '#2f1c30',
  },
  noche: {
    top: '#060a1f', bottom: '#1b2350', glow: '#c7d2fe', sun: '#fff',
    moon: true, stars: true, lights: true, cloud: 0.12,
    hill1: '#1d2148', hill2: '#151839', hill3: '#0d0f28',
  },
}

const pal = computed(() => PALETAS[props.period] ?? PALETAS.manana)

// Altura del sol o la luna según el momento del día
const POSICIONES = {
  madrugada: { x: 140, y: 58 },
  amanecer: { x: 46, y: 104 },
  manana: { x: 70, y: 58 },
  mediodia: { x: 100, y: 44 },
  tarde: { x: 136, y: 64 },
  anochecer: { x: 156, y: 108 },
  noche: { x: 66, y: 54 },
}
const astro = computed(() => POSICIONES[props.period] ?? POSICIONES.manana)

const stars = [
  { x: 28, y: 40, r: 1.2, d: 0 }, { x: 60, y: 22, r: 0.9, d: 0.6 },
  { x: 92, y: 34, r: 1.1, d: 1.1 }, { x: 118, y: 18, r: 0.8, d: 0.3 },
  { x: 166, y: 32, r: 1.2, d: 1.6 }, { x: 178, y: 70, r: 0.9, d: 0.9 },
  { x: 40, y: 84, r: 0.8, d: 2 }, { x: 108, y: 76, r: 1, d: 1.4 },
  { x: 150, y: 86, r: 0.8, d: 0.2 }, { x: 18, y: 70, r: 0.9, d: 1.8 },
]

const lights = [
  { x: 24, y: 172, d: 0 }, { x: 40, y: 178, d: 0.8 }, { x: 58, y: 170, d: 1.5 },
  { x: 76, y: 182, d: 0.4 }, { x: 96, y: 174, d: 1.1 }, { x: 116, y: 184, d: 1.9 },
  { x: 134, y: 172, d: 0.6 }, { x: 152, y: 180, d: 1.3 }, { x: 170, y: 170, d: 0.2 },
  { x: 86, y: 190, d: 1.7 }, { x: 128, y: 192, d: 0.9 }, { x: 50, y: 188, d: 2.2 },
]
</script>

<style scoped>
.sky {
  width: 100%;
  height: 100%;
  display: block;
  border-radius: 50%;
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.35);
}

.sky__stars circle,
.sky__lights circle {
  animation: titilar 2.6s ease-in-out infinite;
}

.sky__astro {
  animation: brillar 5s ease-in-out infinite;
}

.sky__cloud {
  animation: pasar 22s linear infinite;
}

.sky__cloud--b {
  animation-duration: 30s;
  animation-delay: -12s;
}

@keyframes titilar {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.25;
  }
}

@keyframes brillar {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.85;
  }
}

@keyframes pasar {
  from {
    transform: translateX(-90px);
  }
  to {
    transform: translateX(220px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .sky * {
    animation: none !important;
  }
}
</style>
