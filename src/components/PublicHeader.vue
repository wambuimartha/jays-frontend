<template>
  <header class="public-header py-3 px-4 px-md-8">
    <div class="mx-auto d-flex align-center justify-space-between" style="max-width: 1200px;">
    <router-link to="/" class="d-flex align-center">
      <img
        :src="IMAGES.logo"
        alt="JAYS Homestays"
        class="header-logo"
      />
    </router-link>

    <!-- Desktop Navigation Links -->
    <nav class="d-none d-md-flex align-center ga-7 text-body-2 font-weight-medium">
      <router-link to="/#how-it-works" class="nav-link">How it works</router-link>
      <router-link to="/our-story" class="nav-link">Our story</router-link>
      <router-link to="/contact" class="nav-link">Contact</router-link>
    </nav>

    <!-- Action Buttons -->
    <div class="d-flex align-center ga-2 ga-sm-3">
      <v-btn
        to="/login"
        variant="outlined"
        rounded="pill"
        color="primary"
        size="default"
        class="text-none font-weight-medium px-5"
        style="border-color: #294C40; color: #294C40 !important;"
      >
        Sign in
      </v-btn>

      <v-btn
        to="/request-access"
        rounded="pill"
        color="secondary"
        size="default"
        class="text-none font-weight-medium px-5 text-white"
        style="background-color: #A85A38 !important; color: #FFFFFF !important;"
      >
        Request access
      </v-btn>
    </div>
    </div>
  </header>
</template>

<script setup>
import IMAGES from '@/config/images'
</script>

<style scoped>
.public-header {
  background-color: var(--color-cream);
  border-bottom: 1px solid var(--color-line);
}

.header-logo {
  height: 52px;
  width: auto;
  object-fit: contain;
}

.nav-link {
  color: #2D302D;
  transition: color 0.15s ease;
}

.nav-link:hover {
  color: var(--color-terracotta);
}
</style>
