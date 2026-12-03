<template>
  <header
    class="public-header"
    :class="{ 'is-scrolled': isScrolled, 'menu-open': mobileOpen }"
    role="banner"
  >
    <div
      class="header-inner mx-auto px-4 px-md-8 d-flex align-center justify-space-between"
      style="max-width: 1200px;"
    >
      <!-- Logo -->
      <router-link
        to="/"
        class="d-inline-flex align-center text-decoration-none header-logo-link"
        aria-label="JAYS Homestays Home"
        @click="mobileOpen = false"
      >
        <img
          :src="IMAGES.logo"
          alt="JAYS Homestays"
          class="header-logo-img"
        />
      </router-link>

      <!-- Desktop Navigation -->
      <nav class="d-none d-md-flex align-center ga-7" aria-label="Primary navigation">
        <router-link
          to="/#how-it-works"
          class="header-nav-link jays-underline-link"
          :class="{ 'is-active': route.path === '/' && route.hash === '#how-it-works' }"
        >
          How it works
        </router-link>
        <router-link
          to="/our-story"
          class="header-nav-link jays-underline-link"
          :class="{ 'is-active': route.path === '/our-story' }"
        >
          Our story
        </router-link>
        <router-link
          to="/contact"
          class="header-nav-link jays-underline-link"
          :class="{ 'is-active': route.path === '/contact' }"
        >
          Contact
        </router-link>
      </nav>

      <!-- Right Actions + Mobile Hamburger -->
      <div class="d-flex align-center ga-2 ga-sm-3">
        <v-btn
          to="/login"
          variant="outlined"
          color="primary"
          rounded="pill"
          size="small"
          class="d-none d-sm-inline-flex text-none font-weight-medium px-4 header-btn header-signin-btn"
        >
          Sign in
        </v-btn>
        <v-btn
          to="/request-access"
          variant="flat"
          rounded="pill"
          size="small"
          class="d-none d-sm-inline-flex text-none font-weight-semibold px-4 text-white header-btn header-request-btn"
        >
          Request access
        </v-btn>

        <!-- Mobile Menu Toggle -->
        <button
          type="button"
          class="d-inline-flex d-md-none align-center justify-center mobile-menu-btn"
          :aria-expanded="mobileOpen ? 'true' : 'false'"
          aria-controls="mobile-nav-drawer"
          :aria-label="mobileOpen ? 'Close navigation menu' : 'Open navigation menu'"
          @click="mobileOpen = !mobileOpen"
        >
          <v-icon :icon="mobileOpen ? 'mdi-close' : 'mdi-menu'" size="24" color="#294C40" />
        </button>
      </div>
    </div>

    <!-- Mobile Slide-Down Drawer -->
    <transition name="mobile-drawer">
      <div
        v-if="mobileOpen"
        id="mobile-nav-drawer"
        class="mobile-drawer d-md-none px-4 pb-5 pt-2"
        role="region"
        aria-label="Mobile navigation"
      >
        <nav class="d-flex flex-column ga-1 mb-4" aria-label="Mobile links">
          <router-link
            to="/"
            class="mobile-nav-link"
            :class="{ 'is-active': route.path === '/' && !route.hash }"
            @click="mobileOpen = false"
          >
            Home
          </router-link>
          <router-link
            to="/#how-it-works"
            class="mobile-nav-link"
            :class="{ 'is-active': route.path === '/' && route.hash === '#how-it-works' }"
            @click="mobileOpen = false"
          >
            How it works
          </router-link>
          <router-link
            to="/our-story"
            class="mobile-nav-link"
            :class="{ 'is-active': route.path === '/our-story' }"
            @click="mobileOpen = false"
          >
            Our story
          </router-link>
          <router-link
            to="/contact"
            class="mobile-nav-link"
            :class="{ 'is-active': route.path === '/contact' }"
            @click="mobileOpen = false"
          >
            Contact
          </router-link>
        </nav>

        <div class="d-flex flex-column ga-2 pt-3" style="border-top: 1px solid rgba(41, 76, 64, 0.12);">
          <v-btn
            to="/request-access"
            variant="flat"
            color="secondary"
            rounded="pill"
            block
            size="large"
            class="text-none font-weight-semibold text-white"
            @click="mobileOpen = false"
          >
            Request access
          </v-btn>
          <v-btn
            to="/login"
            variant="outlined"
            color="primary"
            rounded="pill"
            block
            size="large"
            class="text-none font-weight-medium"
            style="border-color: rgba(41, 76, 64, 0.35); background: rgba(255,255,255,0.75);"
            @click="mobileOpen = false"
          >
            Sign in
          </v-btn>
        </div>
      </div>
    </transition>
  </header>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import IMAGES from '@/config/images'

