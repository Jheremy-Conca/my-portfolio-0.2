<template>
  <BaseCard class="about-card">
    <div class="text-container">
      <h1>{{ titulo }}</h1>
      <p>{{ descripcion }}</p>
    </div>

    <div class="image-container">
      <img
        src="/senku.webp"
        alt="Senku"
        width="700"
        height="906"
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

.image-container img {
  max-width: 100%;
  height: auto;
  object-fit: contain;
}

@media (max-width: 768px) {
  .about-card {
    flex-direction: column;
    text-align: center;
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
