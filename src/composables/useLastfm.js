import { ref, computed, onUnmounted } from 'vue'

const API_URL = 'https://api-lastfm.onrender.com/api/last-track'

// Usuario público de ListenBrainz (las escuchas se pueden leer sin clave).
// Sirve de respaldo directo cuando la API de Render está dormida o caída.
export const LISTENBRAINZ_USER = 'Jheremy'
const LB_API = 'https://api.listenbrainz.org/1/user'

// Si Render no contesta en este tiempo, se pregunta directo a ListenBrainz.
// La petición a Render igual sirve para despertarlo y el siguiente poll ya lo usa.
const API_TIMEOUT_MS = 4000

const getListens = async (path) => {
  const res = await fetch(
    `${LB_API}/${encodeURIComponent(LISTENBRAINZ_USER)}/${path}`,
  )
  if (!res.ok) throw new Error(`ListenBrainz respondió ${res.status}`)
  const data = await res.json()
  return data?.payload?.listens ?? []
}

// Mismo formato que devuelve la API de Render
export const listenToTrack = (listen, isNowPlaying) => {
  const meta = listen?.track_metadata ?? {}
  const info = meta.additional_info ?? {}
  const mbid =
    meta.mbid_mapping?.caa_release_mbid ||
    info.release_mbid ||
    meta.mbid_mapping?.release_mbid
  return {
    name: meta.track_name ?? '',
    artist: meta.artist_name ?? '',
    album: meta.release_name || null,
    image: mbid
      ? `https://coverartarchive.org/release/${mbid}/front-500`
      : null,
    url:
      info.origin_url ||
      info.spotify_id ||
      `https://listenbrainz.org/user/${encodeURIComponent(LISTENBRAINZ_USER)}/`,
    isNowPlaying,
    playedAt: listen?.listened_at
      ? new Date(listen.listened_at * 1000).toISOString()
      : null,
  }
}

export const fetchFromListenBrainz = async () => {
  const now = (await getListens('playing-now'))[0]
  if (now) return listenToTrack(now, true)
  const last = (await getListens('listens?count=1'))[0]
  return last ? listenToTrack(last, false) : null
}

const tiempo = (t) => (t?.playedAt ? Date.parse(t.playedAt) : 0)
const isOlder = (a, b) => tiempo(a) < tiempo(b)

export function useLastfm(pollIntervalMs = 15000) {
  const track = ref(null)
  let pollTimer = null

  const fetchTrack = async () => {
    try {
      const res = await fetch(API_URL, {
        signal: AbortSignal.timeout(API_TIMEOUT_MS),
      })

      if (res.status === 200) {
        track.value = await res.json()
        return
      }

      if (res.status === 204) {
        track.value = null
        return
      }

      console.warn(`Error en la API: Código de estado ${res.status}`)
    } catch (err) {
      console.warn('La API no respondió a tiempo:', err.message)
    }

    // Render dormido o con error: respaldo directo a ListenBrainz.
    // Si también falla, se mantiene la canción que ya se mostraba.
    try {
      const lb = await fetchFromListenBrainz()
      // Una escucha guardada no reemplaza a una que la API marcó como más nueva
      if (lb && !(track.value && !lb.isNowPlaying && isOlder(lb, track.value)))
        track.value = lb
    } catch (err) {
      console.warn('ListenBrainz tampoco respondió:', err.message)
    }
  }

  // Last.fm devuelve el artista como texto simple, no como array
  const artistNames = computed(() => track.value?.artist || '')

  const trackName = computed(() => track.value?.name || '')

  const albumName = computed(() => track.value?.album || '')

  const albumImage = computed(() => track.value?.image || null)

  const isNowPlaying = computed(() => track.value?.isNowPlaying || false)

  const trackUrl = computed(() => track.value?.url || null)

  // Inicia el refresco automático cada `pollIntervalMs` (por defecto 15s)
  const startPolling = () => {
    if (pollTimer) return // ya está corriendo, evita duplicar timers
    pollTimer = setInterval(fetchTrack, pollIntervalMs)
  }

  const stopPolling = () => {
    if (pollTimer) {
      clearInterval(pollTimer)
      pollTimer = null
    }
  }

  // Corta el polling solo si el composable se usa dentro de un componente
  // (evita error si se llama fuera de setup())
  try {
    onUnmounted(stopPolling)
  } catch {
    // se está usando fuera de un componente Vue, no pasa nada
  }

  return {
    track,
    fetchTrack,
    artistNames,
    trackName,
    albumName,
    albumImage,
    isNowPlaying,
    trackUrl,
    startPolling,
    stopPolling,
  }
}
