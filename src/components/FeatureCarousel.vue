<template>
  <div
    class="feature-carousel"
    :class="[`accent-${accent}`, { 'is-mirrored': mirrored }]"
    role="region"
    aria-roledescription="carousel"
    :aria-label="ariaLabel"
    @keydown.left.prevent="prevSlide(true)"
    @keydown.right.prevent="nextSlide(true)"
  >
    <!-- Pill-shaped Tab Bar -->
    <div
      class="fc-tabs-outer mb-6"
      @mouseenter="isHovered = true"
      @mouseleave="isHovered = false"
    >
      <div
        ref="tabListRef"
        class="fc-tabs-pill"
        role="tablist"
        :aria-label="`${ariaLabel} tabs`"
      >
        <button
          v-for="(slide, idx) in slides"
          :key="slide.id || idx"
          :ref="(el) => setTabRef(el, idx)"
          :id="`fc-tab-${uid}-${idx}`"
          type="button"
          role="tab"
          class="fc-tab-btn"
          :class="{ 'is-active': idx === activeIndex }"
          :aria-selected="idx === activeIndex ? 'true' : 'false'"
          :aria-controls="`fc-panel-${uid}-${idx}`"
          :tabindex="idx === activeIndex ? 0 : -1"
          @click="selectSlide(idx)"
        >
          <span class="fc-tab-label">{{ slide.tabLabel }}</span>
        </button>

        <!-- Sliding Active Underline -->
        <span
          class="fc-tab-underline"
          :style="underlineStyle"
          aria-hidden="true"
        />
      </div>
    </div>

    <!-- Main Cream Feature Panel -->
    <div
      class="fc-panel"
      @touchstart.passive="onTouchStart"
      @touchend.passive="onTouchEnd"
    >
      <!-- Subtle Kente/Diamond Geometric SVG Pattern -->
      <svg
        v-if="showDecorations"
        class="fc-kente-pattern"
        viewBox="0 0 160 160"
        fill="none"
        aria-hidden="true"
      >
        <pattern :id="`kente-${uid}`" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M16 2 L30 16 L16 30 L2 16 Z" stroke="currentColor" stroke-width="1.2" />
          <path d="M16 9 L23 16 L16 23 L9 16 Z" stroke="currentColor" stroke-width="1" />
          <circle cx="16" cy="16" r="1.5" fill="currentColor" />
        </pattern>
        <rect width="160" height="160" :fill="`url(#kente-${uid})`" />
      </svg>

      <!-- Subtle Flying Swallow Birds SVG -->
      <div v-if="showDecorations" class="fc-birds" aria-hidden="true">
        <svg class="fc-bird fc-bird-1" viewBox="0 0 36 18" fill="none">
          <path d="M2 12C7 4 13 4 18 11C23 4 29 4 34 10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
        </svg>
        <svg class="fc-bird fc-bird-2" viewBox="0 0 36 18" fill="none">
          <path d="M3 13C8 6 13 6 18 12C23 6 28 6 33 11" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
        </svg>
        <svg class="fc-bird fc-bird-3 d-none d-sm-block" viewBox="0 0 36 18" fill="none">
          <path d="M4 12C9 6 14 7 18 11C22 7 27 6 32 10" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
        </svg>
      </div>

      <!-- Slide Content Grid -->
      <div
        :id="`fc-panel-${uid}-${activeIndex}`"
        role="tabpanel"
        :aria-labelledby="`fc-tab-${uid}-${activeIndex}`"
        aria-live="polite"
        class="fc-panel-grid"
      >
        <!-- Media Column (Stacked cross-fade for zero-gap smooth transitions) -->
        <div class="fc-media-col">
          <div class="fc-media-ambient" aria-hidden="true" />
          <div class="fc-media-stage">
            <div
              v-for="(slide, idx) in slides"
              :key="slide.id || idx"
              class="fc-media-frame"
              :class="{
                'is-active': idx === activeIndex,
                'is-cutout': slide.cutout,
              }"
              :aria-hidden="idx !== activeIndex"
            >
              <img
                v-if="slide.image"
                :src="slide.image"
                :alt="slide.alt || slide.title"
                class="fc-media-img"
                :style="{ objectPosition: slide.objectPosition || 'center center' }"
                loading="eager"
                decoding="async"
              />
              <div v-else class="fc-icon-medallion">
                <v-icon :icon="slide.icon || 'mdi-heart-outline'" size="64" color="#294C40" />
              </div>
            </div>
          </div>
        </div>

        <!-- Text Column -->
        <div class="fc-text-col">
          <transition name="fc-text" mode="out-in">
            <div :key="activeIndex" class="fc-text-inner">
              <span v-if="currentSlide.eyebrow" class="fc-eyebrow">
                {{ currentSlide.eyebrow }}
              </span>
              <h3 class="fc-slide-title">{{ currentSlide.title }}</h3>
              <div class="fc-title-accent" aria-hidden="true" />
              <p class="fc-slide-desc">{{ currentSlide.description }}</p>

              <router-link
                v-if="currentSlide.ctaText && currentSlide.ctaTo"
                :to="currentSlide.ctaTo"
                class="fc-cta-link"
              >
                <span>{{ currentSlide.ctaText }}</span>
                <v-icon icon="mdi-chevron-right" size="18" class="fc-cta-chevron" />
              </router-link>
            </div>
          </transition>
        </div>
      </div>

      <!-- Bottom Controls: Progress Dots + Pause + Prev/Next -->
      <div
        class="fc-controls"
        @mouseenter="isHovered = true"
        @mouseleave="isHovered = false"
      >
        <!-- Dotted Progress Connector -->
        <div class="fc-progress-group">
          <div class="fc-dots" role="tablist" aria-label="Slide progress">
            <template v-for="(slide, idx) in slides" :key="`prog-${idx}`">
              <button
                type="button"
                class="fc-dot-btn"
                :class="{
                  'is-active': idx === activeIndex,
                  'is-past': idx < activeIndex,
                }"
                :aria-label="`Go to ${slide.tabLabel}`"
                @click="selectSlide(idx)"
              >
                <span class="fc-dot-core">
                  <span
                    v-if="idx === activeIndex && !isPaused"
                    :key="`bar-${activeIndex}-${progressKey}`"
                    class="fc-dot-progress-fill"
                    :style="{ animationDuration: `${intervalMs}ms` }"
                  />
                </span>
              </button>
              <span
                v-if="idx < slides.length - 1"
                class="fc-dot-connector"
                :class="`connector-${idx % 3}`"
                aria-hidden="true"
              />
            </template>
          </div>

          <button
            v-if="!prefersReducedMotion && slides.length > 1"
            type="button"
            class="fc-pause-btn"
            :aria-label="userPaused ? 'Resume autoplay' : 'Pause autoplay'"
            :title="userPaused ? 'Resume autoplay' : 'Pause autoplay'"
            @click="togglePause"
          >
            <v-icon :icon="userPaused ? 'mdi-play' : 'mdi-pause'" size="16" />
          </button>
        </div>

        <!-- Round Prev / Next Buttons -->
        <div class="fc-nav-arrows">
          <button
            type="button"
            class="fc-arrow-btn fc-arrow-prev"
            aria-label="Previous slide"
            @click="prevSlide(true)"
          >
            <v-icon icon="mdi-arrow-left" size="20" />
          </button>
          <button
            type="button"
            class="fc-arrow-btn fc-arrow-next"
            aria-label="Next slide"
            @click="nextSlide(true)"
          >
            <v-icon icon="mdi-arrow-right" size="20" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted, onUnmounted, useId } from 'vue'

