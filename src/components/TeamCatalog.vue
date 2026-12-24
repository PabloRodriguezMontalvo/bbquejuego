<script setup lang="ts">
import { computed, ref } from 'vue'
import type { TeamSummary } from '../types/catalog'
import { teamColors } from '../data/teamColors'
import { teamImageName } from '../data/teamImages'
import { feetGap } from './spriteFeet'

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

const props = withDefaults(defineProps<{
  teams: TeamSummary[]
  selectedId: string | null
  rowSize?: number
}>(), { rowSize: 8 })

const emit = defineEmits<{
  select: [id: string]
}>()

const rows = computed(() => Array.from(
  { length: Math.ceil(props.teams.length / props.rowSize) },
  (_, row) => props.teams.slice(row * props.rowSize, (row + 1) * props.rowSize),
))

// Back rows are narrower and smaller; alternate rows are staggered so heads fall between name plates.
function rowStyle(index: number) {
  const nearness = index / Math.max(1, rows.value.length - 1)
  return {
    '--depth': .86 + nearness * .14,
    '--row-width': `${88 + nearness * 9}%`,
    '--layer': index * 2 + 1,
    '--stagger': index % 2 === 0 ? -.2 : .2,
  }
}

const grid = ref<HTMLElement | null>(null)

function teamButtons(): HTMLButtonElement[] {
  return Array.from(grid.value?.querySelectorAll<HTMLButtonElement>('.team-button') ?? [])
}

function findButton(id: string) {
  return teamButtons().find((button) => button.dataset.teamId === id)
}

// Arrow keys walk the field; Tab keeps visiting every player.
function moveFocus(event: KeyboardEvent) {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
  const buttons = teamButtons()
  const index = buttons.indexOf(event.target as HTMLButtonElement)
  if (index < 0) return

  const inFirstRow = buttons.filter((button) => button.offsetTop === buttons[0]!.offsetTop).length
  // Without layout information every button reports the same offset.
  const columns = inFirstRow === buttons.length ? props.rowSize : inFirstRow
  const targets: Record<string, number> = {
    ArrowLeft: index - 1,
    ArrowRight: index + 1,
    ArrowUp: index - columns,
    ArrowDown: index + columns,
    Home: 0,
    End: buttons.length - 1,
  }
  const next = buttons[targets[event.key] ?? -1]
  if (!next) return
  event.preventDefault()
  next.focus()
}

/** Middle of the player's sprite in layout coordinates, ignoring camera transforms. */
function playerCenter(id: string): { x: number; y: number } | null {
  const sprite = findButton(id)?.querySelector<HTMLElement>('.team-image')
  if (!sprite) return null
  let x = sprite.offsetWidth / 2
  let y = sprite.offsetHeight / 2
  for (let node: HTMLElement | null = sprite; node; node = node.offsetParent as HTMLElement | null) {
    x += node.offsetLeft
    y += node.offsetTop
  }
  return { x, y }
}

function focusTeam(id: string) {
  // The camera may still be zoomed, so only the scrolling mobile field should move to the player.
  const scrollable = grid.value?.parentElement
  findButton(id)?.focus({ preventScroll: !scrollable || scrollable.scrollHeight <= scrollable.clientHeight })
}

defineExpose({ focusTeam, playerCenter })
</script>

<template>
  <section class="field" aria-labelledby="catalog-title" :style="{ '--rows': rows.length, '--per-row': rowSize }">
    <h2 id="catalog-title" class="sr-only">Elige tu equipo</h2>
    <div
      ref="grid"
      class="field-grid"
      :class="{ 'has-selection': selectedId !== null }"
      @keydown="moveFocus"
    >
      <div v-for="(row, rowIndex) in rows" :key="rowIndex" class="field-row" :style="rowStyle(rowIndex)">
        <button
          v-for="(team, index) in row"
          :key="team.id"
          class="team-button"
          type="button"
          :data-team-id="team.id"
          :style="{
            '--gap': feetGap(team.id),
            '--delay': `${-((rowIndex * rowSize + index) * 0.37) % 2}s`,
            '--team-color': teamColors[team.id]?.[0],
          }"
          :aria-pressed="team.id === selectedId"
          @click="emit('select', team.id)"
        >
          <span class="player">
            <span class="spotlight"></span>
            <span class="ground-shadow"></span>
            <img class="team-image" :src="teamImage(team.id)" alt="">
            <span class="hit-area"></span>
          </span>
          <span class="name-plate">{{ team.name }}</span>
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Buttons, rows and players avoid z-index and transforms on purpose: that way
   front sprites overlap back ones while every name plate stays on top. */
.field {
  --pitch: calc((100dvh - var(--grass-y) - 2rem) / (var(--rows) - 1));
  --column: calc(100vw / (var(--per-row) + .7));
  --sprite: min(calc(var(--pitch) * 1.22), var(--column), 12rem);

  position: absolute;
  left: 0;
  right: 0;
  top: calc(var(--grass-y) + 1.75rem - var(--pitch));
  height: calc(var(--pitch) * var(--rows));
}

.field-row {
  position: relative;
  left: calc(var(--column) * var(--stagger));
  display: flex;
  width: var(--row-width);
  height: var(--pitch);
  margin-inline: auto;
}

