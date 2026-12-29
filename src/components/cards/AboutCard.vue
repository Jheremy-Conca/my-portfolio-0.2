<template>
  <BaseCard class="about-card">
    <div class="image-container">
      <img
        src="/retrato.webp"
        alt="Retrato ilustrado de Jheremy Conca"
        width="700"
        height="812"
        fetchpriority="high"
      />
    </div>

    <div class="text-container">
      <h1>{{ titulo }}</h1>
      <p>{{ descripcion }}</p>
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

.image-container img {
  position: absolute;
  top: -3%;
  right: 8%;
  height: 128%;
  width: auto;
  max-width: none;
  /* Se funde con el fondo por la izquierda (bajo el texto) y por abajo */
  -webkit-mask-image:
    linear-gradient(
      to right,
      transparent 0,
      #000 22%,
      #000 88%,
      transparent 100%
    ),
    linear-gradient(to bottom, #000 70%, transparent 100%);
  -webkit-mask-composite: source-in;
  mask-image:
    linear-gradient(
      to right,
      transparent 0,
      #000 22%,
      #000 88%,
      transparent 100%
    ),
    linear-gradient(to bottom, #000 70%, transparent 100%);
  mask-composite: intersect;
}

/* Hasta 992px la barra de controles flota arriba a la derecha de esta tarjeta */
@media (min-width: 641px) and (max-width: 992px) {
  .image-container img {
    top: 14%;
    height: 104%;
  }
}

/* En el celular el retrato va arriba y el saludo debajo */
@media (max-width: 640px) {
  .about-card {
    flex-direction: column;
    align-items: stretch;
    padding: 72px 22px 26px;
  }
  .image-container {
    position: relative;
    width: 100%;
    height: 300px;
    margin: -10px 0 4px;
  }
  .image-container img {
    top: 0;
    right: 50%;
    transform: translateX(50%);
    height: 100%;
  }
  .text-container {
    max-width: none;
    font-size: 15px;
  }
  .text-container h1 {
    font-size: 22px;
    white-space: normal;
  }
}
</style>
