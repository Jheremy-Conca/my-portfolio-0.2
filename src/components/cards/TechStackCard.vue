<template>
  <BaseCard bg="#5f3e2f" class="tech-card" role="list" aria-label="Tecnologías">
    <span
      v-for="tech in techIcons"
      :key="tech.name"
      class="tech-tile"
      :title="tech.title"
      role="listitem"
      :aria-label="tech.title"
    >
      <BrandIcon :name="tech.name" :color="!monochrome.includes(tech.name)" />
    </span>
  </BaseCard>
</template>

<script setup>
import BrandIcon from '../ui/BrandIcon.vue'
import BaseCard from '../ui/BaseCard.vue'
import { techIcons } from '../../constants/techIcons.js'

// Marcas cuyo color oficial es negro: en fondo oscuro van en blanco
const monochrome = ['express', 'prisma', 'nuxt', 'java']
</script>

<style scoped>
.tech-card {
  padding: 20px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(50px, 1fr));
  grid-auto-rows: 50px;
  justify-items: center;
  align-items: center;
  gap: 12px;
  overflow-y: auto;

  scrollbar-width: none;
  -ms-overflow-style: none;
}

.tech-card::-webkit-scrollbar {
  display: none;
}

.tech-tile {
  display: grid;
  place-items: center;
  width: 50px;
  height: 50px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.92);
  box-shadow:
    0 6px 14px -6px rgba(0, 0, 0, 0.5),
    inset 0 1px 0 rgba(255, 255, 255, 0.6);
  color: #1f2937;
  transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.tech-tile:hover {
  transform: translateY(-3px) scale(1.12) rotate(-4deg);
}

.tech-tile svg {
  width: 28px;
  height: 28px;
}
</style>
