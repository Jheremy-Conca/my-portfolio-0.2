<script setup>
import { watch } from 'vue'
import { useRoute } from 'vue-router'
import { useTheme } from './composables/useTheme'
import { useLocale } from './composables/useLocale'
import { setSeo } from './lib/seo'
import ControlsBar from './components/ControlsBar.vue'

// Aplica el color de fondo guardado en cuanto arranca la app,
// con independencia de la ruta.
useTheme()

// Título y descripción de cada página. La página de un proyecto
// pone los suyos (views/ProjectDetail.vue).
const route = useRoute()
const { t, locale } = useLocale()

watch(
  [() => route.name, locale],
  ([name]) => {
    if (!name || name === 'project-detail') return
    const lang = locale.value
    if (name === 'home') {
      setSeo({ title: t.value.seoHomeTitle, description: t.value.seoHomeDesc, path: '/', lang })
    } else if (name === 'projects') {
      setSeo({
        title: t.value.seoProjectsTitle,
        description: t.value.seoProjectsDesc,
        path: '/projects',
        lang,
      })
    } else {
      setSeo({ title: t.value.seoNotFoundTitle, path: route.path, lang, noindex: true })
    }
  },
  { immediate: true },
)
</script>

<template>
  <ControlsBar />
  <router-view />
</template>
