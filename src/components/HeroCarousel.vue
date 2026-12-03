<template>
  <section
    class="hero-carousel"
    role="region"
    aria-roledescription="carousel"
    aria-label="JAYS Homestays featured scenes"
    tabindex="0"
    @keydown.left.prevent="prevSlide(true)"
    @keydown.right.prevent="nextSlide(true)"
    @touchstart.passive="onTouchStart"
    @touchend.passive="onTouchEnd"
  >
    <!-- Cross-fading slide layers -->
    <div
      v-for="(slide, idx) in slides"
      :key="slide.desktop"
      class="hero-slide"
      :class="{
        'is-active': idx === activeIndex,
        'is-prev': idx === previousIndex && idx !== activeIndex,
        'is-reduced': prefersReducedMotion,
      }"
      :aria-hidden="idx !== activeIndex"
    >
      <picture class="hero-picture">
        <source media="(max-width: 767px)" :srcset="slide.mobile" type="image/webp" />
        <img
          :src="slide.desktop"
          :alt="slide.alt"
          class="hero-img"
          :class="{ 'ken-burns-active': idx === activeIndex && !prefersReducedMotion }"
          :style="{ objectPosition: slide.objectPosition || 'center 45%' }"
          loading="eager"
          :fetchpriority="idx === 0 ? 'high' : 'low'"
          decoding="async"
        />
      </picture>

      <!-- Light bottom-up gradient behind text area only (no flat tint) -->
      <div
        class="hero-gradient"
        :style="{
          background: `linear-gradient(to top, rgba(0, 0, 0, ${Math.max(slide.gradientStrength ?? 0.52, 0.54)}) 0%, rgba(0, 0, 0, 0.24) 44%, rgba(0, 0, 0, 0) 74%)`,
        }"
      />
    </div>

    <!-- Bottom-aligned Foreground Content -->
    <div class="hero-content-wrap">
      <div class="hero-content">
        <h1 class="hero-title text-white hero-stagger-1">
          More than a stay.<br />A shared life.
        </h1>

        <p class="hero-subtitle hero-stagger-2">
          A curated network of Christian family homes, where guests are welcomed into real family life, with dignity, care and professional standards.
        </p>

        <div class="hero-actions hero-stagger-3">
          <v-btn
            to="/request-access"
            size="large"
            rounded="pill"
            variant="flat"
            class="hero-cta-primary text-none font-weight-semibold px-7"
          >
            Request access
          </v-btn>
          <v-btn
            to="/our-story"
            variant="outlined"
            size="large"
            rounded="pill"
            class="hero-cta-secondary text-none font-weight-semibold px-7"
          >
            Our story
          </v-btn>
        </div>
      </div>

      <!-- Subtle Pagination Dots -->
      <div
        v-if="!prefersReducedMotion && slides.length > 1"
        class="hero-dots"
        role="tablist"
        aria-label="Hero slide pagination"
        @mouseenter="isDotsHovered = true"
        @mouseleave="isDotsHovered = false"
      >
        <button
          v-for="(slide, idx) in slides"
          :key="`dot-${idx}`"
          type="button"
          class="hero-dot-btn"
          :class="{ 'is-active': idx === activeIndex }"
          role="tab"
          :aria-selected="idx === activeIndex ? 'true' : 'false'"
          :aria-label="`Show slide ${idx + 1} of ${slides.length}`"
          @click="goToSlide(idx)"
        >
          <span class="hero-dot-visual" />
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import IMAGES from '@/config/images'

const props = defineProps({
  slides: {
    type: Array,
    default: () => IMAGES.heroSlides,
  },
  intervalMs: {
    type: Number,
    default: 4500,
  },
})

const activeIndex = ref(0)
const previousIndex = ref(-1)
const isDotsHovered = ref(false)
const prefersReducedMotion = ref(false)

let timerId = null
let motionMediaQuery = null
let touchStartX = 0
let touchStartY = 0

const isPaused = computed(() => isDotsHovered.value || prefersReducedMotion.value)

function setActiveIndex(nextIdx) {
  if (nextIdx === activeIndex.value) return
  previousIndex.value = activeIndex.value
  activeIndex.value = nextIdx
}

function nextSlide(reset = false) {
  if (props.slides.length <= 1) return
  setActiveIndex((activeIndex.value + 1) % props.slides.length)
  if (reset) restartTimer()
}

function prevSlide(reset = false) {
  if (props.slides.length <= 1) return
  setActiveIndex((activeIndex.value - 1 + props.slides.length) % props.slides.length)
  if (reset) restartTimer()
}

function goToSlide(idx) {
  setActiveIndex(idx)
  restartTimer()
}

