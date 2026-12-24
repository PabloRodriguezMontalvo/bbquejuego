<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import stadium from '../img/stadium.webp'
import type { TeamColors } from '../data/teamColors'

const props = defineProps<{ colors?: TeamColors | null }>()

// The last colours are kept so the tint can fade out instead of vanishing.
const tint = ref<TeamColors | null>(null)
watch(() => props.colors, (colors) => {
  if (colors) tint.value = colors
}, { immediate: true })

const waveSegments = 10
// Crowd rows inside the image, as percentages of its height.
const crowdRows = [{ top: 20.8, height: 6.6 }, { top: 34.6, height: 7 }]

function between(minimum: number, maximum: number) {
  return minimum + Math.random() * (maximum - minimum)
}

// Flame positions as percentages of the artwork.
function fireRow(kind: 'brazier' | 'torch' | 'lantern', top: number, lefts: number[]) {
  return lefts.map((left) => ({ kind, left, top, delay: -between(0, 3), duration: between(.8, 1.9) }))
}

const fires = [
  ...fireRow('brazier', 3.4, [8.7, 90.7]),
  ...fireRow('torch', 31.7, [.5, 13.8, 17.5, 29.8, 36.8, 47, 52.2, 63.5, 70.3, 82.7, 86.2, 99.3]),
  ...fireRow('torch', 43.8, [3.7, 45.4, 54.2, 96.2]),
  ...fireRow('lantern', 25.9, [13, 33.8, 66, 86.7]),
  ...fireRow('lantern', 40.3, [15.9, 32.8, 67, 84.2]),
]

// Braziers throw a steady stream of embers; torches only spit a spark now and then.
const embers = fires.filter((fire) => fire.kind !== 'lantern').flatMap((fire) => Array.from(
  { length: fire.kind === 'brazier' ? 9 : 1 },
  () => ({
    kind: fire.kind,
    left: fire.left + between(-.5, .5),
    top: fire.top,
    drift: between(-1.6, 1.6),
    delay: -between(0, 9),
    duration: fire.kind === 'brazier' ? between(1.8, 3.6) : between(5, 11),
  }),
))

// Supporters' pennants, which change to the chosen team's colours.
const pennants = Array.from({ length: 16 }, (_, index) => {
  const row = crowdRows[index % 2]!
  return {
    left: (index + between(.15, .85)) * 100 / 16,
    top: row.top + between(.5, row.height - 2.5),
    delay: -between(0, 3),
    duration: between(1.1, 2.2),
  }
})
const pennantColors = computed<TeamColors>(() => props.colors ?? ['#8f2420', '#2c4a7c'])

function trackPointer(event: PointerEvent) {
  if (event.pointerType !== 'mouse') return
  const { style } = document.documentElement
  style.setProperty('--parallax-x', ((event.clientX / window.innerWidth) * 2 - 1).toFixed(3))
  style.setProperty('--parallax-y', ((event.clientY / window.innerHeight) * 2 - 1).toFixed(3))
}

onMounted(() => window.addEventListener('pointermove', trackPointer, { passive: true }))
onBeforeUnmount(() => window.removeEventListener('pointermove', trackPointer))
</script>