.team-button {
  --size: calc(var(--sprite) * var(--depth));

  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  min-width: 0;
  height: 100%;
  padding: 0;
  border: 0;
  background: none;
  color: #fff;
  font: inherit;
  cursor: pointer;
  scroll-margin: calc(var(--sprite) * .5);
  -webkit-tap-highlight-color: transparent;
}

.team-button:focus {
  outline: none;
}

.player {
  position: relative;
  width: var(--size);
  height: 0;
}

.player > * {
  position: absolute;
  bottom: 0;
  pointer-events: none;
}

.team-image {
  left: 0;
  z-index: calc(var(--layer) + 1);
  display: block;
  width: var(--size);
  height: var(--size);
  image-rendering: pixelated;
  transform-origin: 50% 100%;
  translate: 0 calc(var(--gap) * var(--size));
}

.player > .hit-area {
  left: 20%;
  z-index: calc(var(--layer) + 1);
  width: 60%;
  height: calc(var(--size) * .8);
  pointer-events: auto;
}

.ground-shadow {
  left: 16%;
  z-index: var(--layer);
  width: 68%;
  height: calc(var(--size) * .14);
  border-radius: 50%;
  background: radial-gradient(closest-side, rgb(0 0 0 / .6), transparent);
  translate: 0 35%;
}

.spotlight {
  left: -10%;
  z-index: var(--layer);
  width: 120%;
  height: calc(var(--size) * 1.35);
  background:
    radial-gradient(50% 9% at 50% 93%, rgb(255 224 150 / .95), var(--team-color) 60%, transparent 100%),
    linear-gradient(rgb(255 200 110 / 0), rgb(255 200 110 / .45) 92%, transparent);
  clip-path: polygon(34% 0, 66% 0, 100% 90%, 82% 100%, 18% 100%, 0 90%);
  mix-blend-mode: screen;
  opacity: 0;
  translate: 0 7%;
}

.name-plate {
  position: relative;
  z-index: 20;
  max-width: calc(100% - .2rem);
  padding: .05rem .45rem;
  border: 2px solid var(--wood-dark);
  border-inline: 3px solid var(--iron);
  border-bottom: 3px solid var(--team-color);
  background: linear-gradient(#6b3d1a, #381e0c);
  color: #fbeecb;
  font-family: "Rodchenko Condensed", "Arial Narrow", sans-serif;
  font-size: clamp(.85rem, calc(var(--column) * .11), 1.25rem);
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: .02em;
  overflow-wrap: anywhere;
  text-shadow: 1px 1px 0 #000;
  box-shadow: 0 0 0 1px #9a7038, 2px 3px 0 1px rgb(0 0 0 / .45);
}

.has-selection .team-button:not([aria-pressed="true"], :hover, :focus-visible) .team-image {
  filter: brightness(.55) saturate(.7);
}

.team-button:is(:hover, :focus-visible) .team-image,
.team-button[aria-pressed="true"] .team-image {
  /* Above the neighbours' name plates; it ignores the pointer, so they stay clickable. */
  z-index: 22;
  scale: 1.18;
  translate: 0 calc(var(--gap) * var(--size) * 1.18 + .2rem);
  filter: brightness(1.12) drop-shadow(0 0 2px #fff3bd) drop-shadow(0 0 10px var(--team-color));
}

.team-button:is(:hover, :focus-visible) .spotlight,
.team-button[aria-pressed="true"] .spotlight {
  opacity: 1;
}

.team-button:is(:hover, :focus-visible) .name-plate {
  z-index: 25;
  border-color: var(--gold);
  color: var(--gold);
}

.team-button:focus-visible .name-plate {
  outline: 3px solid #fff;
  outline-offset: 2px;
}

.team-button[aria-pressed="true"] .name-plate {
  z-index: 25;
  border-color: var(--gold) var(--gold) var(--team-color);
  background: var(--parchment);
  color: var(--ink);
  text-shadow: none;
}

.team-button[aria-pressed="true"] .name-plate::before {
  content: "▶ " / "";
}

@media (prefers-reduced-motion: no-preference) {
  .team-image {
    animation: idle 1.4s steps(3, jump-none) var(--delay) infinite alternate;
    transition: scale 160ms ease-out, translate 160ms ease-out, filter 200ms;
  }

  .spotlight {
    transition: opacity 180ms;
  }

  .team-button:active .team-image {
    scale: 1.08;
  }
}

@keyframes idle {
  from { transform: none; }
  to { transform: translateY(-3px) scaleY(1.015); }
}

/* Wide windows with four rows have room for long names to stay on one line. */
@media (min-width: 1200px) and (min-height: 720px) {
  .name-plate {
    max-width: none;
    white-space: nowrap;
  }
}

@media (max-width: 899px), (max-height: 559px), (orientation: portrait) {
  .field {
    --sprite: 7rem;

    top: max(9.5rem, calc(var(--grass-y) - 1rem));
    bottom: 0;
    height: auto;
    overflow: hidden auto;
    overscroll-behavior: contain;
  }

  .field-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(6.75rem, 1fr));
    gap: .25rem 0;
    padding: .5rem .5rem 1.5rem;
  }

  .field-row {
    display: contents;
  }

  .team-button {
    --size: var(--sprite);
    --layer: 1;

    height: calc(var(--sprite) + 2.5rem);
  }

  .name-plate {
    font-size: .95rem;
  }
}

@media (max-height: 559px) {
  .field {
    top: max(8rem, var(--grass-y));
  }
}
</style>