const props = defineProps({
  slides: {
    type: Array,
    required: true,
  },
  mirrored: {
    type: Boolean,
    default: false,
  },
  accent: {
    type: String,
    default: 'orange',
    validator: (v) => ['orange', 'terracotta'].includes(v),
  },
  intervalMs: {
    type: Number,
    default: 6500,
  },
  ariaLabel: {
    type: String,
    default: 'Featured highlights',
  },
  showDecorations: {
    type: Boolean,
    default: true,
  },
})

const uid = useId()
const activeIndex = ref(0)
const isHovered = ref(false)
const isFocused = ref(false)
const userPaused = ref(false)
const prefersReducedMotion = ref(false)
const progressKey = ref(0)

const tabListRef = ref(null)
const tabRefs = ref([])
const underlineStyle = ref({ width: '0px', transform: 'translateX(0px)' })

let timerId = null
let motionMediaQuery = null
let resizeObserver = null
let touchStartX = 0
let touchStartY = 0

const currentSlide = computed(() => props.slides[activeIndex.value] || props.slides[0] || {})
const isPaused = computed(
  () => isHovered.value || isFocused.value || userPaused.value || prefersReducedMotion.value,
)

function setTabRef(el, idx) {
  if (el) tabRefs.value[idx] = el
}

function updateUnderline() {
  const activeTab = tabRefs.value[activeIndex.value]
  const listEl = tabListRef.value
  if (!activeTab || !listEl) return

  const left = activeTab.offsetLeft
  const width = activeTab.offsetWidth
  underlineStyle.value = {
    width: `${Math.max(24, width - 24)}px`,
    transform: `translateX(${left + 12}px)`,
  }

  // Keep active tab centered inside horizontally scrollable tab bar without scrolling page vertically
  const targetScrollLeft = left - listEl.clientWidth / 2 + width / 2
  if (listEl.scrollWidth > listEl.clientWidth) {
    listEl.scrollTo({
      left: Math.max(0, targetScrollLeft),
      behavior: prefersReducedMotion.value ? 'auto' : 'smooth',
    })
  }
}

