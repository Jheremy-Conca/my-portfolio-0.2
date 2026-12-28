<template>
  <BaseCard
    bg="linear-gradient(135deg, #2080a0, #0a3040)"
    dark-bg="linear-gradient(135deg, #134e4a 0%, #0f1715 100%)"
    class="weather-card"
  >
    <div class="weather-content">
      <div class="main-info">
        <div class="icon"><WeatherIcon :kind="weatherKind" /></div>
        <div class="temperature">
          {{ temperature != null ? Math.round(temperature) : '--' }}<span>°C</span>
        </div>
      </div>

      <div class="details">
        <div class="condition">{{ weatherLabel }}</div>
        <div class="time">{{ localTime }}</div>
        <div class="location">Lima, Carabayllo, Perú</div>
      </div>

      <div class="state-image">
        <SkyScene :period="period" />
      </div>
    </div>
  </BaseCard>
</template>

<script setup>
import BaseCard from '../ui/BaseCard.vue'
import WeatherIcon from '../ui/WeatherIcon.vue'
import SkyScene from '../ui/SkyScene.vue'
import { useWeather } from '../../composables/useWeather.js'
import { computed } from 'vue'
import { useLocale } from '../../composables/useLocale'

const { t } = useLocale()

const { temperature, localTime, weatherKind, weatherCode, period } = useWeather()

// Texto de la condición según el código WMO, para que coincida con el ícono
const weatherLabel = computed(() => {
  const code = weatherCode.value
  if (code == null) return '…'
  if (code === 0) return t.value.weatherClear
  if (code === 1 || code === 2) return t.value.weatherPartly
  if (code === 45 || code === 48) return t.value.weatherFog
  if (code >= 51 && code <= 57) return t.value.weatherDrizzle
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return t.value.weatherRain
  if (code >= 95) return t.value.weatherStorm
  return t.value.weatherCloudy
})
</script>

<style scoped>
.weather-card {
  padding: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(8px);
  color: white;
}

.weather-content {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  height: 100%;
  gap: 20px;
}

.main-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.icon {
  width: clamp(56px, 6vw, 84px);
  height: clamp(56px, 6vw, 84px);
  margin-bottom: 6px;
}

.temperature {
  font-family: var(--font-display);
  font-size: clamp(34px, 4.4vw, 56px);
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.03em;
}

.temperature span {
  font-size: 0.45em;
  font-weight: 600;
  vertical-align: top;
  margin-left: 2px;
  opacity: 0.85;
}

.details {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
  flex: 1 1 auto;
  text-align: left;
}

.condition {
  font-size: clamp(16px, 1.8vw, 20px);
  font-weight: 600;
}

.time,
.location {
  font-size: clamp(12px, 1.2vw, 16px);
  opacity: 0.85;
}

.state-image {
  width: clamp(110px, 13vw, 170px);
  height: clamp(110px, 13vw, 170px);
  flex-shrink: 0;
  transition: transform 0.4s ease;
}

.weather-card:hover .state-image {
  transform: scale(1.04) rotate(-3deg);
}

@media (max-width: 640px) {
  .weather-content {
    flex-direction: column;
    text-align: center;
    gap: 15px;
  }
  .details {
    text-align: center;
  }
}
</style>
