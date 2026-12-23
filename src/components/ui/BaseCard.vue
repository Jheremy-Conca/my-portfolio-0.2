<template>
  <div
    class="base-card"
    :class="{ hoverable }"
    :style="{ background: fondo, '--tint': tint }"
  >
    <slot />
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  // Fondo explícito (imágenes, colores de marca). Si se pasa, manda.
  bg: {
    type: String,
    default: '',
  },
  // Color de acento en formato "r, g, b": tiñe el fondo oscuro,
  // el borde y el brillo al pasar el mouse.
  tint: {
    type: String,
    default: '45, 212, 191',
  },
  hoverable: {
    type: Boolean,
    default: true,
  },
})

const fondo = computed(
  () =>
    props.bg ||
    `linear-gradient(150deg, rgba(${props.tint}, 0.3) 0%, #0f1715 65%)`,
)
</script>

<style scoped>
.base-card {
  width: 100%;
  height: 100%;
  border-radius: 20px;
  box-sizing: border-box;
  overflow: hidden;
  position: relative;
  background-color: #0f1715;
  border: 1px solid rgba(var(--tint), 0.3);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

.base-card.hoverable {
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease,
    border-color 0.3s ease;
}

.base-card.hoverable:hover {
  transform: translateY(-5px);
  border-color: rgba(var(--tint), 0.5);
  box-shadow:
    0 8px 20px rgba(0, 0, 0, 0.5),
    0 0 26px -8px rgba(var(--tint), 0.55);
}
</style>
