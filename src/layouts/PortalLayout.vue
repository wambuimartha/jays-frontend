<template>
  <div class="portal-wrapper d-flex flex-column flex-md-row min-vh-100">
    <!-- SIDEBAR -->
    <aside class="portal-sidebar d-flex flex-column">
      <!-- Transparent logo + portal badge -->
      <div class="pa-4">
        <div class="sidebar-logo-card d-flex flex-column align-center justify-center pa-2">
          <router-link :to="homeRoute" class="d-flex align-center justify-center">
            <img :src="IMAGES.logo" alt="JAYS Homely" class="sidebar-logo" decoding="async" />
          </router-link>
          <div class="sidebar-portal-badge mt-2 text-caption font-weight-bold">
            {{ isStaff ? 'JAYS Team' : 'Host Portal' }}
          </div>
        </div>
      </div>

      <!-- Navigation items -->
      <nav class="portal-nav flex-grow-1 px-3 d-flex flex-row flex-md-column ga-1 overflow-x-auto">
        <router-link
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="portal-nav-item d-flex align-center ga-3 px-3 py-2 text-decoration-none"
          :class="{
            'active': isActive(item.to),
            'locked': item.locked
          }"
          :title="item.locked ? 'Available upon host approval' : ''"
        >
          <v-icon size="20" class="nav-icon">
            {{ item.locked ? 'mdi-lock-outline' : item.icon }}
          </v-icon>
          <span class="nav-label text-body-2 font-weight-medium">{{ item.label }}</span>
        </router-link>
      </nav>

      <!-- Sidebar bottom footer on desktop -->
      <div class="d-none d-md-block pa-4 text-caption text-center opacity-60 text-white">
        Phase 1 · Kenya Pilot
      </div>
    </aside>

    <!-- MAIN PORTAL CONTENT AREA -->
    <div class="portal-main-container flex-grow-1 d-flex flex-column">
      <!-- TOP BAR -->
      <header class="portal-topbar d-flex align-center justify-space-between px-4 px-md-6 py-3">
        <div class="d-flex align-center ga-2">
          <slot name="title">
            <h2 class="portal-header-title text-h6 font-serif mb-0">{{ pageTitle }}</h2>
          </slot>
        </div>

        <!-- TOP RIGHT: NOTIFICATIONS BELL & USER PROFILE MENU -->
        <div class="d-flex align-center ga-2 ga-sm-3">
          <v-menu location="bottom end" @update:model-value="onNotifMenuToggle">
            <template #activator="{ props: bellProps }">
              <v-btn
                v-bind="bellProps"
                icon
                variant="outlined"
                color="primary"
                size="small"
                aria-label="Notifications"
                style="background: #FFFFFF; border-color: #E4DCCD; width: 34px; height: 34px;"
              >
                <v-badge
                  v-if="unreadCount > 0"
                  :content="unreadCount"
                  color="error"
                  offset-x="-2"
                  offset-y="-2"
                >
                  <v-icon size="19" color="primary">mdi-bell-outline</v-icon>
                </v-badge>
                <v-icon v-else size="19" color="primary">mdi-bell-outline</v-icon>
              </v-btn>
            </template>

            <v-card class="pa-2 jays-card" min-width="290" max-width="340" style="border-radius: 14px;">
              <div class="px-3 py-2 d-flex align-center justify-space-between">
                <span class="text-body-2 font-weight-bold text-forest">Updates &amp; Notifications</span>
                <v-chip v-if="notifications.length" size="x-small" color="primary" variant="tonal">
                  {{ notifications.length }}
                </v-chip>
              </div>
              <v-divider class="my-1" />

              <v-list v-if="notifications.length" density="compact" class="pa-0">
                <v-list-item
                  v-for="item in notifications"
                  :key="item.id"
                  :to="item.to"
                  rounded="lg"
                  class="mb-1"
                >
                  <template #prepend>
                    <v-icon :icon="item.icon || 'mdi-bell-outline'" :color="item.color || '#294C40'" size="20" class="mr-2" />
                  </template>
                  <v-list-item-title class="text-body-2 font-weight-medium" style="white-space: normal; color: #2D302D;">
                    {{ item.title }}
                  </v-list-item-title>
                  <v-list-item-subtitle class="text-caption" style="white-space: normal; color: #6B6F69;">
                    {{ item.subtitle }}
                  </v-list-item-subtitle>
                </v-list-item>
              </v-list>

              <div v-else class="px-3 py-5 text-center text-caption" style="color: #6B6F69;">
                You're all caught up! No new updates right now.
              </div>
            </v-card>
          </v-menu>

          <v-menu location="bottom end">
            <template #activator="{ props: menuProps }">
              <v-btn
                v-bind="menuProps"
                variant="outlined"
                color="primary"
                size="small"
                class="text-none font-weight-medium d-flex align-center ga-2"
                style="background: #FFFFFF; border-color: #E4DCCD;"
              >
                <v-icon size="18" color="primary">mdi-account-circle-outline</v-icon>
                <span class="d-none d-sm-inline">{{ userName }}</span>
                <v-icon size="16">mdi-chevron-down</v-icon>
              </v-btn>
            </template>

            <v-card class="pa-2 jays-card" min-width="220" style="border-radius: 12px;">
              <div class="px-3 py-2">
                <div class="text-body-2 font-weight-bold text-forest">{{ userName }}</div>
                <div class="text-caption text-muted">{{ userEmail }}</div>
                <v-chip size="x-small" color="primary" class="mt-1">
                  {{ isStaff ? 'Staff' : (user?.access_level || 'Host') }}
                </v-chip>
              </div>

              <v-divider class="my-1" />

              <v-list density="compact" nav class="pa-0">
                <v-list-item
                  prepend-icon="mdi-logout"
                  title="Sign out"
                  color="error"
                  @click="handleLogout"
                />
              </v-list>
            </v-card>
          </v-menu>
        </div>
      </header>

      <!-- MAIN PAGE VIEW -->
      <main class="portal-main-content flex-grow-1 pa-4 pa-md-6">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import http from '@/api/http'
