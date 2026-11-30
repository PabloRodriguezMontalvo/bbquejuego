<script setup lang="ts">
import { computed } from 'vue'
import RatingPentagon from './RatingPentagon.vue'
import { getRoster, rosterData } from '../data/rosters'
import { teamImageName } from '../data/teamImages'
import type { RatingAttribute, Team } from '../types/catalog'

const props = defineProps<{ team: Team }>()
const roster = computed(() => getRoster(props.team.name))
const animations = import.meta.glob<string>('../img/animations/*.gif', {
  eager: true,
  query: '?url',
  import: 'default',
})
const animation = computed(() => {
  const image = animations[`../img/animations/${teamImageName(props.team.id)}.gif`]
  if (!image) throw new Error(`Missing animation for team: ${props.team.id}`)
  return image
})

const attributes: { key: RatingAttribute; label: string }[] = [
  { key: 'agility', label: 'Agilidad' },
  { key: 'strength', label: 'Fuerza' },
  { key: 'resilience', label: 'Resistencia' },
  { key: 'ballHandling', label: 'Manejo de balón' },
  { key: 'easeOfUse', label: 'Facilidad de uso' },
]
</script>

<template>
  <article class="team-profile" aria-labelledby="team-profile-title" data-testid="team-profile">
    <header class="profile-header">
      <p class="eyebrow">Ficha de equipo</p>
      <h2 id="team-profile-title">{{ team.name }}</h2>
    </header>

    <details class="roster">
      <summary>Plantilla del equipo</summary>
      <div class="roster-table-scroll" tabindex="0" role="region" aria-label="Tabla de la plantilla; desplázate horizontalmente si es necesario">
        <table aria-describedby="roster-attributes-legend">
          <caption>Plantilla de {{ team.name }}</caption>
          <colgroup span="3"></colgroup>
          <colgroup span="5"></colgroup>
          <colgroup span="3"></colgroup>
          <thead>
            <tr>
              <th class="position-header" scope="col" rowspan="2">Posición</th>
              <th scope="col" rowspan="2">Máx.</th>
              <th scope="col" rowspan="2">Coste (mo)</th>
              <th scope="colgroup" colspan="5">Atributos</th>
              <th scope="col" rowspan="2">Habilidades iniciales</th>
              <th scope="col" rowspan="2">Primaria</th>
              <th scope="col" rowspan="2">Secundaria</th>
            </tr>
            <tr>
              <th scope="col" aria-label="Movimiento">MV</th>
              <th scope="col" aria-label="Fuerza">FU</th>
              <th scope="col" aria-label="Agilidad">AG</th>
              <th scope="col" aria-label="Pase">PS</th>
              <th scope="col" aria-label="Armadura">AR</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="player in roster.players" :key="player.position">
              <th scope="row">{{ player.position }}</th>
              <td>{{ player.maximum }}</td>
              <td>{{ player.cost }}</td>
              <td v-for="(value, index) in player.attributes.split(/\s*\/\s*/)" :key="index">{{ value }}</td>
              <td>{{ player.initialSkills }}</td>
              <td>{{ player.primary }}</td>
              <td>{{ player.secondary }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p v-for="restriction in roster.restrictions" :key="restriction"><strong>Restricción:</strong> {{ restriction }}</p>
      <p><strong>Leyenda:</strong> {{ rosterData.legend }}</p>
      <p id="roster-attributes-legend">
        <strong>Atributos (MV/FU/AG/PS/AR):</strong>
        MV = Movimiento · FU = Fuerza · AG = Agilidad · PS = Pase · AR = Armadura.
      </p>
    </details>
<section class="profile-ratings" aria-labelledby="ratings-title">
        <h3 id="ratings-title">Valoraciones</h3>
        <div class="rating-visuals">
          <RatingPentagon :ratings="team.ratings" />
          <img class="team-animation" :src="animation" alt="" data-testid="team-animation">
        </div>
        <!-- <dl class="rating-list">
          <div
            v-for="attribute in attributes"
            :key="attribute.key"
            class="rating-row"
            :data-testid="`rating-${attribute.key}`"
          >
            <dt>{{ attribute.label }}:</dt>
            <dd>{{ team.ratings[attribute.key] }} / 5</dd>
          </div>
        </dl>
        <p class="rating-explanation">
          En todos los atributos, 1 es la valoración menos favorable y 5 la más favorable.
          En facilidad de uso, 1 indica que el equipo es muy exigente para principiantes y 5
          que es más sencillo de aprender y utilizar; no indica la potencia competitiva del equipo.
        </p> -->
        <p class="rating-notice">
          Las valoraciones son orientativas y no son cifras oficiales del reglamento.
        </p>
      </section>
    <div class="profile-content">
      <div class="profile-description">
        <h3>Estilo de juego</h3>
        <p>{{ team.playStyle }}</p>
        <h3>Fortalezas</h3>
        <ul>
          <li v-for="strength in team.strengths" :key="strength">{{ strength }}</li>
        </ul>
        <h3>Debilidades</h3>
        <ul>
          <li v-for="weakness in team.weaknesses" :key="weakness">{{ weakness }}</li>
        </ul>
      </div>
    </div>
  </article>
</template>
