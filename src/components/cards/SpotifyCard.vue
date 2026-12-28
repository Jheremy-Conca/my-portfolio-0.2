<template>
  <!-- Loading -->
  <BaseCard
    v-if="isLoading"
    bg="#121212"
    keep-bg
    class="spotify-card state-card"
  >
    <div class="loader-content">
      <Icon icon="mdi:spotify" class="spotify-icon spin" />
      <div class="loader">{{ t.spotifyLoading }}</div>
    </div>
  </BaseCard>

  <!-- Con track -->
  <BaseCard v-else-if="track" :bg="cardBg" keep-bg class="spotify-card">
    <Icon icon="mdi:spotify" class="spotify-icon" />

    <div class="overlay">
      <div class="track-info">
        <p class="recent-text">
          <strong>{{
            isNowPlaying ? t.spotifyNowPlaying : t.spotifyRecent
          }}</strong>
        </p>
        <h2 class="track-name">{{ trackName }}</h2>
        <p class="track-artists">{{ artistNames }}</p>

        <div class="play-icon" title="Reproduciendo">
          <svg viewBox="0 0 110 60" fill="#fff">
            <polygon points="5,20 5,40 25,30" />
            <g stroke="#fff" stroke-width="3" stroke-linecap="round">
              <line
                v-for="x in 9"
                :key="x"
                :x1="22 + x * 8"
                y1="24"
                :x2="22 + x * 8"
                y2="36"
              />
            </g>
          </svg>
        </div>
      </div>
    </div>
  </BaseCard>

  <!-- Offline -->
  <BaseCard v-else bg="#121212" keep-bg class="spotify-card state-card">
    <Icon icon="mdi:spotify" class="spotify-icon static" />
    <div class="offline-content">
      <p class="offline-title">{{ t.spotifyOfflineTitle }}</p>
      <p class="offline-subtitle">{{ t.spotifyOfflineSubtitle }}</p>
    </div>
  </BaseCard>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import BaseCard from '../ui/BaseCard.vue'
import { useLastfm } from '../../composables/useLastfm'
import { useLanyard } from '../../composables/useLanyard'
import { useLocale } from '../../composables/useLocale'

const { t } = useLocale()
// Dos fuentes: Discord (vía Lanyard) avisa al instante cuando está abierto, y la API
// (Spotify, con ListenBrainz de respaldo) se consulta cada 10 s aunque Discord esté cerrado.
const { track: savedTrack, fetchTrack, startPolling } = useLastfm(10000)
const { data: lanyard, start: startLanyard } = useLanyard()

const liveTrack = computed(() => {
  const s = lanyard.value?.listening_to_spotify ? lanyard.value.spotify : null
  if (!s) return null
  return {
    name: s.song,
    // Discord separa los artistas con ";"
    artist: (s.artist || '').split(/;\s*/).join(', '),
    image: s.album_art_url || null,
    isNowPlaying: true,
  }
})

// Última canción vista en Discord: al pausar se muestra como "reciente", porque es
// más nueva que la que tenga ListenBrainz (que se actualiza con retraso)
const lastLive = ref(null)
watch(liveTrack, (live) => {
  if (live)
    lastLive.value = { ...live, isNowPlaying: false, seenAt: Date.now() }
})

// Prioridad: Discord en vivo > la API diciendo "sonando ahora" > la más reciente entre
// la última vista en Discord y la última que devolvió la API
const track = computed(() => {
  if (liveTrack.value) return liveTrack.value
  const saved = savedTrack.value
  if (saved?.isNowPlaying) return saved
  const live = lastLive.value
  if (!live) return saved
  if (!saved) return live
  const savedAt = saved.playedAt ? Date.parse(saved.playedAt) : 0
  return savedAt > live.seenAt ? saved : live
})
const trackName = computed(() => track.value?.name || '')
const artistNames = computed(() => track.value?.artist || '')
const albumImage = computed(() => track.value?.image || null)
const isNowPlaying = computed(() => track.value?.isNowPlaying || false)

const isLoading = ref(true)

// Si no se encontró carátula, un degradado verde en lugar de un fondo negro vacío
const cardBg = computed(() =>
  albumImage.value
    ? `url(${albumImage.value}) center / cover no-repeat`
    : 'radial-gradient(circle at 80% 15%, #1db954 0%, #146c35 35%, #0b2a17 70%, #121212 100%)',
)

// Deja de mostrar "cargando" en cuanto responda cualquiera de las dos fuentes
// (la API de ListenBrainz puede tardar si el servidor estaba dormido)
watch(liveTrack, (live) => {
  if (live) isLoading.value = false
})

onMounted(async () => {
  startLanyard()
  await fetchTrack()
  isLoading.value = false
  startPolling()
})
</script>

<style scoped>
.spotify-card {
  overflow: hidden;
}

.overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.9), rgba(0, 0, 0, 0.4));
  display: flex;
  align-items: flex-end;
  padding: 24px;
}

.track-info {
  color: #fff;
}

.recent-text {
  font-size: 14px;
  opacity: 0.85;
  margin-bottom: 6px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.track-name {
  font-size: clamp(18px, 2.2vw, 24px);
  font-weight: 700;
  margin: 0 0 4px 0;
}

.track-artists {
  font-size: 16px;
  opacity: 0.75;
  margin: 0;
}

.spotify-icon {
  position: absolute;
  top: 16px;
  right: 16px;
  font-size: 32px;
  color: #1db954;
  z-index: 2;
}

.spotify-icon.spin {
  position: static;
  font-size: 40px;
  margin-bottom: 12px;
  animation: spin 2s linear infinite;
}

.play-icon {
  margin-top: 14px;
  width: 80px;
  opacity: 0.9;
}

.state-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  border: 1px solid #282828;
}

.loader-content {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.loader {
  color: #aaa;
  font-size: 14px;
  font-weight: 500;
}

.offline-content {
  color: #fff;
  padding: 0 20px;
}

.offline-title {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 4px;
}

.offline-subtitle {
  font-size: 14px;
  color: #aaa;
  margin: 0;
}

@keyframes spin {
  100% {
    transform: rotate(360deg);
  }
}
</style>
