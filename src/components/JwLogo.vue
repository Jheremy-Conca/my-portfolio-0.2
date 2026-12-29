<script setup>
import { useId } from 'vue'

// Avatar JW con anillos animados (el mismo diseño de la pantalla de carga
// y del avatar de GitHub). `estrellas` y `cursor` se apagan en tamaños chicos.
defineProps({
  size: { type: [Number, String], default: 48 },
  detalles: { type: Boolean, default: true },
})

const id = useId()
</script>

<template>
  <svg
    class="jw"
    :width="size"
    :height="size"
    viewBox="0 0 320 320"
    aria-hidden="true"
    focusable="false"
  >
    <defs>
      <linearGradient :id="`${id}-g1`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffd75e" />
        <stop offset="1" stop-color="#f97316" />
      </linearGradient>
      <linearGradient :id="`${id}-g2`" x1="1" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#7c3aed" />
        <stop offset="1" stop-color="#22d3ee" />
      </linearGradient>
      <linearGradient :id="`${id}-txt`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffd75e" />
        <stop offset=".5" stop-color="#f97316" />
        <stop offset="1" stop-color="#a855f7" />
      </linearGradient>
      <radialGradient :id="`${id}-fondo`" cx=".5" cy=".4" r=".7">
        <stop offset="0" stop-color="#2a2145" />
        <stop offset="1" stop-color="#120e22" />
      </radialGradient>
    </defs>
    <circle
      class="jw__brillo"
      cx="160"
      cy="160"
      r="140"
      fill="none"
      stroke="#7c3aed"
      stroke-width="10"
      opacity=".4"
    />
    <circle
      class="jw__a1"
      cx="160"
      cy="160"
      r="140"
      fill="none"
      :stroke="`url(#${id}-g1)`"
      stroke-width="7"
      stroke-linecap="round"
      stroke-dasharray="250 190"
    />
    <circle
      class="jw__a2"
      cx="160"
      cy="160"
      r="130"
      fill="none"
      :stroke="`url(#${id}-g2)`"
      stroke-width="5"
      stroke-linecap="round"
      stroke-dasharray="160 248"
    />
    <circle cx="160" cy="160" r="120" :fill="`url(#${id}-fondo)`" />
    <template v-if="detalles">
      <rect
        class="jw__estrella"
        x="104"
        y="88"
        width="4"
        height="4"
        fill="#fff"
      />
      <rect
        class="jw__estrella jw__e2"
        x="214"
        y="102"
        width="4"
        height="4"
        fill="#fff"
      />
      <rect
        class="jw__estrella jw__e3"
        x="200"
        y="226"
        width="3"
        height="3"
        fill="#fff"
      />
    </template>
    <text
      x="160"
      :y="detalles ? 182 : 190"
      font-family="'Courier New',monospace"
      font-weight="900"
      :font-size="detalles ? 78 : 96"
      text-anchor="middle"
      :fill="`url(#${id}-txt)`"
      letter-spacing="4"
    >
      JW
    </text>
    <template v-if="detalles">
      <text
        x="152"
        y="218"
        font-family="'Courier New',monospace"
        font-weight="700"
        font-size="20"
        text-anchor="middle"
        fill="#22d3ee"
      >
        &lt;/dev&gt;
      </text>
      <rect
        class="jw__cursor"
        x="196"
        y="203"
        width="10"
        height="18"
        fill="#22d3ee"
      />
    </template>
  </svg>
</template>

<style scoped>
.jw {
  overflow: visible;
  display: block;
}
.jw__a1,
.jw__a2,
.jw__brillo {
  transform-origin: 160px 160px;
}
.jw__a1 {
  animation: jw-gira 6s linear infinite;
}
.jw__a2 {
  animation: jw-gira 9s linear infinite reverse;
}
.jw__brillo {
  animation: jw-late 3s ease-in-out infinite;
}
.jw__cursor {
  animation: jw-parpadea 1s steps(1) infinite;
}
.jw__estrella {
  animation: jw-titila 2.4s ease-in-out infinite;
}
.jw__e2 {
  animation-delay: 0.8s;
}
.jw__e3 {
  animation-delay: 1.6s;
}
@keyframes jw-gira {
  to {
    transform: rotate(360deg);
  }
}
@keyframes jw-late {
  0%,
  100% {
    opacity: 0.35;
    transform: scale(1);
  }
  50% {
    opacity: 0.8;
    transform: scale(1.03);
  }
}
@keyframes jw-parpadea {
  50% {
    opacity: 0;
  }
}
@keyframes jw-titila {
  0%,
  100% {
    opacity: 0.2;
  }
  50% {
    opacity: 1;
  }
}
@media (prefers-reduced-motion: reduce) {
  .jw * {
    animation: none !important;
  }
}
</style>