function selectSlide(idx) {
  activeIndex.value = idx
  progressKey.value++
  restartTimer()
}

function nextSlide(reset = false) {
  if (props.slides.length <= 1) return
  activeIndex.value = (activeIndex.value + 1) % props.slides.length
  progressKey.value++
  if (reset) restartTimer()
}

function prevSlide(reset = false) {
  if (props.slides.length <= 1) return
  activeIndex.value = (activeIndex.value - 1 + props.slides.length) % props.slides.length
  progressKey.value++
  if (reset) restartTimer()
}

function togglePause() {
  userPaused.value = !userPaused.value
  if (!userPaused.value) {
    progressKey.value++
    restartTimer()
  }
}

function restartTimer() {
  if (timerId) {
    clearInterval(timerId)
    timerId = null
  }
  if (prefersReducedMotion.value || props.slides.length <= 1) return
  timerId = setInterval(() => {
    if (!isPaused.value) {
      nextSlide(false)
    }
  }, props.intervalMs)
}

function onTouchStart(e) {
  if (!e.touches || !e.touches.length) return
  touchStartX = e.touches[0].clientX
  touchStartY = e.touches[0].clientY
}

function onTouchEnd(e) {
  if (!e.changedTouches || !e.changedTouches.length) return
  const dx = e.changedTouches[0].clientX - touchStartX
  const dy = e.changedTouches[0].clientY - touchStartY
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
    if (dx < 0) nextSlide(true)
    else prevSlide(true)
  }
}

function handleMotionChange(e) {
  prefersReducedMotion.value = e.matches
  if (e.matches && timerId) {
    clearInterval(timerId)
    timerId = null
  } else if (!e.matches) {
    restartTimer()
  }
}

watch(activeIndex, () => {
  nextTick(updateUnderline)
})

watch(
  () => props.slides,
  () => {
    nextTick(updateUnderline)
  },
)

onMounted(() => {
  if (typeof window !== 'undefined' && window.matchMedia) {
    motionMediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    prefersReducedMotion.value = motionMediaQuery.matches
    motionMediaQuery.addEventListener?.('change', handleMotionChange)
  }

  nextTick(updateUnderline)

  if (typeof ResizeObserver !== 'undefined' && tabListRef.value) {
    resizeObserver = new ResizeObserver(() => {
      updateUnderline()
    })
    resizeObserver.observe(tabListRef.value)
  }

  restartTimer()
})

onUnmounted(() => {
  if (timerId) {
    clearInterval(timerId)
    timerId = null
  }
  if (motionMediaQuery) {
    motionMediaQuery.removeEventListener?.('change', handleMotionChange)
  }
  if (resizeObserver) {
    resizeObserver.disconnect()
    resizeObserver = null
  }
})
</script>