<template>
  <div class="backdrop" aria-hidden="true">
    <div class="scene">
      <img class="scene-image" :src="stadium" alt="">

      <template v-for="(row, rowIndex) in crowdRows" :key="rowIndex">
        <span
          v-for="segment in waveSegments"
          :key="segment"
          class="crowd-wave"
          :style="{
            left: `${(segment - 1) * 100 / waveSegments}%`,
            top: `${row.top}%`,
            width: `${100 / waveSegments}%`,
            height: `${row.height}%`,
            backgroundImage: `url(${stadium})`,
            backgroundPosition: `calc(var(--scene-w) * ${-(segment - 1) / waveSegments}) calc(var(--scene-h) * ${-row.top / 100})`,
            animationDelay: `${segment * 0.18 + rowIndex * 0.09}s`,
          }"
        ></span>
      </template>

      <div class="stand-tint" :class="{ active: colors }">
        <span class="tint-primary" :style="{ backgroundColor: tint?.[0] }"></span>
        <span class="tint-secondary" :style="{ backgroundColor: tint?.[1] }"></span>
      </div>
      <div class="stand-glow" :class="{ active: colors }" :style="{ '--glow': tint?.[0] }"></div>
      <div class="shimmer"></div>

      <span
        v-for="(pennant, index) in pennants"
        :key="`pennant-${index}`"
        class="pennant"
        :style="{
          left: `${pennant.left}%`,
          top: `${pennant.top}%`,
          '--cloth': pennantColors[index % 4 < 2 ? 0 : 1],
          '--delay': `${pennant.delay}s`,
          '--duration': `${pennant.duration}s`,
        }"
      ></span>

      <!-- Fires are drawn after the tint so they keep their own colour. -->
      <template v-for="(fire, index) in fires" :key="`fire-${index}`">
        <span
          class="fire-glow"
          :class="fire.kind"
          :style="{ left: `${fire.left}%`, top: `${fire.top}%`, '--delay': `${fire.delay}s`, '--duration': `${fire.duration * 1.6}s` }"
        ></span>
        <span
          class="flame"
          :class="fire.kind"
          :style="{ left: `${fire.left}%`, top: `${fire.top}%`, '--delay': `${fire.delay}s`, '--duration': `${fire.duration}s` }"
        ></span>
      </template>
      <span
        v-for="(ember, index) in embers"
        :key="`ember-${index}`"
        class="ember"
        :class="ember.kind"
        :style="{
          left: `${ember.left}%`,
          top: `${ember.top}%`,
          '--drift': ember.drift,
          '--delay': `${ember.delay}s`,
          '--duration': `${ember.duration}s`,
        }"
      ></span>
    </div>
    <div class="pitch-extension"></div>
  </div>
</template>

