<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { RatingAttribute, Ratings } from '../types/catalog'

const props = defineProps<{ ratings: Ratings }>()

const axes: { key: RatingAttribute; label: string; x: number; y: number; anchor: 'start' | 'middle' | 'end'; lines: string[] }[] = [
  { key: 'agility', label: 'Agilidad', x: 200, y: 58, anchor: 'middle', lines: ['Agilidad'] },
  { key: 'strength', label: 'Fuerza', x: 315, y: 159, anchor: 'start', lines: ['Fuerza'] },
  { key: 'resilience', label: 'Resistencia', x: 274, y: 318, anchor: 'start', lines: ['Resistencia'] },
  { key: 'ballHandling', label: 'Manejo de balón', x: 125, y: 318, anchor: 'end', lines: ['Manejo de ', 'balón'] },
  { key: 'easeOfUse', label: 'Facilidad de uso', x: 105, y: 138, anchor: 'end', lines: ['Facilidad ', 'de uso'] },
]

const center = 200
const radius = 105

function point(index: number, value: number) {
  const angle = index * 2 * Math.PI / axes.length
  const distance = radius * value / 5
  return [center + Math.sin(angle) * distance, center - Math.cos(angle) * distance]
}

function polygon(values: number[]) {
  return values.map((value, index) => point(index, value).join(',')).join(' ')
}

const scalePoints = polygon(axes.map(() => 5))
const ratingPoints = computed(() => polygon(axes.map(({ key }) => props.ratings[key])))
const ratingPolygon = ref<SVGPolygonElement | null>(null)
const ratingAnimation = ref<SVGAnimateElement | null>(null)

watch(ratingPoints, (nextPoints) => {
  const shape = ratingPolygon.value
  const animation = ratingAnimation.value
  if (!shape || !animation) return

  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    animation.endElement?.()
    return
  }

  const displayed = shape.animatedPoints
  const from = displayed && displayed.numberOfItems
    ? Array.from({ length: displayed.numberOfItems }, (_, index) => {
        const point = displayed.getItem(index)
        return `${point.x},${point.y}`
      }).join(' ')
    : shape.getAttribute('points')

  if (!from || typeof animation.beginElement !== 'function') return
  animation.setAttribute('from', from)
  animation.setAttribute('to', nextPoints)
  animation.beginElement()
})
</script>

<template>
  <svg class="rating-chart" viewBox="0 0 400 400" aria-hidden="true" focusable="false">
    <polygon
      v-for="level in 4"
      :key="level"
      class="chart-grid"
      :points="polygon(axes.map(() => level))"
    />
    <polygon class="chart-grid chart-boundary" data-testid="rating-scale" :points="scalePoints" />
    <line
      v-for="(axis, index) in axes"
      :key="axis.key"
      class="chart-axis"
      :x1="center"
      :y1="center"
      :x2="point(index, 5)[0]"
      :y2="point(index, 5)[1]"
    />
    <polygon ref="ratingPolygon" class="chart-value" data-testid="rating-polygon" :points="ratingPoints">
      <animate ref="ratingAnimation" attributeName="points" begin="indefinite" dur="600ms" />
    </polygon>
    <text
      v-for="axis in axes"
      :key="axis.label"
      class="chart-label"
      :x="axis.x"
      :y="axis.y"
      :text-anchor="axis.anchor"
    >
      <tspan v-for="(line, index) in axis.lines" :key="line" :x="axis.x" :dy="index === 0 ? 0 : 17">{{ line }}</tspan>
    </text>
  </svg>
</template>
