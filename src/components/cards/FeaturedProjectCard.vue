<template>
  <BaseCard bg="#0f1715" class="featured-card" :style="{ '--accent': accent }">
    <div class="featured-card__body">
      <div class="featured-card__meta">
        <span class="featured-card__label">{{ t.featuredLabel }}</span>
        <span class="featured-card__status">
          <span class="featured-card__dot" />
          {{ t.featuredStatus }}
        </span>
      </div>

      <h2 class="featured-card__title">
        {{ shortTitle(project.title) }}
        <span v-if="client" class="featured-card__client">{{ client }}</span>
      </h2>
      <p class="featured-card__desc">{{ summary }}</p>

      <div class="featured-card__stack">
        <span v-for="tech in topStack" :key="tech" class="featured-card__badge">
          {{ tech }}
        </span>
      </div>

      <div class="featured-card__footer">
        <router-link to="/projects" class="featured-card__cta">
          {{ t.featuredCta }}
          <Icon icon="mdi:arrow-right" />
        </router-link>
        <p v-if="others.length" class="featured-card__also">
          {{ t.featuredAlso }}
          <span v-for="(name, i) in others" :key="name">
            <strong>{{ name }}</strong
            >{{ i < others.length - 1 ? ' · ' : '' }}
          </span>
        </p>
      </div>
    </div>

    <a
      v-if="project.image"
      class="featured-card__shot"
      :href="project.demoUrl || undefined"
      target="_blank"
      rel="noopener noreferrer"
      :aria-label="shortTitle(project.title)"
    >
      <img :src="project.image" :alt="shortTitle(project.title)" />
    </a>
  </BaseCard>
</template>

<script setup>
import { computed } from 'vue'
import { Icon } from '@iconify/vue'
import BaseCard from '../ui/BaseCard.vue'
import { useLocale } from '../../composables/useLocale'
import { projects, featuredProject } from '../../data/projects'

const { t, locale } = useLocale()

const project = featuredProject
const accent = project.accentColor || '#0d9488'

// "Cuotero — Cobranza de ventas a cuotas" → "Cuotero"
const shortTitle = (title) => title.split(' — ')[0]

// "Sistema de Gestión — Excellence Chemical S.A.C." → "Excellence Chemical S.A.C."
const client = project.title.split(' — ')[1] ?? ''

const summary = computed(
  () => project.summary?.[locale.value] ?? project.description,
)

const topStack = project.stack.slice(0, 5)

// Los siguientes proyectos de la lista, como teaser hacia /projects.
const others = projects
  .filter((p) => p !== project)
  .slice(0, 3)
  .map((p) => shortTitle(p.title))
</script>

<style scoped>
.featured-card {
  display: flex;
  gap: 24px;
  padding: 22px 26px;
  color: #fff;
  border: 1px solid color-mix(in srgb, var(--accent) 35%, transparent);
}

.featured-card__body {
  flex: 1 1 55%;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.featured-card__meta {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.featured-card__label {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.6);
}

.featured-card__status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.72rem;
  font-weight: 600;
  padding: 3px 10px;
  border-radius: 999px;
  color: #5eead4;
  background: color-mix(in srgb, var(--accent) 22%, transparent);
}

.featured-card__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #2dd4bf;
  box-shadow: 0 0 0 0 rgba(45, 212, 191, 0.7);
  animation: pulse 2s infinite;
}

@keyframes pulse {
  70% {
    box-shadow: 0 0 0 6px rgba(45, 212, 191, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(45, 212, 191, 0);
  }
}

.featured-card__title {
  margin: 0;
  font-size: clamp(1.3rem, 2.2vw, 1.75rem);
  line-height: 1.15;
}

.featured-card__client {
  display: block;
  margin-top: 4px;
  font-family: var(--font-sans);
  font-size: 0.85rem;
  font-weight: 600;
  color: #5eead4;
}

.featured-card__desc {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.45;
  color: rgba(255, 255, 255, 0.75);
}

.featured-card__stack {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.featured-card__badge {
  font-size: 0.7rem;
  font-weight: 600;
  padding: 3px 9px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.featured-card__footer {
  margin-top: auto;
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}

.featured-card__cta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 14px;
  border-radius: 999px;
  font-size: 0.82rem;
  font-weight: 700;
  text-decoration: none;
  color: #0a080e;
  background: #5eead4;
  transition: transform 0.15s ease;
}

.featured-card__cta:hover {
  transform: translateX(3px);
}

.featured-card__also {
  margin: 0;
  font-size: 0.78rem;
  color: rgba(255, 255, 255, 0.6);
}

.featured-card__also strong {
  color: rgba(255, 255, 255, 0.85);
  font-weight: 600;
}

.featured-card__shot {
  flex: 1 1 45%;
  min-width: 0;
  align-self: center;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 10px 30px -10px var(--accent);
}

.featured-card__shot img {
  display: block;
  width: 100%;
  height: auto;
  transition: transform 0.4s ease;
}

.featured-card__shot:hover img {
  transform: scale(1.04);
}

@media (max-width: 768px) {
  .featured-card {
    flex-direction: column-reverse;
  }
}
</style>
