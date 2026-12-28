<template>
  <div v-if="caso" class="case">
    <router-link to="/projects" class="case__back">{{
      t.caseBack
    }}</router-link>

    <!-- Portada -->
    <header class="case__hero">
      <div class="case__hero-text">
        <span class="case__status">
          <span class="case__dot" />
          {{ texto.status }}
        </span>
        <h1 class="case__title">{{ caso.title }}</h1>
        <p v-if="caso.client" class="case__client">{{ caso.client }}</p>
        <p class="case__summary">{{ texto.summary }}</p>
        <div class="case__chips">
          <span v-for="tech in caso.stack" :key="tech" class="case__chip">{{
            tech
          }}</span>
        </div>
      </div>
      <button
        class="case__hero-shot"
        type="button"
        @click="abrir(portada, caso.title)"
      >
        <img :src="portada" :alt="caso.title" />
      </button>
    </header>

    <dl class="case__facts">
      <div v-for="f in texto.facts" :key="f.label" class="case__fact">
        <dt>{{ f.label }}</dt>
        <dd>{{ f.value }}</dd>
      </div>
    </dl>

    <!-- Problema -->
    <section class="case__section">
      <h2>{{ t.caseProblem }}</h2>
      <p class="case__lead">{{ texto.problem.intro }}</p>
      <ul class="case__list">
        <li v-for="item in texto.problem.items" :key="item">{{ item }}</li>
      </ul>
    </section>

    <!-- Solución -->
    <section class="case__section">
      <h2>{{ t.caseSolution }}</h2>
      <p class="case__lead">{{ texto.solution.intro }}</p>
      <div class="case__grid">
        <article
          v-for="m in texto.solution.modules"
          :key="m.name"
          class="case__box"
        >
          <Icon :icon="m.icon" class="case__box-icon" />
          <h3>{{ m.name }}</h3>
          <p>{{ m.text }}</p>
        </article>
      </div>
    </section>

    <!-- Casos de uso -->
    <section v-if="texto.useCases?.length" class="case__section">
      <h2>{{ t.caseUseCases }}</h2>
      <div class="case__grid case__grid--2">
        <article v-for="u in texto.useCases" :key="u.who" class="case__box">
          <h3>{{ u.who }}</h3>
          <p>{{ u.what }}</p>
        </article>
      </div>
    </section>

    <!-- Capturas -->
    <section class="case__section">
      <h2>{{ t.caseGallery }}</h2>
      <p class="case__note">{{ t.caseSampleData }}</p>
      <!-- Capturas de celular, en su propia fila y sin recortar -->
      <div
        v-if="capturasCelular.length"
        class="case__gallery case__gallery--phones"
      >
        <button
          v-for="img in capturasCelular"
          :key="img.caption"
          type="button"
          class="case__shot case__shot--phone"
          @click="abrir(img.src, img.caption)"
        >
          <img :src="img.src" :alt="img.caption" loading="lazy" />
          <span>{{ img.caption }}</span>
        </button>
      </div>
      <div v-if="capturasAnchas.length" class="case__gallery">
        <button
          v-for="img in capturasAnchas"
          :key="img.caption"
          type="button"
          class="case__shot"
          :class="{ 'case__shot--full': img.full }"
          @click="abrir(img.src, img.caption)"
        >
          <img :src="img.src" :alt="img.caption" loading="lazy" />
          <span>{{ img.caption }}</span>
        </button>
      </div>
    </section>

    <!-- Etiquetas -->
    <section v-if="texto.labels?.length" class="case__section">
      <h2>{{ t.caseLabels }}</h2>
      <div class="case__gallery case__gallery--labels">
        <button
          v-for="img in texto.labels"
          :key="img.caption"
          type="button"
          class="case__shot case__shot--label"
          @click="abrir(img.src, img.caption)"
        >
          <img :src="img.src" :alt="img.caption" loading="lazy" />
          <span>{{ img.caption }}</span>
        </button>
      </div>
    </section>

    <!-- Retos -->
    <section class="case__section">
      <h2>{{ t.caseChallenges }}</h2>
      <div class="case__challenges">
        <article
          v-for="c in texto.challenges"
          :key="c.problem"
          class="case__challenge"
        >
          <p>
            <strong>{{ t.caseProblemLabel }}:</strong> {{ c.problem }}
          </p>
          <p>
            <strong>{{ t.caseSolutionLabel }}:</strong> {{ c.solution }}
          </p>
        </article>
      </div>
    </section>

    <!-- Arquitectura -->
    <section v-if="texto.architecture?.length" class="case__section">
      <h2>{{ t.caseArchitecture }}</h2>
      <ul class="case__list">
        <li v-for="a in texto.architecture" :key="a">{{ a }}</li>
      </ul>
      <button
        v-if="texto.architectureImage"
        type="button"
        class="case__arch"
        @click="abrir(texto.architectureImage, t.caseArchitecture)"
      >
        <img :src="texto.architectureImage" :alt="t.caseArchitecture" />
      </button>
    </section>

    <!-- Seguridad y operación -->
    <section
      v-if="texto.security?.length || texto.operations?.length"
      class="case__section case__two"
    >
      <div v-if="texto.security?.length">
        <h2>{{ t.caseSecurity }}</h2>
        <ul class="case__list">
          <li v-for="s in texto.security" :key="s">{{ s }}</li>
        </ul>
      </div>
      <div v-if="texto.operations?.length">
        <h2>{{ t.caseOperations }}</h2>
        <ul class="case__list">
          <li v-for="o in texto.operations" :key="o">{{ o }}</li>
        </ul>
      </div>
    </section>

    <!-- Stack -->
    <section class="case__section">
      <h2>{{ t.caseStack }}</h2>
      <div class="case__grid">
        <article v-for="g in texto.stackGroups" :key="g.name" class="case__box">
          <h3>{{ g.name }}</h3>
          <div class="case__chips">
            <span v-for="i in g.items" :key="i" class="case__chip">{{
              i
            }}</span>
          </div>
        </article>
      </div>
    </section>

    <!-- Pendientes -->
    <section v-if="texto.pending?.length" class="case__section">
      <h2>{{ t.casePending }}</h2>
      <ul class="case__list">
        <li v-for="p in texto.pending" :key="p">{{ p }}</li>
      </ul>
    </section>

    <!-- Visor de imágenes -->
    <div
      v-if="visor"
      class="case__lightbox"
      role="dialog"
      @click="visor = null"
    >
      <button type="button" class="case__close" :aria-label="t.caseClose">
        <Icon icon="mdi:close" />
      </button>
      <img :src="visor.src" :alt="visor.caption" @click.stop />
      <p>{{ visor.caption }}</p>
    </div>
  </div>

  <NotFoundView v-else />
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { Icon } from '@iconify/vue'
import { useLocale } from '../composables/useLocale'
import { useTheme } from '../composables/useTheme'
import NotFoundView from './NotFoundView.vue'
import { setSeo } from '../lib/seo'
import sistemaDeGestion from '../data/casos/sistema-de-gestion'
import cuotero from '../data/casos/cuotero'
import finanzas from '../data/casos/finanzas'
import cafeCentral from '../data/casos/cafe-central'
import lotiva from '../data/casos/lotiva'

