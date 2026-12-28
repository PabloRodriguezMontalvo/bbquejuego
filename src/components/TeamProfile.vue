<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import RatingPentagon from './RatingPentagon.vue'
import { profileTabs } from './profileTabs'
import type { ProfileTab } from './profileTabs'
import { getRoster, rosterData } from '../data/rosters'
import { getTeamRecommendation, initialBudget } from '../data/teamRecommendations'
import { teamImageName } from '../data/teamImages'
import type { Team } from '../types/catalog'

const props = defineProps<{ team: Team; modal?: boolean }>()
const emit = defineEmits<{ close: [] }>()
const tab = defineModel<ProfileTab>('tab', { default: 'ficha' })
const roster = computed(() => getRoster(props.team.name))
const recommendation = computed(() => getTeamRecommendation(props.team))
const moneyFormatter = new Intl.NumberFormat('es-ES')
const animations = import.meta.glob<string>('../img/animations/*.gif', {
  eager: true,
  query: '?url',
  import: 'default',
})

function formatMoney(value: number): string {
  const formatted = moneyFormatter.format(value).replace(/^(\d)(\d{3})$/, '$1.$2')
  return `${formatted} MO`
}
const animation = computed(() => {
  const image = animations[`../img/animations/${teamImageName(props.team.id)}.gif`]
  if (!image) throw new Error(`Missing animation for team: ${props.team.id}`)
  return image
})

const body = ref<HTMLElement | null>(null)
const closeButton = ref<HTMLButtonElement | null>(null)
const tabList = ref<HTMLElement | null>(null)

watch([() => props.team.id, tab], () => {
  if (body.value) body.value.scrollTop = 0
})

function moveTab(event: KeyboardEvent, index: number) {
  const last = profileTabs.length - 1
  const targets: Record<string, number> = {
    ArrowLeft: index === 0 ? last : index - 1,
    ArrowRight: index === last ? 0 : index + 1,
    Home: 0,
    End: last,
  }
  const next = targets[event.key]
  if (next === undefined) return
  event.preventDefault()
  tab.value = profileTabs[next]!.id
  tabList.value?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus()
}

defineExpose({ focusClose: () => closeButton.value?.focus() })
</script>

<template>
  <article
    class="team-profile"
    :role="modal ? 'dialog' : undefined"
    :aria-modal="modal || undefined"
    aria-labelledby="team-profile-title"
    data-testid="team-profile"
  >
    <header class="profile-header">
      <div>
        <p class="eyebrow">Ficha de equipo</p>
        <h2 id="team-profile-title">{{ team.name }}</h2>
      </div>
      <button ref="closeButton" class="close-button" type="button" @click="emit('close')">
        Cerrar <span aria-hidden="true">✕</span>
      </button>
    </header>

    <div ref="tabList" class="profile-tabs" role="tablist" aria-label="Secciones de la ficha">
      <button
        v-for="(item, index) in profileTabs"
        :id="`profile-tab-${item.id}`"
        :key="item.id"
        type="button"
        role="tab"
        :aria-selected="tab === item.id"
        :aria-controls="`profile-panel-${item.id}`"
        :tabindex="tab === item.id ? 0 : -1"
        @click="tab = item.id"
        @keydown="moveTab($event, index)"
      >
        {{ item.label }}
      </button>
    </div>

    <div ref="body" class="profile-body">
      <div
        v-show="tab === 'ficha'"
        id="profile-panel-ficha"
        role="tabpanel"
        aria-labelledby="profile-tab-ficha"
        tabindex="0"
      >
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

      <div
        v-show="tab === 'plantilla'"
        id="profile-panel-plantilla"
        class="roster"
        role="tabpanel"
        aria-labelledby="profile-tab-plantilla"
        tabindex="0"
      >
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
      </div>

      <div
        v-show="tab === 'recomendado'"
        id="profile-panel-recomendado"
        class="roster recommendation"
        role="tabpanel"
        aria-labelledby="profile-tab-recomendado"
        tabindex="0"
        data-testid="team-recommendation"
      >
        <h3>Equipo inicial recomendado</h3>
        <p>
          <strong>Presupuesto inicial:</strong> {{ formatMoney(initialBudget) }}.
          Propuesta orientativa; no incluye estrellas ni incentivos.
        </p>
        <p><strong>Jugadores:</strong> {{ recommendation.playerCount }} / 16</p>
        <div
          class="recommendation-table-scroll"
          tabindex="0"
          role="region"
          aria-label="Jugadores recomendados; desplázate horizontalmente si es necesario"
        >
          <table>
            <caption>Plantilla recomendada de {{ team.name }}</caption>
            <thead>
              <tr>
                <th scope="col">Posición</th>
                <th scope="col">Cantidad</th>
                <th scope="col">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="player in recommendation.players" :key="player.position">
                <th scope="row">{{ player.position }}</th>
                <td>{{ player.count }}</td>
                <td>{{ formatMoney(player.totalCost) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div
          class="recommendation-table-scroll"
          tabindex="0"
          role="region"
          aria-label="Costes de segundas oportunidades y Staff; desplázate horizontalmente si es necesario"
        >
          <table>
            <caption>Segundas oportunidades y Staff</caption>
            <thead>
              <tr>
                <th scope="col">Concepto</th>
                <th scope="col">Cantidad</th>
                <th scope="col">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              <tr v-if="recommendation.rerolls > 0">
                <th scope="row">Segundas oportunidades (RR)</th>
                <td>{{ recommendation.rerolls }}</td>
                <td>{{ formatMoney(recommendation.rerollCost) }}</td>
              </tr>
              <tr v-for="item in recommendation.staff" :key="item.label">
                <th scope="row">{{ item.label }}</th>
                <td>{{ item.count }}</td>
                <td>{{ formatMoney(item.totalCost) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p><strong>Total recomendado:</strong> {{ formatMoney(recommendation.totalCost) }}</p>
        <p><strong>Tesorería restante:</strong> {{ formatMoney(recommendation.remainingBudget) }}</p>
        <p class="recommendation-notice">
          Propuesta editorial basada en los costes y límites de la plantilla; puede ajustarse a las
          reglas particulares de cada liga.
        </p>
      </div>
    </div>
  </article>
</template>
