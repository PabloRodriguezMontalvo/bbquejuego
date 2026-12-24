<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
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
const crowdRows = [{ top: 20.2, height: 8 }, { top: 34.6, height: 9.6 }]

function randomSpot() {
  const row = crowdRows[Math.random() < 0.45 ? 0 : 1]!
  return { left: 1 + Math.random() * 98, top: row.top + Math.random() * row.height }
}

const flashes = ref(Array.from({ length: 18 }, () => ({
  ...randomSpot(),
  delay: -Math.random() * 8,
  duration: 2.5 + Math.random() * 6,
})))

function moveFlash(index: number) {
  Object.assign(flashes.value[index]!, randomSpot())
}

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
        v-for="(flash, index) in flashes"
        :key="index"
        class="camera-flash"
        :style="{
          left: `${flash.left}%`,
          top: `${flash.top}%`,
          animationDelay: `${flash.delay}s`,
          animationDuration: `${flash.duration}s`,
        }"
        @animationiteration="moveFlash(index)"
      ></span>

      <span class="light-beam beam-left"></span>
      <span class="light-beam beam-right"></span>
      <span class="floodlight floodlight-left"></span>
      <span class="floodlight floodlight-right"></span>
    </div>
  </div>
</template>

<style scoped>
.backdrop {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  /* Night sky above the image and pitch stripes below it, for tall screens. */
  background:
    linear-gradient(#02113c 0 var(--grass-y), transparent var(--grass-y)),
    repeating-linear-gradient(90deg, #2f6b27 0 4.5rem, #3c7a2b 4.5rem 9rem);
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
  background: linear-gradient(100deg, transparent 40%, rgb(255 226 170 / .35) 50%, transparent 60%);
  background-size: 300% 100%;
  mix-blend-mode: soft-light;
}

.camera-flash {
  width: .9%;
  aspect-ratio: 1;
  translate: -50% -50%;
  background:
    linear-gradient(#fff, #fff) center / 100% 18% no-repeat,
    linear-gradient(#fff, #fff) center / 18% 100% no-repeat,
    radial-gradient(circle, #fff 0 20%, rgb(190 220 255 / .7) 35%, transparent 70%);
  opacity: 0;
}

.floodlight {
  top: 6.6%;
  width: 17%;
  aspect-ratio: 1;
  translate: -50% -50%;
  background: radial-gradient(closest-side, rgb(255 244 205 / .7), rgb(255 214 140 / .25) 40%, transparent);
  mix-blend-mode: screen;
  opacity: .8;
}

.floodlight-left {
  left: 9.3%;
}

.floodlight-right {
  left: 90.5%;
}

.light-beam {
  top: 6.6%;
  width: 34%;
  height: 80%;
  background: linear-gradient(rgb(255 240 200 / .22), transparent 90%);
  clip-path: polygon(44% 0, 56% 0, 100% 100%, 0 100%);
  mix-blend-mode: screen;
  translate: -50% 0;
  transform-origin: 50% 0;
}

.beam-left {
  left: 9.3%;
  rotate: -24deg;
}

.beam-right {
  left: 90.5%;
  rotate: 24deg;
}

@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .scene {
    scale: 1.025;
    translate: calc(var(--parallax-x, 0) * -12px) calc(var(--parallax-y, 0) * -6px);
    transition: translate 250ms ease-out;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .floodlight {
    animation: flicker 6s steps(1, end) infinite;
  }

  .floodlight-right {
    animation-delay: -2.7s;
  }

  .beam-left {
    animation: sweep-left 9s ease-in-out infinite alternate;
  }

  .beam-right {
    animation: sweep-right 11s ease-in-out infinite alternate;
  }

  .camera-flash {
    animation: camera-flash linear infinite;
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
  .stand-glow {
    transition: none;
  }
}

@keyframes flicker {
  0%, 46%, 50%, 82%, 100% { opacity: .85; }
  48% { opacity: .45; }
  60% { opacity: 1; }
  84% { opacity: .6; }
}

@keyframes sweep-left {
  to { rotate: -38deg; }
}

@keyframes sweep-right {
  to { rotate: 38deg; }
}

@keyframes camera-flash {
  0%, 92%, 100% { opacity: 0; scale: .4; }
  94% { opacity: 1; scale: 1.4; }
  97% { opacity: .2; scale: 1; }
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
