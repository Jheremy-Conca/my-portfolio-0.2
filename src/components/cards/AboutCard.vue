<template>
  <BaseCard class="about-card">
    <div class="text-container">
      <h1>{{ titulo }}</h1>
      <p>{{ descripcion }}</p>
    </div>

    <div class="image-container">
      <div class="retrato">
        <!-- Anillos en estilo rubber hose, como la caricatura: colores planos
             con contorno negro grueso y un giro a saltos, como dibujo animado
             antiguo. Alrededor, destellos que titilan. -->
        <svg
          class="arco"
          viewBox="0 0 760 734"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <path
              id="about-destello"
              d="M0-24C4-5 5-4 24 0 5 4 4 5 0 24-4 5-5 4-24 0-5-4-4-5 0-24Z"
            />
          </defs>
          <!-- Anillo de fondo: banda crema con contorno, como el borde del sticker -->
          <circle
            class="arco__contorno"
            cx="382"
            cy="384"
            r="356"
            stroke-width="30"
          />
          <circle
            class="arco__base"
            cx="382"
            cy="384"
            r="356"
            stroke-width="16"
          />
          <g class="arco__a1">
            <circle
              class="arco__contorno"
              cx="382"
              cy="384"
              r="356"
              stroke-width="34"
              stroke-dasharray="700 1537"
            />
            <circle
              cx="382"
              cy="384"
              r="356"
              fill="none"
              stroke="var(--anillo-1)"
              stroke-width="20"
              stroke-linecap="round"
              stroke-dasharray="700 1537"
            />
          </g>
          <g class="arco__a2">
            <circle
              class="arco__contorno"
              cx="382"
              cy="384"
              r="318"
              stroke-width="26"
              stroke-dasharray="430 830 240 498"
            />
            <circle
              cx="382"
              cy="384"
              r="318"
              fill="none"
              stroke="var(--anillo-2)"
              stroke-width="13"
              stroke-linecap="round"
              stroke-dasharray="430 830 240 498"
            />
          </g>
          <use
            href="#about-destello"
            class="destello d1"
            transform="translate(70 120)"
          />
          <use
            href="#about-destello"
            class="destello d2"
            transform="translate(705 170) scale(.7)"
          />
          <use
            href="#about-destello"
            class="destello d3"
            transform="translate(40 470) scale(.55)"
          />
        </svg>
        <img
          class="sticker"
          src="/avatar-sticker.webp"
          alt="Jheremy Conca en versión caricatura"
          width="720"
          height="656"
          fetchpriority="high"
        />
      </div>
    </div>
  </BaseCard>
</template>

<script setup>
import BaseCard from '../ui/BaseCard.vue'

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

/* La caricatura va centrada dentro de los anillos y flota un poco */
.retrato .sticker {
  position: absolute;
  left: 50.3%;
  top: 52.3%;
  width: 74%;
  height: auto;
  transform: translate(-50%, -50%) rotate(-4deg);
  filter: drop-shadow(0 10px 18px rgba(0, 0, 0, 0.35));
  animation: sticker-flota 4s ease-in-out infinite;
}
@keyframes sticker-flota {
  50% {
    transform: translate(-50%, calc(-50% - 10px)) rotate(3deg);
  }
}

.arco {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
}

/* Colores de los anillos según el modo: naranja y morado planos en claro,
   menta y turquesa en oscuro. El contorno es negro como el de la caricatura */
.arco {
  --anillo-crema: #fff6e5;
  --anillo-1: #f97316;
  --anillo-2: #a855f7;
  --contorno: #140b1e;
}
:global(.theme-dark .arco) {
  --anillo-crema: #e8fff6;
  --anillo-1: #34d399;
  --anillo-2: #22d3ee;
  --contorno: #000;
}

.arco__contorno {
  fill: none;
  stroke: var(--contorno);
  stroke-linecap: round;
}
.arco__base {
  fill: none;
  stroke: var(--anillo-crema);
}

.arco__a1,
.arco__a2 {
  transform-origin: 382px 384px;
}
/* steps(): el giro va a saltos, como los cuadros de un dibujo animado */
.arco__a1 {
  animation: arco-gira 4s steps(48) infinite;
}
.arco__a2 {
  animation: arco-gira 5.5s steps(66) infinite reverse;
}
@keyframes arco-gira {
  to {
    transform: rotate(360deg);
  }
}

.destello {
  fill: var(--anillo-crema);
  stroke: var(--contorno);
  stroke-width: 5px;
  stroke-linejoin: round;
  transform-box: fill-box;
  transform-origin: center;
  animation: destello 2.4s steps(4) infinite;
}
.d2 {
  animation-delay: -0.8s;
}
.d3 {
  animation-delay: -1.6s;
}
@keyframes destello {
  0%,
  100% {
    scale: 1;
    rotate: 0deg;
  }
  50% {
    scale: 0.6;
    rotate: 20deg;
  }
}
@media (prefers-reduced-motion: reduce) {
  .arco *,
  .retrato .sticker {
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
