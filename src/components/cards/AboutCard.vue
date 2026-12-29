<template>
  <BaseCard class="about-card">
    <div class="text-container">
      <h1>{{ titulo }}</h1>
      <p>{{ descripcion }}</p>
    </div>

    <div class="image-container">
      <div class="retrato">
        <!-- Anillos del avatar JW alrededor de la cabeza: giran detrás del
             retrato, así que la parte de abajo se esconde tras los hombros -->
        <svg
          class="arco"
          viewBox="0 0 760 734"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <linearGradient id="about-g1" x1="0" y1="0" x2="1" y2="1">
              <stop class="g1-a" offset="0" />
              <stop class="g1-b" offset="1" />
            </linearGradient>
            <linearGradient id="about-g2" x1="1" y1="0" x2="0" y2="1">
              <stop class="g2-a" offset="0" />
              <stop class="g2-b" offset="1" />
            </linearGradient>
            <!-- Los anillos giran y se esconden al bajar a los hombros -->
            <linearGradient id="about-mitad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="#fff" />
              <stop offset="0.93" stop-color="#fff" />
              <stop offset="1" stop-color="#fff" stop-opacity="0" />
            </linearGradient>
            <mask
              id="about-mascara"
              maskUnits="userSpaceOnUse"
              x="-20"
              y="-40"
              width="800"
              height="900"
            >
              <rect
                x="-20"
                y="-40"
                width="800"
                height="900"
                fill="url(#about-mitad)"
              />
            </mask>
          </defs>
          <g mask="url(#about-mascara)">
            <circle
              class="arco__base"
              cx="382"
              cy="384"
              r="378"
              fill="none"
              stroke="var(--anillo-base)"
              stroke-width="18"
            />
            <circle
              class="arco__a1"
              cx="382"
              cy="384"
              r="378"
              fill="none"
              stroke="url(#about-g1)"
              stroke-width="15"
              stroke-linecap="round"
              stroke-dasharray="770 1605"
            />
            <circle
              class="arco__a2"
              cx="382"
              cy="384"
              r="356"
              fill="none"
              stroke="url(#about-g2)"
              stroke-width="11"
              stroke-linecap="round"
              stroke-dasharray="490 880 270 597"
            />
          </g>
        </svg>
        <img
          :src="retrato"
          alt="Retrato ilustrado de Jheremy Conca"
          width="760"
          height="734"
          fetchpriority="high"
        />
      </div>
    </div>
  </BaseCard>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import BaseCard from '../ui/BaseCard.vue'
import { useTheme } from '../../composables/useTheme'

// Polo negro sobre la tarjeta morada (modo claro) y blanco en el modo oscuro,
// donde el negro se perdería contra el fondo
const { mode } = useTheme()
const retrato = computed(() =>
  mode.value === 'dark' ? '/retrato-polo-blanco.webp' : '/retrato.webp',
)

// Precarga el retrato del otro modo para que el cambio de tema sea instantáneo
onMounted(() => {
  const otro =
    mode.value === 'dark' ? '/retrato.webp' : '/retrato-polo-blanco.webp'
  const precargar = () => {
    new Image().src = otro
  }
  if ('requestIdleCallback' in window) window.requestIdleCallback(precargar)
  else setTimeout(precargar, 1500)
})

defineProps({
  titulo: { type: String, default: '' },
  descripcion: { type: String, default: '' },
})
</script>

<style scoped>
/* Diseño tipo retrato: la ilustración ocupa el centro y la derecha de la tarjeta,
   de arriba abajo, y el saludo va abajo a la izquierda, encima de ella. */
.about-card {
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: flex-end;
  padding: 30px;
}

.text-container {
  position: relative;
  z-index: 1;
  max-width: 52%;
  font-size: clamp(14px, 1.35vw, 17px);
  line-height: 1.5;
  text-shadow: 0 1px 8px rgba(0, 0, 0, 0.35);
}

.text-container h1 {
  margin-bottom: 8px;
  font-size: clamp(22px, 2.3vw, 30px);
  font-weight: 700;
  white-space: nowrap;
}

.image-container {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: 62%;
  pointer-events: none;
}

/* El retrato (busto) llena el alto de la tarjeta y se ven los hombros y
   los brazos, para que los anillos bajen por los costados hasta ellos */
.retrato {
  position: absolute;
  top: 4%;
  right: -3%;
  height: 100%;
  aspect-ratio: 760 / 734;
}

.retrato img {
  position: relative;
  width: 100%;
  height: 100%;
}

.arco {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
}

/* Colores de los anillos según el modo: los del avatar JW (naranja, morado
   y celeste) en claro, menta y turquesa sobre el verde oscuro en oscuro */
.arco {
  --anillo-base: #7c3aed;
  --g1-a: #ffd75e;
  --g1-b: #f97316;
  --g2-a: #7c3aed;
  --g2-b: #22d3ee;
}
:global(.theme-dark .arco) {
  --anillo-base: #10b981;
  --g1-a: #a7f3d0;
  --g1-b: #34d399;
  --g2-a: #14b8a6;
  --g2-b: #22d3ee;
}
.g1-a {
  stop-color: var(--g1-a);
}
.g1-b {
  stop-color: var(--g1-b);
}
.g2-a {
  stop-color: var(--g2-a);
}
.g2-b {
  stop-color: var(--g2-b);
}

.arco__a1,
.arco__a2,
.arco__base {
  transform-origin: 382px 384px;
}
.arco__a1 {
  animation: arco-gira 7s linear infinite;
}
.arco__a2 {
  animation: arco-gira 10s linear infinite reverse;
}
.arco__base {
  animation: arco-late 3s ease-in-out infinite;
}
@keyframes arco-gira {
  to {
    transform: rotate(360deg);
  }
}
@keyframes arco-late {
  0%,
  100% {
    opacity: 0.25;
  }
  50% {
    opacity: 0.55;
  }
}
@media (prefers-reduced-motion: reduce) {
  .arco * {
    animation: none !important;
  }
}

/* Entre 993 y 1199px la tarjeta es más angosta: el retrato se corre a la
   derecha para que los anillos no toquen el saludo */
@media (min-width: 993px) and (max-width: 1199px) {
  .retrato {
    right: -6%;
  }
}

@media (min-width: 993px) and (max-width: 1099px) {
  .retrato {
    right: -10%;
  }
  .text-container h1 {
    font-size: 21px;
  }
  .text-container {
    max-width: 50%;
  }
}

/* Hasta 992px la barra de controles flota arriba a la derecha de esta tarjeta */
@media (min-width: 641px) and (max-width: 992px) {
  .retrato {
    top: 16%;
    height: 90%;
  }
}

@media (min-width: 641px) and (max-width: 760px) {
  .retrato {
    right: -9%;
  }
}

/* En el celular el saludo va arriba y el retrato abajo, apoyado en el borde */
@media (max-width: 640px) {
  .about-card {
    flex-direction: column;
    align-items: stretch;
    padding: 72px 22px 0;
  }
  .text-container {
    max-width: none;
    font-size: 15px;
  }
  .text-container h1 {
    font-size: 22px;
    white-space: normal;
  }
  .image-container {
    position: relative;
    width: 100%;
    height: 300px;
    margin-top: 24px;
  }
  .retrato {
    right: 50%;
    transform: translateX(50%);
    top: 0;
    height: 105%;
  }
}
</style>
