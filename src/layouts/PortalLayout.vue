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

        <!-- TOP RIGHT: USER PROFILE & SECURITY MENU -->
        <div class="d-flex align-center ga-3">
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
                  prepend-icon="mdi-shield-lock-outline"
                  title="Security & Password"
                  @click="showSecurityDialog = true"
                />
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

      <!-- DISMISSIBLE TIP: PASSWORD TIP -->
      <div
        v-if="showPasswordTip"
        class="password-tip mx-4 mx-md-6 mt-3 pa-3 rounded-lg d-flex align-center justify-space-between"
      >
        <div class="d-flex align-center ga-2 text-body-2" style="color: #294C40;">
          <v-icon size="18" color="secondary">mdi-lightbulb-outline</v-icon>
          <span>Prefer a password? Add one under Security in your profile menu.</span>
        </div>
        <v-btn
          icon="mdi-close"
          variant="text"
          size="x-small"
          aria-label="Dismiss tip"
          @click="dismissPasswordTip"
        />
      </div>

      <!-- MAIN PAGE VIEW -->
      <main class="portal-main-content flex-grow-1 pa-4 pa-md-6">
        <slot />
      </main>
    </div>

    <!-- SECURITY DIALOG -->
    <SecurityDialog v-model="showSecurityDialog" />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import IMAGES from '@/config/images'
import SecurityDialog from '@/components/SecurityDialog.vue'

defineProps({
  pageTitle: {
    type: String,
    default: '',
  },
})

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

const showSecurityDialog = ref(false)
const tipDismissed = ref(localStorage.getItem('jays_password_tip_dismissed') === 'true')

const user = computed(() => authStore.user)
const isStaff = computed(() => authStore.isStaff)
const userName = computed(() => user.value?.name || 'User')
const userEmail = computed(() => user.value?.email || '')
const homeRoute = computed(() => isStaff.value ? '/admin' : '/host')

const showPasswordTip = computed(() => {
  return !authStore.hasPassword && !tipDismissed.value
})

function dismissPasswordTip() {
  tipDismissed.value = true
  localStorage.setItem('jays_password_tip_dismissed', 'true')
}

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
