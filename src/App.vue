<template>
  <v-app>
    <router-view v-slot="{ Component }">
      <transition name="route-fade" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>
  </v-app>
</template>

<script setup>
import { onMounted, onUnmounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const INACTIVITY_LIMIT_MS = 30 * 60 * 1000 // 30 minutes
const ACTIVITY_KEY = 'jays_last_activity'
const ACTIVITY_EVENTS = ['mousedown', 'keydown', 'touchstart', 'scroll']

const router = useRouter()
const authStore = useAuthStore()

let checkInterval = null
let lastRecordedAt = 0
let loggingOutForIdle = false

function recordActivity() {
  if (!authStore.token) return
  const now = Date.now()
  if (now - lastRecordedAt < 10000) return
  lastRecordedAt = now
  localStorage.setItem(ACTIVITY_KEY, String(now))
}

async function checkInactivity() {
  if (!authStore.token || loggingOutForIdle) return
  const stored = Number(localStorage.getItem(ACTIVITY_KEY) || 0)
  if (!stored) {
    localStorage.setItem(ACTIVITY_KEY, String(Date.now()))
    return
  }

  if (Date.now() - stored >= INACTIVITY_LIMIT_MS) {
    loggingOutForIdle = true
    localStorage.removeItem(ACTIVITY_KEY)
    await authStore.logout()
    loggingOutForIdle = false
    if (router.currentRoute.value.path !== '/login') {
      router.push({ path: '/login', query: { reason: 'timeout' } })
    }
  }
}

function handleVisibilityChange() {
  if (document.visibilityState === 'visible') {
    checkInactivity()
  }
}

watch(
  () => authStore.token,
  (newToken) => {
    if (newToken) {
      lastRecordedAt = Date.now()
      localStorage.setItem(ACTIVITY_KEY, String(lastRecordedAt))
    } else {
      localStorage.removeItem(ACTIVITY_KEY)
    }
  },
)

onMounted(() => {
  if (authStore.token) {
    checkInactivity()
  }
  for (const evt of ACTIVITY_EVENTS) {
    window.addEventListener(evt, recordActivity, { passive: true })
  }
  document.addEventListener('visibilitychange', handleVisibilityChange)
  checkInterval = setInterval(checkInactivity, 30 * 1000)
})

onUnmounted(() => {
  for (const evt of ACTIVITY_EVENTS) {
    window.removeEventListener(evt, recordActivity)
  }
  document.removeEventListener('visibilitychange', handleVisibilityChange)
  clearInterval(checkInterval)
})
</script>

<style>
/* App root global overrides */
</style>