const route = useRoute()
const isScrolled = ref(false)
const mobileOpen = ref(false)

function handleScroll() {
  isScrolled.value = window.scrollY > 18
}

function handleKeydown(e) {
  if (e.key === 'Escape' && mobileOpen.value) {
    mobileOpen.value = false
  }
}

watch(
  () => route.fullPath,
  () => {
    mobileOpen.value = false
  },
)

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<style scoped>
.public-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: rgba(247, 241, 231, 0.92);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(41, 76, 64, 0.08);
  transition: box-shadow 0.25s ease, background-color 0.25s ease;
}

.public-header.is-scrolled {
  background-color: rgba(247, 241, 231, 0.96);
  box-shadow: 0 6px 24px rgba(41, 76, 64, 0.08);
}

.header-inner {
  min-height: 70px;
  padding-top: 10px;
  padding-bottom: 10px;
  transition: min-height 0.25s ease, padding 0.25s ease;
}

.public-header.is-scrolled .header-inner {
  min-height: 58px;
  padding-top: 6px;
  padding-bottom: 6px;
}

.header-logo-link {
  min-height: 44px;
}

.header-logo-img {
  height: 42px;
  object-fit: contain;
  transition: height 0.25s ease;
}

.public-header.is-scrolled .header-logo-img {
  height: 36px;
}

.header-nav-link {
  font-size: 14.5px;
  font-weight: 500;
  color: #2d302d;
  transition: color 0.2s ease;
}

.header-nav-link:hover,
.header-nav-link.is-active {
  color: #294c40;
  font-weight: 600;
}

.header-btn {
  min-height: 38px !important;
}

.header-signin-btn {
  border-color: rgba(41, 76, 64, 0.38) !important;
  background-color: rgba(255, 255, 255, 0.65) !important;
  color: #294c40 !important;
}

.header-request-btn {
  background: linear-gradient(135deg, #f28c28 0%, #df6e1c 100%) !important;
  color: #ffffff !important;
}

@media (hover: hover) {
  .header-signin-btn:hover {
    background-color: #294c40 !important;
    border-color: #294c40 !important;
    color: #ffffff !important;
  }

  .header-request-btn:hover {
    background: linear-gradient(135deg, #df6e1c 0%, #a85a38 100%) !important;
    color: #ffffff !important;
  }
}

.mobile-menu-btn {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  border: 1px solid rgba(41, 76, 64, 0.16);
  background: rgba(255, 255, 255, 0.65);
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.mobile-menu-btn:hover {
  background: rgba(255, 255, 255, 0.95);
}

.mobile-drawer {
  background-color: rgba(247, 241, 231, 0.98);
  border-top: 1px solid rgba(41, 76, 64, 0.08);
  box-shadow: 0 12px 28px rgba(41, 76, 64, 0.12);
}

.mobile-nav-link {
  display: flex;
  align-items: center;
  min-height: 44px;
  padding: 8px 12px;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 500;
  color: #2d302d;
  text-decoration: none;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.mobile-nav-link.is-active,
.mobile-nav-link:hover {
  background-color: rgba(41, 76, 64, 0.08);
  color: #294c40;
  font-weight: 600;
}

@media (prefers-reduced-motion: no-preference) {
  .mobile-drawer-enter-active,
  .mobile-drawer-leave-active {
    transition: opacity 0.22s ease, transform 0.22s ease;
  }

  .mobile-drawer-enter-from,
  .mobile-drawer-leave-to {
    opacity: 0;
    transform: translateY(-8px);
  }
}
</style>