const casos = Object.fromEntries(
  [sistemaDeGestion, cuotero, finanzas, cafeCentral, lotiva].map((c) => [
    c.slug,
    c,
  ]),
)

const route = useRoute()
const { t, locale } = useLocale()

const caso = computed(() => casos[route.params.slug])

const { mode } = useTheme()
const portada = computed(() =>
  mode.value === 'dark' && caso.value?.coverDark
    ? caso.value.coverDark
    : caso.value?.cover,
)
const texto = computed(() => caso.value?.[locale.value] ?? caso.value?.es)
const capturasCelular = computed(() =>
  (texto.value?.gallery ?? []).filter((i) => i.phone),
)
const capturasAnchas = computed(() =>
  (texto.value?.gallery ?? []).filter((i) => !i.phone),
)

// Título y descripción de la pestaña y de los buscadores.
watch(
  [caso, locale],
  () => {
    const lang = locale.value
    if (!caso.value) {
      setSeo({
        title: t.value.seoNotFoundTitle,
        path: route.path,
        lang,
        noindex: true,
      })
      return
    }
    setSeo({
      title: caso.value.client
        ? `${caso.value.title} — ${caso.value.client} | Jheremy Conca`
        : `${caso.value.title} | Jheremy Conca`,
      description: texto.value.summary,
      path: `/projects/${caso.value.slug}`,
      lang,
    })
  },
  { immediate: true },
)

const visor = ref(null)
const abrir = (src, caption) => {
  visor.value = { src, caption }
}
const alTeclear = (e) => {
  if (e.key === 'Escape') visor.value = null
}
onMounted(() => window.addEventListener('keydown', alTeclear))
onBeforeUnmount(() => window.removeEventListener('keydown', alTeclear))
</script>

<style scoped>
.case {
  min-height: 100vh;
  color: #fff;
  padding: 2.5rem 1.5rem 5rem;
  max-width: 1100px;
  margin: 0 auto;
}

.case__back {
  display: inline-block;
  color: rgba(255, 255, 255, 0.6);
  text-decoration: none;
  font-size: 0.85rem;
  margin-bottom: 1.5rem;
  transition: color 0.2s ease;
}

.case__back:hover {
  color: #fff;
}

.case__hero {
  display: flex;
  gap: 32px;
  align-items: center;
  padding: 32px;
  border-radius: 20px;
  background: var(--card);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

.case__hero-text {
  flex: 1 1 50%;
  min-width: 0;
}

.case__status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.78rem;
  font-weight: 600;
  padding: 4px 11px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
}

.case__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--status);
  box-shadow: 0 0 6px var(--status);
}

.case__title {
  margin: 14px 0 4px;
  font-size: clamp(2rem, 4vw, 2.8rem);
  line-height: 1.1;
}