<style scoped>
.feature-carousel {
  --fc-accent: #f28c28;
  --fc-accent-end: #a85a38;
  --fc-ring: #294c40;
  width: 100%;
}

.feature-carousel.accent-terracotta {
  --fc-accent: #a85a38;
  --fc-accent-end: #f28c28;
  --fc-ring: #a8b6a0;
}

/* Pill Tab Bar */
.fc-tabs-outer {
  display: flex;
  justify-content: center;
}

.fc-tabs-pill {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  max-width: 100%;
  padding: 6px 8px 10px;
  border-radius: 999px;
  background-color: #eee6d6;
  border: 1px solid rgba(41, 76, 64, 0.1);
  overflow-x: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.fc-tabs-pill::-webkit-scrollbar {
  display: none;
}

.fc-tab-btn {
  position: relative;
  flex: 0 0 auto;
  min-height: 44px;
  padding: 8px 16px;
  border: none;
  border-radius: 999px;
  background: transparent;
  color: rgba(45, 48, 45, 0.72);
  font-family: var(--font-sans);
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition: color 0.22s ease, background-color 0.22s ease;
}

.fc-tab-btn.is-active {
  color: #294c40;
  font-weight: 700;
}

@media (hover: hover) {
  .fc-tab-btn:hover {
    color: #294c40;
    background-color: rgba(255, 255, 255, 0.45);
  }
}

.fc-tab-underline {
  position: absolute;
  left: 0;
  bottom: 6px;
  height: 3px;
  border-radius: 3px;
  background-color: var(--fc-accent);
  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), width 0.22s cubic-bezier(0.22, 1, 0.36, 1);
  pointer-events: none;
}

