<template>
  <BaseCard class="about-card">
    <div class="text-container">
      <h1>{{ titulo }}</h1>
      <p>{{ descripcion }}</p>
    </div>

    <div class="image-container">
      <img
        src="/retrato.webp"
        alt="Retrato ilustrado de Jheremy Conca"
        width="700"
        height="812"
        fetchpriority="high"
      />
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
.about-card {
  display: flex;
  gap: 20px;
  padding: 30px;
}

.text-container {
  flex: 1;
  font-size: clamp(16px, 2vw, 22px);
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.text-container h1 {
  margin-bottom: 10px;
}

.image-container {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
}

/* El retrato se apoya en el borde inferior de la tarjeta, ocupa su alto
   y se desvanece a los lados */
.image-container img {
  -webkit-mask-image: linear-gradient(
    to right,
    transparent 0,
    #000 14%,
    #000 86%,
    transparent 100%
  );
  mask-image: linear-gradient(
    to right,
    transparent 0,
    #000 14%,
    #000 86%,
    transparent 100%
  );
}

@media (min-width: 641px) {
  .image-container {
    position: relative;
    align-self: stretch;
    margin: -30px 0;
  }
  .image-container img {
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    height: calc(100% - 14px);
    width: auto;
    max-width: none;
  }
}

/* Hasta 992px la barra de controles flota sobre esta tarjeta: el retrato baja */
@media (min-width: 641px) and (max-width: 992px) {
  .image-container img {
    height: calc(100% - 62px);
  }
}

@media (max-width: 640px) {
  .about-card {
    flex-direction: column;
    text-align: center;
  }
  .image-container {
    margin-bottom: -30px;
  }
}

/* En el celular la barra de controles flota sobre esta tarjeta: el saludo baja */
@media (max-width: 640px) {
  .about-card {
    padding-top: 72px;
  }
  .image-container img {
    max-width: 80%;
  }
}
</style>
