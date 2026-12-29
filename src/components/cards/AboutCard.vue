<template>
  <BaseCard class="about-card">
    <div class="text-container">
      <h1>{{ titulo }}</h1>
      <p>{{ descripcion }}</p>
    </div>

    <div class="image-container">
      <img
        :src="retrato"
        alt="Retrato ilustrado de Jheremy Conca"
        width="760"
        height="734"
        fetchpriority="high"
      />
    </div>
  </BaseCard>
</template>

<script setup>
import { computed } from 'vue'
import BaseCard from '../ui/BaseCard.vue'
import { useTheme } from '../../composables/useTheme'

// Polo negro sobre la tarjeta morada (modo claro) y blanco en el modo oscuro,
// donde el negro se perdería contra el fondo
const { mode } = useTheme()
const retrato = computed(() =>
  mode.value === 'dark' ? '/retrato-polo-blanco.webp' : '/retrato.webp',
)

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

/* El retrato (busto) se amplía para llenar la tarjeta como en un retrato de
   perfil: la tarjeta lo corta por abajo, a la altura del pecho, sin difuminados */
.image-container img {
  position: absolute;
  top: 3%;
  right: 1%;
  height: 118%;
  width: auto;
  max-width: none;
}

/* Hasta 992px la barra de controles flota arriba a la derecha de esta tarjeta */
@media (min-width: 641px) and (max-width: 992px) {
  .image-container img {
    top: 18%;
    height: 104%;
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
    height: 290px;
    margin-top: 12px;
  }
  .image-container img {
    right: 50%;
    transform: translateX(50%);
    top: 0;
    height: 118%;
  }
}
</style>