import IMAGES from '@/config/images'

defineProps({
  pageTitle: {
    type: String,
    default: '',
  },
})

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

const notifications = ref([])
const seenIds = ref(JSON.parse(localStorage.getItem('jays_seen_notifications') || '[]'))

const unreadCount = computed(() => {
  return notifications.value.filter((n) => !seenIds.value.includes(n.id)).length
})

async function fetchNotifications() {
  try {
    const res = await http.get('/notifications')
    notifications.value = res.data?.data || []
  } catch {
    // non-fatal
  }
}

function onNotifMenuToggle(open) {
  if (open && notifications.value.length > 0) {
    const ids = notifications.value.map((n) => n.id)
    seenIds.value = ids
    localStorage.setItem('jays_seen_notifications', JSON.stringify(ids))
  }
}

onMounted(fetchNotifications)

const user = computed(() => authStore.user)
const isStaff = computed(() => authStore.isStaff)
const userName = computed(() => user.value?.name || 'User')
const userEmail = computed(() => user.value?.email || '')
const homeRoute = computed(() => isStaff.value ? '/admin' : '/host')

// Host nav items: Dashboard, Application, Agreements, My property, Availability, Documents
// Applicants: Dashboard, Agreements, My property, Availability, Documents are blocked with a lock icon
const isApproved = computed(() => authStore.isApprovedHost)
const isActiveHost = computed(() => authStore.isActiveHost)

