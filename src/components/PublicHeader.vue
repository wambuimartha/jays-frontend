<template>
  <header class="public-header py-3 px-4 px-md-8">
    <div class="mx-auto d-flex align-center justify-space-between ga-2" style="max-width: 1200px;">
      <router-link to="/" class="d-flex align-center flex-shrink-0">
        <img
          :src="IMAGES.logo"
          alt="JAYS Homely"
          class="header-logo"
          decoding="async"
        />
      </router-link>

      <!-- Desktop Navigation Links -->
      <nav class="d-none d-md-flex align-center ga-7 text-body-2 font-weight-medium">
        <router-link to="/#how-it-works" class="nav-link">How it works</router-link>
        <router-link to="/our-story" class="nav-link">Our story</router-link>
        <router-link to="/contact" class="nav-link">Contact</router-link>
      </nav>

      <!-- Action Buttons -->
      <div class="d-flex align-center ga-2 ga-sm-3 flex-shrink-0">
        <v-btn
          to="/login"
          variant="outlined"
          rounded="pill"
          color="primary"
          size="small"
          class="text-none font-weight-medium px-3 px-sm-5 header-btn"
          style="border-color: #294C40; color: #294C40 !important;"
        >
          Sign in
        </v-btn>

        <v-btn
          to="/request-access"
          rounded="pill"
          color="secondary"
          size="small"
          class="text-none font-weight-medium px-3 px-sm-5 text-white header-btn"
          style="background-color: #A85A38 !important; color: #FFFFFF !important;"
        >
          Request access
        </v-btn>
      </div>
    </div>

    <!-- Mobile Navigation Links -->
    <nav class="d-flex d-md-none align-center justify-center ga-5 pt-2 mt-2 text-caption font-weight-medium" style="border-top: 1px solid rgba(228, 220, 205, 0.7);">
      <router-link to="/#how-it-works" class="nav-link">How it works</router-link>
      <router-link to="/our-story" class="nav-link">Our story</router-link>
      <router-link to="/contact" class="nav-link">Contact</router-link>
    </nav>
  </header>
</template>

<script setup>
import IMAGES from '@/config/images'
</script>

<style scoped>
.public-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: rgba(247, 241, 231, 0.94);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--color-line);
}

.header-logo {
  height: 44px;
  width: auto;
  object-fit: contain;
}

@media (min-width: 600px) {
  .header-logo {
    height: 52px;
  }
  .header-btn {
    height: 40px !important;
    font-size: 0.875rem !important;
  }
}

.nav-link {
  color: #2D302D;
  transition: color 0.15s ease;
}

.nav-link:hover {
  color: var(--color-terracotta);
}
</style>