.case__client {
  margin: 0 0 14px;
  font-weight: 600;
  color: var(--accent-soft);
}

.case__summary {
  margin: 0 0 16px;
  font-size: 1.05rem;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.9);
}

.case__hero-shot {
  flex: 1 1 50%;
  min-width: 0;
  padding: 0;
  border: 0;
  background: none;
  cursor: zoom-in;
}

.case__hero-shot img {
  width: 100%;
  display: block;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  box-shadow: 0 12px 30px rgba(10, 3, 15, 0.55);
}

.case__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.case__chip {
  font-size: 0.8rem;
  font-weight: 600;
  padding: 4px 11px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.22);
  border: 1px solid rgba(255, 255, 255, 0.14);
}

.case__facts {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
  margin: 20px 0 0;
}

.case__fact {
  padding: 16px 18px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.case__fact dt {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.55);
  margin-bottom: 4px;
}

.case__fact dd {
  margin: 0;
  font-weight: 600;
  line-height: 1.4;
}

.case__section {
  margin-top: 3rem;
}

.case__section h2 {
  font-size: 1.6rem;
  margin: 0 0 0.8rem;
}

.case__lead {
  margin: 0 0 1rem;
  font-size: 1.02rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.85);
}

.case__note {
  margin: -0.4rem 0 1rem;
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.55);
}

.case__list {
  margin: 0;
  padding-left: 1.2rem;
  list-style: disc;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.88);
}

.case__list li::marker {
  color: var(--accent-mid);
}

.case__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.case__grid--2 {
  grid-template-columns: repeat(2, 1fr);
}

.case__box {
  padding: 20px 22px;
  border-radius: 18px;
  background: var(--card);
}

.case__box h3 {
  margin: 0 0 8px;
  font-size: 1.08rem;
}

.case__box p {
  margin: 0;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.85);
  font-size: 0.95rem;
}

.case__box-icon {
  width: 28px;
  height: 28px;
  color: var(--accent-soft);
  margin-bottom: 8px;
}

.case__challenges {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}

.case__challenge {
  padding: 18px 20px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-left: 3px solid var(--accent-line);
}

.case__challenge p {
  margin: 0;
  line-height: 1.55;
  font-size: 0.95rem;
  color: rgba(255, 255, 255, 0.85);
}

.case__challenge p + p {
  margin-top: 8px;
}

.case__challenge strong {
  color: var(--accent-soft);
}

.case__gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.case__gallery--labels {
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
}

.case__shot {
  padding: 0;
  border: 0;
  background: rgba(255, 255, 255, 0.04);
  border-radius: 14px;
  overflow: hidden;
  cursor: zoom-in;
  text-align: left;
  color: #fff;
  transition: transform 0.25s ease;
}

.case__shot:hover {
  transform: translateY(-3px);
}

.case__shot img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  object-position: top left;
  display: block;
}

.case__gallery--phones {
  grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
  margin-bottom: 16px;
}

.case__shot--phone img {
  aspect-ratio: 9 / 19.5;
  object-position: top center;
}

/* Capturas muy anchas (p. ej. una hoja de Excel): fila completa, sin recorte */
.case__shot--full {
  grid-column: 1 / -1;
}

.case__shot--full img {
  aspect-ratio: auto;
  object-fit: contain;
}

.case__shot--label {
  background: #fff;
}

.case__shot--label img {
  aspect-ratio: auto;
  object-fit: contain;
  padding: 10px;
  box-sizing: border-box;
}

.case__shot span {
  display: block;
  padding: 10px 12px;
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.8);
  background: #15101f;
}

.case__arch {
  margin-top: 1rem;
  padding: 16px;
  border: 0;
  border-radius: 16px;
  background: #fff;
  width: 100%;
  cursor: zoom-in;
}

.case__arch img {
  width: 100%;
  display: block;
}

.case__two {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;
}

.case__lightbox {
  position: fixed;
  inset: 0;
  z-index: 50;
  background: rgba(5, 2, 10, 0.92);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  cursor: zoom-out;
}

.case__lightbox img {
  max-width: 100%;
  max-height: 82vh;
  border-radius: 12px;
  background: #fff;
  cursor: default;
}

.case__lightbox p {
  margin: 1rem 0 0;
  color: rgba(255, 255, 255, 0.8);
}

.case__close {
  position: absolute;
  top: 18px;
  right: 18px;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 0;
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
  font-size: 24px;
  display: grid;
  place-items: center;
  cursor: pointer;
}

@media (max-width: 900px) {
  .case__hero {
    flex-direction: column;
    padding: 24px;
  }
  .case__facts {
    grid-template-columns: repeat(2, 1fr);
  }
  .case__grid,
  .case__gallery {
    grid-template-columns: repeat(2, 1fr);
  }
  .case__challenges,
  .case__two {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .case__facts,
  .case__grid,
  .case__grid--2,
  .case__gallery {
    grid-template-columns: 1fr;
  }
  .case__gallery--phones {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
