<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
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

const catalog = data
const selectedId = ref<string | null>(null)
const selectedTeam = computed(() => catalog.teams.find((team) => team.id === selectedId.value))
const selectedColors = computed(() => selectedId.value ? teamColors[selectedId.value] : null)
const audio = ref<HTMLAudioElement | null>(null)
const muted = ref(false)
const playbackState = ref<'starting' | 'playing' | 'blocked' | 'error'>('starting')
let playRequest = 0
let selectionRequest = 0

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

onMounted(() => void startSoundtrack())
onBeforeUnmount(() => {
  playRequest++
  audio.value?.pause()
})
</script>

<template>
  <StadiumBackdrop class="page-backdrop" :colors="selectedColors" />
  <main>
    <header>
      <div class="branding">
        <h1>BBQueJuego</h1>
        <a href="http://www.placaesquiva.es" target="_blank"><img class="corporate-logo" :src="corporateLogo" alt="Placa Esquiva"></a>
      </div>
      <p>Descubre los equipos de Blood Bowl.</p>
      <p>Consulta sus fichas y compara sus estilos de juego.</p>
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
      <p v-if="playbackState === 'blocked'" class="soundtrack-notice" aria-live="polite">
        Pulsa Música para activar el sonido.
      </p>
      <p v-else-if="playbackState === 'error'" class="soundtrack-notice" aria-live="polite">
        No se pudo reproducir la música. Pulsa Música para volver a intentarlo.
      </p>
    </header>

    <p class="selection-status" role="status" aria-live="polite" aria-atomic="true">
      <template v-if="selectedTeam">Equipo seleccionado: <strong>{{ selectedTeam.name }}</strong></template>
      <template v-else>Elige un equipo para identificarlo.</template>
    </p>

    <div class="explorer">
      <TeamCatalog
        :teams="catalog.teams"
        :selected-id="selectedId"
        @select="selectTeam"
      />
      <TeamProfile v-if="selectedTeam" :team="selectedTeam" />
    </div>
  </main>
</template>