const hostNavItems = computed(() => [
  {
    label: 'Dashboard',
    to: '/host',
    icon: 'mdi-view-dashboard-outline',
    locked: !isApproved.value,
  },
  {
    label: 'Application',
    to: '/host/application',
    icon: 'mdi-file-document-edit-outline',
    locked: false,
  },
  {
    label: 'Agreements',
    to: '/host/agreements',
    icon: 'mdi-file-certificate-outline',
    locked: !isApproved.value,
  },
  {
    label: 'My property',
    to: '/host/property',
    icon: 'mdi-home-outline',
    locked: !isActiveHost.value,
  },
  {
    label: 'Availability',
    to: '/host/availability',
    icon: 'mdi-calendar-month-outline',
    locked: !isActiveHost.value,
  },
  {
    label: 'Documents',
    to: '/host/documents',
    icon: 'mdi-folder-account-outline',
    locked: !isApproved.value,
  },
])

// Admin nav items: Dashboard, Requests and invitations, Applications, Hosts, Changes and calendars, Archive and settings
const adminNavItems = [
  { label: 'Dashboard', to: '/admin', icon: 'mdi-view-dashboard-outline' },
  { label: 'Requests & Invitations', to: '/admin/requests', icon: 'mdi-email-outline' },
  { label: 'Applications', to: '/admin/applications', icon: 'mdi-account-multiple-check-outline' },
  { label: 'Hosts', to: '/admin/hosts', icon: 'mdi-home-group' },
  { label: 'Changes & Calendars', to: '/admin/changes', icon: 'mdi-calendar-clock-outline' },
  { label: 'Archive & Settings', to: '/admin/settings', icon: 'mdi-cog-outline' },
]

const navItems = computed(() => isStaff.value ? adminNavItems : hostNavItems.value)

function isActive(path) {
  if (path === '/host' || path === '/admin') {
    return route.path === path
  }
  return route.path.startsWith(path)
}

async function handleLogout() {
  await authStore.logout()
  router.push('/login')
}
</script>

<style scoped>
.portal-wrapper {
  background-color: var(--color-cream);
  min-height: 100vh;
  width: 100%;
  overflow-x: hidden;
}

.portal-main-container {
  min-width: 0;
  flex: 1 1 auto;
}

.portal-sidebar {
  width: 220px;
  background-color: var(--color-forest);
  flex-shrink: 0;
}

@media (min-width: 960px) {
  .portal-sidebar {
    min-height: 100vh;
  }
}

@media (max-width: 959px) {
  .portal-sidebar {
    width: 100%;
    overflow-x: hidden;
  }
  .sidebar-logo-card {
    flex-direction: row !important;
    justify-content: space-between !important;
    padding: 8px 14px !important;
  }
  .sidebar-logo {
    height: 32px;
  }
  .sidebar-portal-badge {
    margin-top: 0 !important;
  }
  .portal-nav {
    flex-direction: row !important;
    white-space: nowrap;
    padding: 0 12px 12px;
    gap: 6px;
  }
  .portal-nav-item {
    flex-shrink: 0;
  }
}

.sidebar-logo-card {
  background: transparent;
  border-radius: 12px;
}

.sidebar-logo {
  height: 48px;
  width: auto;
  object-fit: contain;
  filter: drop-shadow(0 0 8px rgba(255, 255, 255, 0.45));
}

.sidebar-portal-badge {
  color: #1E372E;
  background: #EEF0E8;
  padding: 2px 12px;
  border-radius: 99px;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}

.portal-nav-item {
  color: #DDE5D9 !important;
  border-radius: 8px;
  transition: all 0.15s ease;
}

.portal-nav-item .nav-icon,
.portal-nav-item .nav-label {
  color: inherit;
}

.portal-nav-item:hover:not(.locked):not(.active) {
  background: rgba(255, 255, 255, 0.08);
  color: #FFFFFF !important;
}

.portal-nav-item.active {
  background-color: var(--color-cream) !important;
  color: var(--color-forest) !important;
  font-weight: 600;
}

.portal-nav-item.locked {
  opacity: 0.55;
  cursor: not-allowed;
}

.portal-topbar {
  background-color: var(--color-cream);
  border-bottom: 1px solid var(--color-line);
}

.password-tip {
  background-color: #F7E3B0;
  border: 1px solid #E5C370;
}

.portal-main-content {
  background-color: var(--color-cream);
  padding: 22px;
}
</style>
