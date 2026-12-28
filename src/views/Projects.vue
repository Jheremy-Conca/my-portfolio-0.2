<template>
  <div class="projects-view">
    <header class="projects-view__header">
      <router-link to="/" class="projects-view__back">
        {{ t.backHome }}
      </router-link>
      <h1 class="projects-view__title">{{ t.projectsTitle }}</h1>
      <p class="projects-view__subtitle">{{ t.projectsSubtitle }}</p>
    </header>

    <div class="projects-view__filters">
      <button
        class="filter-chip"
        :class="{ 'filter-chip--active': activeFilter === 'all' }"
        @click="activeFilter = 'all'"
      >
        {{ t.filterAll }}
      </button>
      <button
        v-for="tech in visibleTechs"
        :key="tech"
        class="filter-chip"
        :class="{ 'filter-chip--active': activeFilter === tech }"
        @click="activeFilter = tech"
      >
        {{ tech }}
      </button>
      <button
        v-if="allTechs.length > TECHS_LIMIT"
        class="filter-chip filter-chip--toggle"
        @click="showAllTechs = !showAllTechs"
      >
        {{
          showAllTechs
            ? t.filterSeeLess
            : `+${allTechs.length - TECHS_LIMIT} ${t.filterMore}`
        }}
      </button>
    </div>

    <transition-group name="fade-up" tag="div" class="projects-view__grid">
      <ProjectCard
        v-for="project in filteredProjects"
        :key="project.key"
        v-bind="project"
      />
    </transition-group>

    <p v-if="filteredProjects.length === 0" class="projects-view__empty">
      {{ t.projectsEmpty }}
    </p>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import ProjectCard from '../components/cards/ProjectCard.vue'
import { useLocale } from '../composables/useLocale'
import { projects as projectList } from '../data/projects'

const { t, locale } = useLocale()

// Título, descripción y nombres de repos en el idioma elegido. `key` usa el
// título en español para que la lista no se vuelva a animar al cambiar de idioma.
const projects = computed(() =>
  projectList.map(({ en, ...p }) => {
    const ingles = locale.value === 'en'
    return {
      ...p,
      key: p.title,
      title: ingles && en ? en.title : p.title,
      description: ingles && en ? en.description : p.description,
      repos: (p.repos ?? []).map(({ labelEn, ...r }) => ({
        ...r,
        label: ingles && labelEn ? labelEn : r.label,
      })),
    }
  }),
)

const activeFilter = ref('all')

// Cuántos chips de tecnología se muestran antes de colapsar el resto
// detrás del botón "+N más".
const TECHS_LIMIT = 8
const showAllTechs = ref(false)

const allTechs = computed(() => {
  const set = new Set()
  projects.value.forEach((p) => p.stack.forEach((t) => set.add(t)))
  return Array.from(set)
})

const visibleTechs = computed(() =>
  showAllTechs.value ? allTechs.value : allTechs.value.slice(0, TECHS_LIMIT),
)

const filteredProjects = computed(() => {
  if (activeFilter.value === 'all') return projects.value
  return projects.value.filter((p) => p.stack.includes(activeFilter.value))
})
</script>

<style scoped>
.projects-view {
  min-height: 100vh;
  background: var(--page);
  color: #fff;
  padding: 2.5rem 1.5rem 4rem;
  max-width: 1100px;
  margin: 0 auto;
}

.projects-view__header {
  margin-bottom: 1.8rem;
}

.projects-view__back {
  display: inline-block;
  color: rgba(255, 255, 255, 0.6);
  text-decoration: none;
  font-size: 0.85rem;
  margin-bottom: 1rem;
  transition: color 0.2s ease;
}

.projects-view__back:hover {
  color: #fff;
}

.projects-view__title {
  font-size: 1.9rem;
  font-weight: 800;
  margin: 0 0 0.4rem;
}

.projects-view__subtitle {
  color: rgba(255, 255, 255, 0.6);
  margin: 0;
  font-size: 0.95rem;
}

.projects-view__filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 2rem;
}

.filter-chip {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.75);
  padding: 0.4rem 0.9rem;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.filter-chip:hover {
  border-color: rgba(255, 255, 255, 0.3);
  color: #fff;
}

.filter-chip--active {
  background: var(--accent-strong);
  border-color: var(--accent-strong);
  color: #0a080e;
}

.filter-chip--toggle {
  background: transparent;
  border-style: dashed;
  color: rgba(255, 255, 255, 0.5);
}

.projects-view__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.2rem;
}

.projects-view__empty {
  text-align: center;
  color: rgba(255, 255, 255, 0.5);
  margin-top: 3rem;
}

.fade-up-enter-active,
.fade-up-leave-active {
  transition: all 0.3s ease;
}

.fade-up-enter-from {
  opacity: 0;
  transform: translateY(16px);
}

.fade-up-leave-to {
  opacity: 0;
}
</style>
