<script setup lang="ts">
import type { TeamSummary } from '../types/catalog'
import { teamImageName } from '../data/teamImages'

const images = import.meta.glob<string>('../img/*.png', {
  eager: true,
  query: '?url',
  import: 'default',
})

function teamImage(id: string): string {
  const image = images[`../img/${teamImageName(id)}.png`]
  if (!image) throw new Error(`Missing image for team: ${id}`)
  return image
}

defineProps<{
  teams: TeamSummary[]
  selectedId: string | null
}>()

const emit = defineEmits<{
  select: [id: string]
}>()
</script>

<template>
  <section aria-labelledby="catalog-title">
    <h2 id="catalog-title" class="section-title">Elige tu equipo</h2>
    <div class="team-grid">
      <button
        v-for="(team, index) in teams"
        :key="team.id"
        class="team-button"
        type="button"
        :style="{ '--team-transition': `team-card-${index}` }"
        :aria-pressed="team.id === selectedId"
        @click="emit('select', team.id)"
      >
        <img class="team-image" :src="teamImage(team.id)" alt="">
        {{ team.name }}
      </button>
    </div>
  </section>
</template>

<style scoped>
.team-image {
  display: block;
  width: 100%;
  height: auto;
  margin-bottom: .5rem;
  image-rendering: pixelated;
}
</style>
