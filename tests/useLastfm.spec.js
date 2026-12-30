import { describe, it, expect, vi, afterEach } from 'vitest'
import { useLastfm, listenToTrack } from '../src/composables/useLastfm'

const respuesta = (status, body) => ({
  status,
  ok: status >= 200 && status < 300,
  json: async () => body,
})

const escucha = (track, extra = {}) => ({
  track_metadata: {
    track_name: track,
    artist_name: 'Keane',
    mbid_mapping: { caa_release_mbid: 'abc' },
  },
  ...extra,
})

afterEach(() => vi.unstubAllGlobals())

describe('useLastfm', () => {
  it('usa la API de Render cuando responde', async () => {
    const fetch = vi.fn(async () =>
      respuesta(200, { name: 'Somewhere Only We Know', isNowPlaying: true }),
    )
    vi.stubGlobal('fetch', fetch)
    const { track, fetchTrack } = useLastfm()
    await fetchTrack()
    expect(track.value.name).toBe('Somewhere Only We Know')
    expect(fetch).toHaveBeenCalledTimes(1)
  })

  it('si Render falla, pregunta directo a ListenBrainz', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url) => {
        if (url.includes('onrender')) throw new Error('timeout')
        if (url.includes('playing-now'))
          return respuesta(200, {
            payload: { listens: [escucha('Bedshaped')] },
          })
        return respuesta(200, { payload: { listens: [] } })
      }),
    )
    const { track, fetchTrack } = useLastfm()
    await fetchTrack()
    expect(track.value).toMatchObject({
      name: 'Bedshaped',
      artist: 'Keane',
      isNowPlaying: true,
      image: 'https://coverartarchive.org/release/abc/front-500',
    })
  })

  it('sin nada sonando, usa la última escucha guardada', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url) => {
        if (url.includes('onrender')) return respuesta(502, {})
        if (url.includes('playing-now'))
          return respuesta(200, { payload: { listens: [] } })
        return respuesta(200, {
          payload: {
            listens: [
              escucha('Everybody\u2019s Changing', { listened_at: 1700000000 }),
            ],
          },
        })
      }),
    )
    const { track, fetchTrack } = useLastfm()
    await fetchTrack()
    expect(track.value.isNowPlaying).toBe(false)
    expect(track.value.playedAt).toBe(new Date(1700000000 * 1000).toISOString())
  })

  it('si las dos fuentes fallan, se queda con la canción anterior', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        throw new Error('sin red')
      }),
    )
    const { track, fetchTrack } = useLastfm()
    track.value = { name: 'Anterior' }
    await fetchTrack()
    expect(track.value.name).toBe('Anterior')
  })

  it('sin carátula en ListenBrainz deja la imagen vacía', () => {
    expect(
      listenToTrack({ track_metadata: { track_name: 'x' } }, false).image,
    ).toBeNull()
  })
})
