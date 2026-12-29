<template>
  <div
    class="base-card"
    :class="{ hoverable }"
    :style="{ background: fondo }"
  >
    <slot />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useTheme } from '../../composables/useTheme'

const props = defineProps({
  // Fondo en el tema claro (morado)
  bg: {
    type: String,
    default: 'rgba(117, 82, 161, 0.534)',
  },
  // Fondo en el tema oscuro. Si no se pasa, usa la superficie oscura.
  darkBg: {
    type: String,
    default: '',
  },
  // Mantener el mismo fondo en ambos temas (imágenes, colores de marca)
  keepBg: {
    type: Boolean,
    default: false,
  },
  hoverable: {
    type: Boolean,
    default: true,
  },
})

const { mode } = useTheme()

const fondo = computed(() => {
  if (mode.value !== 'dark' || props.keepBg) return props.bg
  return props.darkBg || '#0f1715'
})
</script>

<style scoped>
.base-card {
  width: 100%;
  height: 100%;
  border-radius: 20px;
  box-sizing: border-box;
  overflow: hidden;
  position: relative;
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
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.5);
}

/* Tema oscuro: borde verde azulado sutil y brillo al pasar */
:global(.theme-dark .base-card) {
  border: 1px solid rgba(94, 234, 212, 0.14);
  /* El fondo (imágenes, GIF) queda por dentro del borde: si no, se ve a
     través del borde semitransparente como una línea de color en el canto.
     !important porque el fondo llega en línea y el atajo lo reinicia. */
  background-clip: padding-box !important;
}

:global(.theme-dark .base-card.hoverable:hover) {
  border-color: rgba(94, 234, 212, 0.35);
  box-shadow:
    0 8px 20px rgba(0, 0, 0, 0.5),
    0 0 24px -8px rgba(45, 212, 191, 0.45);
}
</style>