function restartTimer() {
  if (timerId) {
    clearInterval(timerId)
    timerId = null
  }
  if (prefersReducedMotion.value || props.slides.length <= 1) return
  timerId = setInterval(() => {
    if (!isPaused.value) {
      nextSlide()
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
    if (dx < 0) nextSlide()
    else prevSlide()
    restartTimer()
  }
}

function handleMotionChange(e) {
  prefersReducedMotion.value = e.matches
  if (e.matches) {
    activeIndex.value = 0
    if (timerId) {
      clearInterval(timerId)
      timerId = null
    }
  } else {
    restartTimer()
  }
}

onMounted(() => {
  if (typeof window !== 'undefined' && window.matchMedia) {
    motionMediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    prefersReducedMotion.value = motionMediaQuery.matches
    motionMediaQuery.addEventListener?.('change', handleMotionChange)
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
})
</script>

<style scoped>
.hero-carousel {
  position: relative;
  width: 100%;
  height: clamp(500px, 80svh, 660px);
  border-radius: 22px;
  overflow: hidden;
  background-color: #294c40;
  outline: none;
}

@media (min-width: 960px) {
  .hero-carousel {
    height: clamp(540px, 76vh, 660px);
    border-radius: 24px;
  }
}

.hero-slide {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 1.1s ease-in-out;
  z-index: 0;
  pointer-events: none;
}

.hero-slide.is-prev {
  opacity: 1;
  z-index: 1;
}

.hero-slide.is-active {
  opacity: 1;
  z-index: 2;
}

.hero-slide.is-reduced {
  transition: none;
}

.hero-picture,
.hero-img {
  width: 100%;
  height: 100%;
  display: block;
}

.hero-img {
  object-fit: cover;
  transform: scale(1);
  will-change: transform;
}

@media (prefers-reduced-motion: no-preference) {
  .hero-img.ken-burns-active {
    animation: heroKenBurns 5.5s ease-out forwards;
  }
}

@keyframes heroKenBurns {
  from {
    transform: scale(1);
  }
  to {
    transform: scale(1.06);
  }
}

.hero-gradient {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.hero-content-wrap {
  position: relative;
  z-index: 3;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 28px 22px 46px;
}

@media (min-width: 600px) {
  .hero-content-wrap {
    padding: 40px 44px 52px;
  }
}

@media (min-width: 960px) {
  .hero-content-wrap {
    padding: 48px 56px 56px;
  }
}

.hero-content {
  max-width: 660px;
}

.hero-title {
  font-family: var(--font-serif);
  font-size: clamp(2rem, 5.2vw, 3.65rem);
  font-weight: 600;
  line-height: 1.08;
  letter-spacing: -0.02em;
  color: #ffffff !important;
  text-wrap: balance;
  text-shadow: 0 3px 20px rgba(0, 0, 0, 0.58), 0 1px 6px rgba(0, 0, 0, 0.45);
  margin-bottom: 14px;
}

.hero-subtitle {
  font-size: clamp(0.96rem, 1.8vw, 1.125rem);
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.98) !important;
  max-width: 540px;
  text-shadow: 0 2px 14px rgba(0, 0, 0, 0.6), 0 1px 4px rgba(0, 0, 0, 0.45);
  margin-bottom: 24px;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.hero-cta-primary {
  background: linear-gradient(135deg, #f28c28 0%, #df6e1c 100%) !important;
  color: #ffffff !important;
  min-height: 46px !important;
  box-shadow: 0 6px 18px rgba(223, 110, 28, 0.36);
}

.hero-cta-secondary {
  color: #ffffff !important;
  border-color: rgba(255, 255, 255, 0.28) !important;
  background-color: #294c40 !important;
  box-shadow: 0 6px 18px rgba(30, 55, 46, 0.32);
  min-height: 46px !important;
}

@media (hover: hover) {
  .hero-cta-primary:hover {
    background: linear-gradient(135deg, #df6e1c 0%, #a85a38 100%) !important;
    color: #ffffff !important;
  }

  .hero-cta-secondary:hover {
    background-color: #366353 !important;
    color: #ffffff !important;
    border-color: rgba(247, 241, 231, 0.55) !important;
    filter: none !important;
  }
}

@media (max-width: 399px) {
  .hero-actions {
    flex-direction: column;
  }

  .hero-cta-primary,
  .hero-cta-secondary {
    width: 100%;
  }
}

/* Pagination dots */
.hero-dots {
  position: absolute;
  left: 50%;
  bottom: 14px;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 4px;
  z-index: 4;
}

.hero-dot-btn {
  width: 28px;
  height: 28px;
  padding: 0;
  border: none;
  background: transparent;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.hero-dot-visual {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background-color: rgba(255, 255, 255, 0.5);
  transition: width 0.3s ease, background-color 0.3s ease, opacity 0.3s ease;
}

.hero-dot-btn.is-active .hero-dot-visual {
  width: 22px;
  background-color: #f28c28;
}

@media (hover: hover) {
  .hero-dot-btn:hover .hero-dot-visual {
    background-color: rgba(255, 255, 255, 0.9);
  }
}

/* Staggered hero entrance */
@media (prefers-reduced-motion: no-preference) {
  .hero-stagger-1,
  .hero-stagger-2,
  .hero-stagger-3 {
    animation: heroFadeUp 0.65s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .hero-stagger-1 {
    animation-delay: 80ms;
  }

  .hero-stagger-2 {
    animation-delay: 180ms;
  }

  .hero-stagger-3 {
    animation-delay: 280ms;
  }
}

@keyframes heroFadeUp {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
