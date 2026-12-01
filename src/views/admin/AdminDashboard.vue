<template>
  <PortalLayout page-title="Admin Dashboard">
    <!-- Loading -->
    <div v-if="loading" class="d-flex justify-center py-12">
      <v-progress-circular indeterminate color="primary" />
    </div>

    <!-- Error -->
    <v-alert v-else-if="error" type="error" variant="tonal" class="mt-4">
      {{ error }}
    </v-alert>

    <!-- Content -->
    <div v-else-if="data">
      <v-row>
        <!-- LEFT COLUMN (8/12) -->
        <v-col cols="12" md="8">
          <!-- Target Homes Progress -->
          <v-card class="jays-card pa-6 mb-4">
            <div class="d-flex align-center justify-space-between mb-2">
              <h2 class="font-serif text-h5 mb-0">Active Homes</h2>
              <v-chip
                size="small"
                :style="{ background: '#A85A38', color: '#FFFFFF' }"
                class="font-weight-medium"
              >
                {{ targetRemaining }} more to go
              </v-chip>
            </div>
            <div class="text-h3 font-weight-bold mb-3" style="color: #294C40;">
              {{ data.target_homes?.current ?? 0 }}
              <span class="text-h5 font-weight-regular" style="color: #6B6F69;">
                / {{ data.target_homes?.target ?? 0 }}
              </span>
            </div>
            <v-progress-linear
              :model-value="targetProgress"
              color="#294C40"
              bg-color="#EEF0E8"
              height="12"
              rounded
            />
          </v-card>

          <!-- Pipeline Stats -->
          <v-row dense class="mb-2">
            <v-col
              v-for="stage in pipelineStages"
              :key="stage.key"
              cols="6"
              sm="4"
              md
            >
              <v-card
                class="pa-3 text-center cursor-pointer"
                :style="{ background: stage.color, border: '1px solid #E4DCCD', borderRadius: '12px' }"
                elevation="0"
                @click="router.push(stage.route)"
              >
                <div class="text-h4 font-weight-bold" style="color: #294C40;">
                  {{ data.pipeline?.[stage.key] ?? 0 }}
                </div>
                <div class="text-caption font-weight-medium mt-1" style="color: #6B6F69;">
                  {{ stage.label }}
                </div>
              </v-card>
            </v-col>
          </v-row>
        </v-col>

        <!-- RIGHT COLUMN (4/12) -->
        <v-col cols="12" md="4">
          <!-- Needs Attention -->
          <v-card class="jays-card pa-5 mb-4">
            <div class="d-flex align-center ga-2 mb-3">
              <v-icon color="warning">mdi-alert-circle-outline</v-icon>
              <h3 class="font-serif text-subtitle-1 mb-0">Needs Attention</h3>
            </div>

            <div
              v-if="!data.needs_attention?.length"
              class="text-body-2 text-center py-4"
              style="color: #6B6F69;"
            >
              All good — nothing needs attention
            </div>

            <div
              v-for="item in data.needs_attention"
              :key="item.link_id + item.type"
              class="d-flex align-start ga-3 py-2"
              style="border-bottom: 1px solid #F0EAE0;"
            >
              <v-icon size="18" :color="attentionIcon(item.type).color" class="mt-1">
                {{ attentionIcon(item.type).icon }}
              </v-icon>
              <div class="flex-grow-1">
                <div class="text-body-2 font-weight-medium">{{ item.label }}</div>
                <div class="text-caption" style="color: #6B6F69;">{{ item.detail }}</div>
              </div>
              <v-btn
                size="x-small"
                variant="outlined"
                color="primary"
                class="text-none"
                @click="router.push(attentionRoute(item))"
              >
                Review
              </v-btn>
            </div>
          </v-card>

          <!-- Recent Audit Log -->
          <v-card class="jays-card pa-5">
            <h3 class="font-serif text-subtitle-1 mb-3">Recent Activity</h3>
            <div
              v-if="!data.recent_audit?.length"
              class="text-body-2"
              style="color: #6B6F69;"
            >
              No recent activity.
            </div>
            <div
              v-for="(entry, i) in data.recent_audit?.slice(0, 10)"
              :key="i"
              class="d-flex align-start ga-2 py-1"
              style="border-bottom: 1px solid #F5F0EA;"
            >
              <div class="text-caption" style="color: #A0A59E; min-width: 80px;">
                {{ formatDate(entry.created_at) }}
              </div>
              <div class="text-caption flex-grow-1" style="color: #2D302D;">
                {{ entry.action }}
                <span v-if="entry.user?.name || entry.user_name" style="color: #6B6F69;"> · {{ entry.user?.name || entry.user_name }}</span>
              </div>
            </div>
          </v-card>
        </v-col>
      </v-row>
    </div>
  </PortalLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import PortalLayout from '@/layouts/PortalLayout.vue'
import http from '@/api/http'

const router = useRouter()
const loading = ref(true)
const error = ref('')
const data = ref(null)

onMounted(async () => {
  try {
    const res = await http.get('/admin/dashboard')
    data.value = res.data
  } catch (err) {
    error.value = err.response?.data?.message || 'Could not load dashboard.'
  } finally {
    loading.value = false
  }
})

const targetProgress = computed(() => {
  const t = data.value?.target_homes?.target ?? 0
  const c = data.value?.target_homes?.current ?? 0
  if (!t) return 0
  return Math.min(Math.round((c / t) * 100), 100)
})

const targetRemaining = computed(() => {
  const t = data.value?.target_homes?.target ?? 0
  const c = data.value?.target_homes?.current ?? 0
  return Math.max(t - c, 0)
})

const pipelineStages = [
  { key: 'new_requests', label: 'New Requests', color: '#E8E0D0', route: '/admin/requests' },
  { key: 'invited', label: 'Invited', color: '#CCE5FF', route: '/admin/requests' },
  { key: 'in_application', label: 'In Application', color: '#FFF3CD', route: '/admin/applications' },
  { key: 'submitted', label: 'Submitted', color: '#FFF3CD', route: '/admin/applications' },
  { key: 'in_verification', label: 'In Verification', color: '#CCE5FF', route: '/admin/applications' },
  { key: 'awaiting_agreement', label: 'Awaiting Agreement', color: '#D4EDDA', route: '/admin/hosts' },
  { key: 'active', label: 'Active', color: '#D4EDDA', route: '/admin/hosts' },
]

function attentionIcon(type) {
  if (type === 'stale_calendar') return { icon: 'mdi-calendar-alert', color: 'warning' }
  if (type === 'expiring_docs') return { icon: 'mdi-file-alert-outline', color: 'error' }
  if (type === 'pending_changes') return { icon: 'mdi-pencil-box-outline', color: 'info' }
  return { icon: 'mdi-alert-outline', color: 'warning' }
}

function attentionRoute(item) {
  if (item.type === 'stale_calendar') return '/admin/changes'
  if (item.type === 'expiring_docs') return '/admin/hosts'
  if (item.type === 'pending_changes') return '/admin/changes'
  return '/admin'
}

function formatDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  return d.toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
}
</script>