<style scoped>
.backdrop {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  /* Night sky and grass colours while the artwork loads or parallax shifts it. */
  background: linear-gradient(#021437 0 var(--grass-y), #3b4a1e 0);
}

.pitch-extension {
  display: none;
}

/* On small or portrait screens the scene ends mid-window, so the grass half of the
   artwork is enlarged to run from the barrier down to the bottom edge. */
@media (max-width: 899px), (max-height: 559px), (orientation: portrait) {
  .pitch-extension {
    display: block;
    position: absolute;
    top: var(--grass-y);
    right: 0;
    bottom: 0;
    left: 0;
    /* The grass is the lower 51% of the 3:2 image: 1.5 / 0.51 = 2.942. */
    background: url('../img/stadium.webp') center bottom no-repeat;
    background-size: max(100%, calc((100dvh - var(--grass-y)) * 2.942)) auto;
    image-rendering: pixelated;
  }
}

.scene {
  position: absolute;
  left: var(--scene-left);
  top: var(--scene-top);
  width: var(--scene-w);
  height: var(--scene-h);
}

.scene > * {
  position: absolute;
}

.scene-image {
  inset: 0;
  width: 100%;
  height: 100%;
  image-rendering: pixelated;
}

.crowd-wave {
  background-size: var(--scene-w) var(--scene-h);
  image-rendering: pixelated;
}

.stand-tint,
.stand-glow,
.shimmer {
  left: 0;
  top: 18.5%;
  width: 100%;
  height: 29%;
}

.stand-tint {
  /* Full colour on the crowd, lighter on the wooden rails and barrier. */
  mask-image: linear-gradient(transparent, #000 8%, #000 30%, rgb(0 0 0 / .3) 37%, rgb(0 0 0 / .3) 52%, #000 58%, #000 79%, rgb(0 0 0 / .3) 85%, transparent);
  mix-blend-mode: color;
  opacity: 0;
  transition: opacity 700ms ease;
}

.stand-tint span {
  position: absolute;
  inset: 0;
  transition: background-color 700ms ease;
}

.tint-secondary {
  mask-image: repeating-linear-gradient(90deg, transparent 0 12.5%, #000 12.5% 25%);
}

.stand-tint.active {
  opacity: .92;
}

.stand-glow {
  background: linear-gradient(transparent, var(--glow) 45%, transparent);
  mix-blend-mode: soft-light;
  opacity: 0;
  transition: opacity 700ms ease;
}

.stand-glow.active {
  opacity: 1;
}

.shimmer {
  background: linear-gradient(100deg, transparent 40%, rgb(255 186 110 / .35) 50%, transparent 60%);
  background-size: 300% 100%;
  mix-blend-mode: soft-light;
}

.pennant {
  width: 1.3%;
  aspect-ratio: 5 / 7;
  border-left: max(2px, calc(var(--scene-w) * .0014)) solid #2a170c;
}

.pennant::after {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 58%;
  background: var(--cloth);
  clip-path: polygon(0 0, 100% 8%, 68% 50%, 100% 92%, 0 100%);
  transform-origin: 0 50%;
  transition: background-color 700ms ease;
}

.fire-glow,
.flame {
  translate: -50% -50%;
}

.fire-glow {
  width: 5.5%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(closest-side, rgb(255 168 62 / .6), rgb(255 104 24 / .22) 48%, transparent);
  mix-blend-mode: screen;
  opacity: .8;
}

.flame {
  width: .75%;
  aspect-ratio: 3 / 4;
  border-radius: 50% 50% 50% 50% / 68% 68% 32% 32%;
  background: radial-gradient(75% 65% at 50% 70%, #fff6b8 0 22%, #ffb52e 48%, #e2521a 72%, transparent 100%);
  transform-origin: 50% 90%;
}

.fire-glow.brazier {
  width: 17%;
}

.flame.brazier {
  width: 2.5%;
}

.fire-glow.lantern {
  width: 3.4%;
}

.flame.lantern {
  width: .6%;
}

.ember {
  width: .22%;
  aspect-ratio: 1;
  background: #ffc457;
  box-shadow: 0 0 .25rem #ff7a1f;
  opacity: 0;
  --rise: -.05;
}

.ember.brazier {
  width: .28%;
  --rise: -.085;
}

@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .scene {
    scale: 1.025;
    transform-origin: 50% 0;
    translate: calc(var(--parallax-x, 0) * -12px) calc(var(--parallax-y, 0) * -6px);
    transition: translate 250ms ease-out;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .flame {
    animation: flame var(--duration) steps(2, jump-none) var(--delay) infinite;
  }

  .fire-glow {
    animation: firelight var(--duration) ease-in-out var(--delay) infinite;
  }

  .ember.brazier {
    animation: ember var(--duration) linear var(--delay) infinite;
  }

  .ember.torch {
    animation: spark var(--duration) linear var(--delay) infinite;
  }

  .pennant::after {
    animation: pennant var(--duration) steps(3, jump-none) var(--delay) infinite alternate;
  }

  .crowd-wave {
    animation: crowd-wave 4.5s steps(2, jump-none) infinite;
  }

  .shimmer {
    animation: shimmer 7s linear infinite;
  }
}

@media (prefers-reduced-motion: reduce) {
  .stand-tint,
  .stand-tint span,
  .stand-glow,
  .pennant::after {
    transition: none;
  }
}

@keyframes flame {
  0%, 100% { transform: scale(1) skewX(0); }
  13% { transform: scale(.86, 1.2) skewX(5deg); }
  29% { transform: scale(1.08, .9) skewX(-3deg); }
  44% { transform: scale(.92, 1.12) skewX(-7deg); }
  61% { transform: scale(1.12, 1.02) skewX(2deg); }
  83% { transform: scale(.9, .94) skewX(6deg); }
}

@keyframes firelight {
  0%, 100% { opacity: .8; scale: 1; }
  17% { opacity: 1; scale: 1.08; }
  38% { opacity: .62; scale: .94; }
  55% { opacity: .9; scale: 1.02; }
  71% { opacity: .68; scale: .97; }
}

@keyframes ember {
  0% { opacity: 0; translate: 0 0; }
  10% { opacity: 1; }
  55% { translate: calc(var(--scene-w) * var(--drift) * .006) calc(var(--scene-h) * var(--rise) * .6); }
  100% { opacity: 0; translate: calc(var(--scene-w) * var(--drift) * .011) calc(var(--scene-h) * var(--rise)); }
}

@keyframes spark {
  0%, 82% { opacity: 0; translate: 0 0; }
  84% { opacity: 1; }
  100% { opacity: 0; translate: calc(var(--scene-w) * var(--drift) * .006) calc(var(--scene-h) * var(--rise)); }
}

@keyframes pennant {
  from { transform: skewY(-9deg) scaleX(1); }
  to { transform: skewY(9deg) scaleX(.78); }
}

@keyframes crowd-wave {
  0%, 14%, 100% { translate: 0 0; }
  7% { translate: 0 -6%; }
}

@keyframes shimmer {
  from { background-position: 150% 0; }
  to { background-position: -50% 0; }
}
</style>