/* Main Cream Panel */
.fc-panel {
  position: relative;
  background: linear-gradient(145deg, #fffdf9 0%, #f5ecdc 100%);
  border: 1px solid rgba(41, 76, 64, 0.13);
  border-top: 3px solid rgba(242, 140, 40, 0.55);
  border-radius: 28px;
  padding: 28px 22px 24px;
  overflow: hidden;
  box-shadow: 0 18px 46px rgba(41, 76, 64, 0.08);
}

@media (min-width: 768px) {
  .fc-panel {
    padding: 44px 48px 32px;
  }
}

/* Subtle Kente/Diamond SVG Pattern */
.fc-kente-pattern {
  position: absolute;
  top: -12px;
  right: -12px;
  width: 150px;
  height: 150px;
  color: #294c40;
  opacity: 0.06;
  pointer-events: none;
}

.feature-carousel.is-mirrored .fc-kente-pattern {
  right: auto;
  left: -12px;
}

/* Flying Swallow Birds */
.fc-birds {
  position: absolute;
  top: 18px;
  right: 28px;
  display: flex;
  gap: 10px;
  color: #294c40;
  opacity: 0.28;
  pointer-events: none;
}

.feature-carousel.is-mirrored .fc-birds {
  right: 28px;
}

.fc-bird {
  width: 28px;
  height: 14px;
}

.fc-bird-2 {
  width: 22px;
  margin-top: 8px;
  opacity: 0.75;
}

.fc-bird-3 {
  width: 18px;
  margin-top: 2px;
  opacity: 0.55;
}

@media (prefers-reduced-motion: no-preference) {
  .fc-bird-1 {
    animation: swallowDrift 5.5s ease-in-out infinite;
  }
  .fc-bird-2 {
    animation: swallowDrift 6.4s ease-in-out infinite 0.8s;
  }
  .fc-bird-3 {
    animation: swallowDrift 7.1s ease-in-out infinite 1.4s;
  }
}

@keyframes swallowDrift {
  0%,
  100% {
    transform: translateY(0) translateX(0);
  }
  50% {
    transform: translateY(-4px) translateX(-3px);
  }
}

/* Grid Layout: mobile circle centered above text; desktop side-by-side */
.fc-panel-grid {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 1fr;
  gap: 28px;
  align-items: center;
}

@media (min-width: 840px) {
  .fc-panel-grid {
    grid-template-columns: 1.12fr 0.88fr;
    gap: 44px;
  }

  .fc-text-col {
    order: 1;
  }

  .fc-media-col {
    order: 2;
  }

  .feature-carousel.is-mirrored .fc-panel-grid {
    grid-template-columns: 0.88fr 1.12fr;
  }

  .feature-carousel.is-mirrored .fc-media-col {
    order: 1;
  }

  .feature-carousel.is-mirrored .fc-text-col {
    order: 2;
  }
}

/* Media Column */
.fc-media-col {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.fc-media-ambient {
  position: absolute;
  width: 92%;
  max-width: 400px;
  aspect-ratio: 4 / 3;
  border-radius: 50%;
  background: radial-gradient(
    ellipse at 50% 48%,
    rgba(247, 201, 72, 0.22) 0%,
    rgba(242, 140, 40, 0.08) 48%,
    rgba(247, 241, 231, 0) 74%
  );
  pointer-events: none;
}

.fc-media-stage {
  position: relative;
  width: 100%;
  max-width: 440px;
  aspect-ratio: 3 / 2;
}

.fc-media-frame {
  position: absolute;
  inset: 0;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 12px 28px rgba(41, 76, 64, 0.12);
  opacity: 0;
  transform: scale(0.985);
  transition: opacity 0.52s ease, transform 0.56s cubic-bezier(0.22, 1, 0.36, 1);
  pointer-events: none;
  z-index: 1;
}

.fc-media-frame.is-active {
  opacity: 1;
  transform: scale(1);
  z-index: 2;
}

.fc-media-frame.is-cutout {
  border-radius: 0;
  overflow: visible;
  box-shadow: none;
}

.fc-media-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.fc-media-frame.is-cutout .fc-media-img {
  object-fit: contain;
  -webkit-mask-image:
    linear-gradient(to bottom, #000 0%, #000 66%, transparent 98%),
    linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%);
  -webkit-mask-composite: source-in;
  mask-image:
    linear-gradient(to bottom, #000 0%, #000 66%, transparent 98%),
    linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%);
  mask-composite: intersect;
}

.fc-icon-medallion {
  width: 100%;
  height: 100%;
  border-radius: 20px;
  background: linear-gradient(135deg, #f7f1e7 0%, #eae2d0 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Text Column */
.fc-text-col {
  text-align: center;
}

@media (min-width: 840px) {
  .fc-text-col {
    text-align: left;
  }
}

.fc-eyebrow {
  display: inline-block;
  padding: 5px 12px;
  border-radius: 999px;
  background-color: rgba(242, 140, 40, 0.14);
  font-size: 11.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--fc-accent-end);
  margin-bottom: 12px;
}

.fc-slide-title {
  font-family: var(--font-serif);
  font-size: clamp(1.55rem, 2.9vw, 2.15rem);
  font-weight: 600;
  line-height: 1.18;
  color: #294c40;
  margin-bottom: 12px;
}

.fc-title-accent {
  width: 48px;
  height: 3px;
  border-radius: 99px;
  background: linear-gradient(90deg, var(--fc-accent) 0%, var(--fc-accent-end) 100%);
  margin: 0 auto 14px;
}

@media (min-width: 840px) {
  .fc-title-accent {
    margin-left: 0;
    margin-right: 0;
  }
}

.fc-slide-desc {
  font-size: 16px;
  line-height: 1.65;
  color: #2d302d;
  opacity: 0.9;
  margin-bottom: 20px;
  max-width: 50ch;
  margin-left: auto;
  margin-right: auto;
}

@media (min-width: 840px) {
  .fc-slide-desc {
    margin-left: 0;
    margin-right: 0;
  }
}

.fc-cta-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 44px;
  padding: 8px 18px;
  border-radius: 999px;
  background: linear-gradient(135deg, #294c40 0%, #1e372e 100%);
  font-size: 14.5px;
  font-weight: 600;
  color: #ffffff;
  text-decoration: none;
  box-shadow: 0 4px 12px rgba(41, 76, 64, 0.22);
  transition: background 0.22s ease, background-color 0.22s ease, color 0.22s ease, transform 0.2s ease, box-shadow 0.22s ease;
}

.fc-cta-chevron {
  transition: transform 0.22s ease;
}

@media (hover: hover) {
  .fc-cta-link:hover {
    background: linear-gradient(135deg, #366353 0%, #294c40 100%);
    color: #ffffff;
    transform: translateY(-1px);
    box-shadow: 0 6px 16px rgba(41, 76, 64, 0.3);
  }

  .fc-cta-link:hover .fc-cta-chevron {
    transform: translateX(4px);
  }
}

/* Bottom Controls */
.fc-controls {
  position: relative;
  z-index: 2;
  margin-top: 28px;
  padding-top: 20px;
  border-top: 1px solid rgba(41, 76, 64, 0.08);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.fc-progress-group {
  display: flex;
  align-items: center;
  gap: 10px;
}

.fc-dots {
  display: flex;
  align-items: center;
}

.fc-dot-btn {
  min-width: 28px;
  min-height: 44px;
  padding: 0 3px;
  border: none;
  background: transparent;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.fc-dot-core {
  position: relative;
  width: 10px;
  height: 10px;
  border-radius: 999px;
  background-color: rgba(41, 76, 64, 0.22);
  overflow: hidden;
  transition: width 0.3s ease, background-color 0.3s ease;
}

.fc-dot-btn.is-past .fc-dot-core {
  background-color: #f7c948;
}

.fc-dot-btn.is-active .fc-dot-core {
  width: 34px;
  background-color: rgba(242, 140, 40, 0.25);
}

.fc-dot-progress-fill {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, #f7c948 0%, #f28c28 55%, #a85a38 100%);
  transform-origin: left center;
  animation-name: fcProgressFill;
  animation-timing-function: linear;
  animation-fill-mode: forwards;
}

@keyframes fcProgressFill {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
}

.fc-dot-connector {
  width: 14px;
  height: 2px;
  border-top: 2px dotted rgba(41, 76, 64, 0.25);
}

.fc-dot-connector.connector-0 {
  border-top-color: rgba(247, 201, 72, 0.75);
}

.fc-dot-connector.connector-1 {
  border-top-color: rgba(242, 140, 40, 0.75);
}

.fc-dot-connector.connector-2 {
  border-top-color: rgba(168, 90, 56, 0.7);
}

.fc-pause-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid #1e372e;
  background: #294c40;
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 3px 10px rgba(41, 76, 64, 0.2);
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

@media (hover: hover) {
  .fc-pause-btn:hover {
    background-color: #366353;
    border-color: #366353;
    color: #ffffff;
    transform: scale(1.05);
  }
}

.fc-nav-arrows {
  display: flex;
  align-items: center;
  gap: 10px;
}

.fc-arrow-btn {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease, background-color 0.2s ease, color 0.2s ease;
}

.fc-arrow-prev {
  background: linear-gradient(135deg, #294c40 0%, #1e372e 100%);
  color: #ffffff;
  border: none;
  box-shadow: 0 6px 16px rgba(41, 76, 64, 0.24);
}

.fc-arrow-next {
  background: linear-gradient(135deg, #294c40 0%, #1e372e 100%);
  color: #ffffff;
  border: none;
  box-shadow: 0 6px 16px rgba(41, 76, 64, 0.28);
}

@media (hover: hover) {
  .fc-arrow-prev:hover {
    background: linear-gradient(135deg, #366353 0%, #294c40 100%);
    color: #ffffff;
    transform: translateY(-2px);
  }

  .fc-arrow-next:hover {
    background: linear-gradient(135deg, #366353 0%, #294c40 100%);
    transform: translateY(-2px);
  }
}

.fc-arrow-btn:active {
  transform: scale(0.95);
}

/* Slide Transitions */
@media (prefers-reduced-motion: no-preference) {
  .fc-text-enter-active,
  .fc-text-leave-active {
    transition: opacity 0.2s ease, transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .fc-text-enter-from {
    opacity: 0;
    transform: translateY(6px);
  }

  .fc-text-leave-to {
    opacity: 0;
    transform: translateY(-4px);
  }

  .fc-circle-enter-active,
  .fc-circle-leave-active {
    transition: opacity 0.24s ease, transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .fc-circle-enter-from {
    opacity: 0;
    transform: scale(0.92) rotate(-3deg);
  }

  .fc-circle-leave-to {
    opacity: 0;
    transform: scale(0.95) rotate(2deg);
  }
}
</style>
