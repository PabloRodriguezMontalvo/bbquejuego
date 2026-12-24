<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import StadiumBackdrop from './components/StadiumBackdrop.vue'
import TeamCatalog from './components/TeamCatalog.vue'
import TeamProfile from './components/TeamProfile.vue'
import { teamColors } from './data/teamColors'
import source from './data/teams.json'
import corporateLogo from './img/Logo Horizontal Blanco.svg'
import soundtrack from './song/Select Your Character.mp3'
import { isCatalog } from './types/catalog'

const data: unknown = source
if (!isCatalog(data)) {
  throw new Error('Invalid team catalog')
}

// Must match the media query used by the stylesheets.
const compactQuery = '(max-width: 899px), (max-height: 559px), (orientation: portrait)'
const zoom = 1.7

const catalog = data
const selectedId = ref<string | null>(null)
const selectedTeam = computed(() => catalog.teams.find((team) => team.id === selectedId.value))
const selectedColors = computed(() => selectedId.value ? teamColors[selectedId.value] : null)
const field = ref<InstanceType<typeof TeamCatalog> | null>(null)
const audio = ref<HTMLAudioElement | null>(null)
const muted = ref(false)
const playbackState = ref<'starting' | 'playing' | 'blocked' | 'error'>('starting')
let playRequest = 0
let selectionRequest = 0

function readViewport() {
  return {
    width: window.innerWidth,
    height: window.innerHeight,
    compact: window.matchMedia?.(compactQuery).matches ?? false,
  }
}

const viewport = shallowRef(readViewport())
const panelWidth = computed(() => Math.round(Math.max(384, Math.min(544, viewport.value.width * .42))))
const camera = ref('translate(0px, 0px) scale(1)')

// Short windows cannot stack four rows of big players, so pick whichever layout yields larger
// sprites. The arithmetic mirrors the scene and field variables of the stylesheets.
const playersPerRow = computed(() => {
  const { width, height, compact } = viewport.value
  if (compact) return 8
  const sceneHeight = Math.max(width, height * 1.5) / 1.5
  const grass = sceneHeight * .49 - Math.min((sceneHeight - height) * .3, sceneHeight * .035)
  const spriteSize = (perRow: number) => {
    const pitch = (height - grass - 32) / (Math.ceil(catalog.teams.length / perRow) - 1)
    return Math.min(pitch * 1.22, width / (perRow + .7), 192)
  }
  return spriteSize(11) > spriteSize(8) ? 11 : 8
})

function aimCamera() {
  const { width, height, compact } = viewport.value
  const player = selectedId.value && !compact ? field.value?.playerCenter(selectedId.value) : null
  if (!player) {
    camera.value = 'translate(0px, 0px) scale(1)'
    return
  }

  // Centre the player in the space left of the panel without showing anything outside the stadium.
  const visible = width - panelWidth.value
  const clamp = (value: number, minimum: number) => Math.round(Math.min(0, Math.max(minimum, value)))
  const x = clamp(visible / 2 - player.x * zoom, visible - width * zoom)
  const y = clamp(height * .6 - player.y * zoom, height - height * zoom)
  camera.value = `translate(${x}px, ${y}px) scale(${zoom})`
}

watch([selectedId, panelWidth, viewport], aimCamera, { flush: 'post' })

function resize() {
  viewport.value = readViewport()
}

function selectTeam(id: string) {
  const request = ++selectionRequest
  const update = () => {
    if (request === selectionRequest) selectedId.value = id
    return nextTick()
  }

  if (!document.startViewTransition || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    void update()
    return
  }

  document.startViewTransition(update)
}

async function startSoundtrack() {
  const player = audio.value
  if (!player) return
  const request = ++playRequest
  player.muted = false
  muted.value = false
  playbackState.value = 'starting'
  try {
    await player.play()
    if (request === playRequest) playbackState.value = 'playing'
  } catch (error) {
    if (request !== playRequest) return
    playbackState.value = error instanceof Error && error.name === 'NotAllowedError' ? 'blocked' : 'error'
  }
}

function toggleSoundtrack() {
  if (playbackState.value !== 'playing') {
    void startSoundtrack()
    return
  }
  muted.value = !muted.value
  if (audio.value) audio.value.muted = muted.value
}

function handleAudioError() {
  playRequest++
  playbackState.value = 'error'
}

onMounted(() => {
  window.addEventListener('resize', resize)
  void startSoundtrack()
})
onBeforeUnmount(() => {
  window.removeEventListener('resize', resize)
  playRequest++
  audio.value?.pause()
})
</script>

<template>
  <main
    class="stadium-app"
    :class="{ 'has-panel': selectedTeam }"
    :style="{ '--panel-width': `${panelWidth}px` }"
  >
    <div class="camera" :style="{ transform: camera }">
      <StadiumBackdrop :colors="selectedColors" />
      <TeamCatalog
        ref="field"
        :teams="catalog.teams"
        :selected-id="selectedId"
        :row-size="playersPerRow"
        @select="selectTeam"
      />
    </div>

    <header class="hud">
      <div class="branding">
        <h1>BBQueJuego</h1>
        <a href="http://www.placaesquiva.es" target="_blank"><img class="corporate-logo" :src="corporateLogo" alt="Placa Esquiva"></a>
      </div>
      <p class="sr-only">Descubre los equipos de Blood Bowl. Consulta sus fichas y compara sus estilos de juego.</p>
      <audio ref="audio" :src="soundtrack" loop preload="auto" @error="handleAudioError"></audio>
      <button
        class="soundtrack-button"
        type="button"
        aria-label="Música"
        :aria-pressed="playbackState === 'playing' && !muted"
        @click="toggleSoundtrack"
      >
        Música: {{ playbackState === 'playing' && !muted ? 'ON' : 'OFF' }}
      </button>
      <p class="selection-status" role="status" aria-live="polite" aria-atomic="true">
        <template v-if="selectedTeam">Equipo seleccionado: <strong>{{ selectedTeam.name }}</strong></template>
        <template v-else>Elige un equipo para identificarlo.</template>
      </p>
      <p v-if="playbackState === 'blocked'" class="soundtrack-notice" aria-live="polite">
        Pulsa Música para activar el sonido.
      </p>
      <p v-else-if="playbackState === 'error'" class="soundtrack-notice" aria-live="polite">
        No se pudo reproducir la música. Pulsa Música para volver a intentarlo.
      </p>
    </header>

    <TeamProfile v-if="selectedTeam" :team="selectedTeam" />
  </main>
</template>
