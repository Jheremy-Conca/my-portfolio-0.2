<template>
  <div class="base-card" :class="{ hoverable }" :style="{ background: bg }">
    <slot />
  </div>
</template>

<script setup>
defineProps({
  bg: {
    type: String,
    default: 'linear-gradient(150deg, #17534c 0%, #0f2c28 100%)',
  },
  hoverable: {
    type: Boolean,
    default: true,
  },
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
  border: 1px solid rgba(94, 234, 212, 0.22);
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
  border-color: rgba(94, 234, 212, 0.35);
  box-shadow:
    0 8px 20px rgba(0, 0, 0, 0.5),
    0 0 24px -8px rgba(45, 212, 191, 0.45);
}
</style>
