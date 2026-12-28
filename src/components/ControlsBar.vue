<script setup>
import { computed } from 'vue'
import { Icon } from '@iconify/vue'
import { useLocale } from '../composables/useLocale'
import { useTheme } from '../composables/useTheme'
import { Button } from './ui/button'
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuItem,
} from './ui/dropdown-menu'

const { locale, toggleLang, t } = useLocale()
const { bgColor, setBgColor, presets, mode, toggleMode } = useTheme()

const nextLang = computed(() => (locale.value === 'es' ? 'EN' : 'ES'))
</script>

<template>
  <div class="controls-bar">
    <!-- Idioma -->
    <Button
      variant="secondary"
      size="sm"
      class="controls-bar__btn"
      :aria-label="t.langAria"
      @click="toggleLang"
    >
      <Icon icon="mdi:translate" />
      <span>{{ nextLang }}</span>
    </Button>

    <!-- Tema claro / oscuro -->
    <Button
      variant="secondary"
      size="icon"
      class="controls-bar__btn"
      :aria-label="mode === 'dark' ? t.ctrlLight : t.ctrlDark"
      :title="mode === 'dark' ? t.ctrlLight : t.ctrlDark"
      @click="toggleMode"
    >
      <svg
        v-if="mode === 'dark'"
        viewBox="0 0 24 24"
        class="controls-bar__mode"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4.5" fill="currentColor" />
        <g stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
        </g>
      </svg>
      <svg v-else viewBox="0 0 24 24" class="controls-bar__mode" aria-hidden="true">
        <path
          d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z"
          fill="currentColor"
        />
      </svg>
    </Button>

    <!-- Color de fondo (solo en el tema claro) -->
    <DropdownMenu v-if="mode !== 'dark'">
      <DropdownMenuTrigger as-child>
        <Button
          variant="secondary"
          size="icon"
          class="controls-bar__btn"
          :aria-label="t.ctrlBgColor"
        >
          <Icon icon="mdi:palette-outline" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>{{ t.ctrlBgColor }}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          v-for="preset in presets"
          :key="preset.id"
          @select="setBgColor(preset.value)"
        >
          <span
            class="controls-bar__swatch"
            :style="{ background: preset.value }"
          />
          <span class="controls-bar__swatch-label">
            {{ locale === 'es' ? preset.es : preset.en }}
          </span>
          <Icon
            v-if="bgColor === preset.value"
            icon="mdi:check"
            class="controls-bar__check"
          />
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  </div>
</template>

<style scoped>
/* absolute (no fixed): se queda en la primera tarjeta y no flota encima de las
   demás al hacer scroll */
.controls-bar {
  position: absolute;
  top: 1rem;
  /* Alineada por dentro del borde derecho de las tarjetas (la grilla mide
     1200px con 20px de margen), para que no sobresalga de ellas */
  right: max(1.75rem, calc((100vw - 1200px) / 2 + 1.75rem));
  z-index: 50;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.35rem;
  border-radius: 999px;
  background: rgba(10, 6, 15, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
}

:global(.theme-dark .controls-bar) {
  background: rgba(5, 12, 11, 0.6);
}

.controls-bar__btn {
  border-radius: 999px;
}

.controls-bar__swatch {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.25);
  flex-shrink: 0;
}

.controls-bar__swatch-label {
  flex: 1;
}

.controls-bar__check {
  font-size: 1rem;
  opacity: 0.9;
}

@media (max-width: 640px) {
  .controls-bar {
    top: 0.9rem;
    right: 1.6rem;
  }
}
.controls-bar__mode {
  width: 18px;
  height: 18px;
}
</style>
