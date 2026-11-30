<script setup lang="ts">
import { computed, ref } from 'vue'
import TeamCatalog from './components/TeamCatalog.vue'
import TeamProfile from './components/TeamProfile.vue'
import source from './data/teams.json'
import corporateLogo from './img/Logo Horizontal Blanco.svg'
import { isCatalog } from './types/catalog'

const data: unknown = source
if (!isCatalog(data)) {
  throw new Error('Invalid team catalog')
}

const catalog = data
const selectedId = ref<string | null>(null)
const selectedTeam = computed(() => catalog.teams.find((team) => team.id === selectedId.value))
</script>

<template>
  <main>
    <header>
      <div class="branding">
        <h1>BBQueJuego</h1>
        <a href="http://www.placaesquiva.es" target="_blank"><img class="corporate-logo" :src="corporateLogo" alt="Placa Esquiva"></a>
      </div>
      <p>Descubre los equipos de Blood Bowl.</p>
      <p>Consulta sus fichas y compara sus estilos de juego.</p>
    </header>

    <p class="selection-status" role="status" aria-live="polite" aria-atomic="true">
      <template v-if="selectedTeam">Equipo seleccionado: <strong>{{ selectedTeam.name }}</strong></template>
      <template v-else>Elige un equipo para identificarlo.</template>
    </p>

    <div class="explorer">
      <TeamCatalog
        :teams="catalog.teams"
        :selected-id="selectedId"
        @select="selectedId = $event"
      />
      <TeamProfile v-if="selectedTeam" :team="selectedTeam" />
    </div>
  </main>
</template>
