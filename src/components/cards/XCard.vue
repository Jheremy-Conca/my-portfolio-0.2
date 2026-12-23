<template>
  <BaseCard bg="black" keep-bg class="x-card">
    <SocialTile
      icon="x"
      tile-bg="linear-gradient(145deg, #2b2b2b 0%, #0a0a0a 100%)"
      href="https://x.com/jheremyxv"
      title="X"
      handle="@jheremyxv"
    />
  </BaseCard>
</template>

<script setup>
import BaseCard from '../ui/BaseCard.vue'
import SocialTile from '../ui/SocialTile.vue'
</script>

<style scoped>
.x-card :deep(.social__tile) {
  border: 1px solid rgba(255, 255, 255, 0.18);
}
</style>
