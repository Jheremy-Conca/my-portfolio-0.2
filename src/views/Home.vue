<template>
  <!-- ░░░░░ BENTO GRID ÚNICO (12 columnas) ░░░░░ -->
  <div class="bento-grid">
    <!-- FILA 1: About (8) + Switch/IG apilados (4) -->
    <AboutCard
      class="card-about"
      :titulo="t.greeting + ' Jheremy Conca'"
      :descripcion="t.bio"
    />
    <div class="card-side">
      <SwitchIgCard />
    </div>

    <!-- FILA 2: Proyecto destacado (8) + Proyectos/CV apilados (4) -->
    <FeaturedProjectCard class="card-featured" />
    <div class="card-stack">
      <ProjectsCard />
      <CvCard />
    </div>

    <!-- FILA 3: Years (3) + LinkedIn (3) + Weather (6) -->
    <YearsCard class="card-years" />
    <LinkedinCard class="card-in" />
    <WeatherCard class="card-weather" />

    <!-- FILA 4: Github (4) + Stack (4) + Email (4) -->
    <GithubCard class="card-github" />
    <TechStackCard class="card-tech" />
    <EmailCard class="card-email" />

    <!-- FILA 5: Spotify (6) + X (3) + Discord (3) -->
    <SpotifyCard class="card-spotify" />
    <XCard class="card-x" />
    <DiscordCard class="card-discord" />
  </div>
</template>

<script setup>
import AboutCard from '../components/cards/AboutCard.vue'
import SwitchIgCard from '../components/cards/SwitchIgCard.vue'
import YearsCard from '../components/cards/YearsCard.vue'
import LinkedinCard from '../components/cards/LinkedinCard.vue'
import FeaturedProjectCard from '../components/cards/FeaturedProjectCard.vue'
import ProjectsCard from '../components/cards/ProjectsCard.vue'
import GithubCard from '../components/cards/GithubCard.vue'
import TechStackCard from '../components/cards/TechStackCard.vue'
import EmailCard from '../components/cards/EmailCard.vue'
import WeatherCard from '../components/cards/WeatherCard.vue'
import XCard from '../components/cards/XCard.vue'
import DiscordCard from '../components/cards/DiscordCard.vue'
import SpotifyCard from '../components/cards/SpotifyCard.vue'
import CvCard from '../components/cards/CvCard.vue'

import { useLocale } from '../composables/useLocale'

const { t } = useLocale()
</script>

<style scoped>
/* ============================================
   BENTO GRID — base de 12 columnas compartida
   ============================================ */
.bento-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  grid-auto-rows: minmax(220px, 320px);
  gap: 20px;
  max-width: 1200px;
  margin: 10px auto 40px;
  padding: 0 20px;
}

.bento-grid > * {
  min-width: 0;
}

/* ░░░░░ FILA 1 ░░░░░ */
.card-about {
  grid-column: span 8;
}

.card-side {
  grid-column: span 4;
  display: flex;
  flex-direction: column;
}

/* ░░░░░ FILA 2 ░░░░░ */
.card-featured {
  grid-column: span 8;
}

.card-stack {
  grid-column: span 4;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.card-stack > :first-child {
  flex: 1;
  min-height: 0;
}

.card-stack > :last-child {
  flex: 0 0 auto;
  height: auto;
}

/* ░░░░░ FILA 3 ░░░░░ */
.card-years,
.card-in {
  grid-column: span 3;
}
.card-weather {
  grid-column: span 6;
}

/* ░░░░░ FILA 4 ░░░░░ */
.card-github,
.card-tech,
.card-email {
  grid-column: span 4;
}

/* ░░░░░ FILA 5 ░░░░░ */
.card-spotify {
  grid-column: span 6;
}
.card-x,
.card-discord {
  grid-column: span 3;
}

/* =======================
   RESPONSIVE
======================= */
@media (max-width: 992px) {
  .bento-grid {
    grid-template-columns: repeat(6, 1fr);
  }

  .card-about,
  .card-side,
  .card-featured,
  .card-stack,
  .card-weather,
  .card-spotify {
    grid-column: span 6;
  }

  .card-side,
  .card-stack {
    flex-direction: row;
  }

  .card-stack > :first-child,
  .card-stack > :last-child {
    flex: 1 1 0;
    height: 100%;
  }

  .card-years,
  .card-in,
  .card-x,
  .card-discord {
    grid-column: span 3;
  }

  .card-github,
  .card-tech,
  .card-email {
    grid-column: span 2;
  }
}

@media (max-width: 640px) {
  .bento-grid {
    grid-template-columns: 1fr;
    grid-auto-rows: minmax(200px, auto);
  }

  .bento-grid > * {
    grid-column: 1 / -1 !important;
  }

  .card-stack {
    flex-direction: column;
  }

  .card-stack > :first-child,
  .card-stack > :last-child {
    flex: 0 0 auto;
    height: auto;
  }

  .card-stack > :first-child {
    min-height: 200px;
  }
}
</style>
