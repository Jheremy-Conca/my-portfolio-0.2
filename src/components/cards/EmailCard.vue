<template>
  <BaseCard
    bg="#0a947d"
    dark-bg="linear-gradient(135deg, #0f766e 0%, #0f1715 100%)"
    class="email-card"
  >
    <SocialTile
      icon="mail"
      tile-bg="linear-gradient(145deg, #ffffff 0%, #d9f5ef 100%)"
      href="mailto:concajheremy@gmail.com"
      :title="t.emailTitle"
      handle="concajheremy@gmail.com"
      :external="false"
    />
  </BaseCard>
</template>

<script setup>
import BaseCard from '../ui/BaseCard.vue'
import SocialTile from '../ui/SocialTile.vue'
import { useLocale } from '../../composables/useLocale'

const { t } = useLocale()
</script>

<style scoped>
.email-card :deep(.social__logo) {
  color: #0a947d;
  filter: none;
}
</style>
