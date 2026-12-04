<template>
  <PortalLayout page-title="Applications Pipeline">
    <div v-if="loading" class="d-flex justify-center py-12">
      <v-progress-circular indeterminate color="primary" />
    </div>

    <v-alert v-else-if="error" type="error" variant="tonal" class="mt-4">
      {{ error }}
    </v-alert>

    <div v-else>
      <div class="d-flex align-center justify-space-between flex-wrap ga-3 mb-4">
        <p class="text-body-2 mb-0" style="color: #6B6F69;">
          Click any application card to review answers, verify references, score, and record a decision.
        </p>
        <div class="d-flex align-center ga-2 flex-wrap">
          <v-chip
            size="small"
            :variant="stageFilter === 'all' ? 'flat' : 'outlined'"
            :color="stageFilter === 'all' ? '#294C40' : undefined"
            class="cursor-pointer"
            @click="stageFilter = 'all'"
          >
            All Stages
          </v-chip>
          <v-chip
            v-for="col in columns"
            :key="`flt-${col.key}`"
            size="small"
            :variant="stageFilter === col.key ? 'flat' : 'outlined'"
            :color="stageFilter === col.key ? '#294C40' : undefined"
            class="cursor-pointer"
            @click="stageFilter = col.key"
          >
            {{ col.label }} ({{ (applicationsByStatus[col.key] || []).length }})
          </v-chip>
          <v-btn variant="outlined" size="small" color="primary" class="text-none" @click="loadApplications">
            <v-icon start size="16">mdi-refresh</v-icon>
            Refresh
          </v-btn>
        </div>
      </div>

      <v-row>
        <v-col
          v-for="col in visibleColumns"
          :key="col.key"
          cols="12"
          sm="6"
          lg="4"
        >
          <v-card class="jays-card pa-4 h-100" style="background: #FBF8F3; border-top: 3px solid;" :style="{ borderTopColor: col.chipText }">
            <div class="d-flex align-center justify-space-between mb-3">
              <span class="font-serif font-weight-bold text-subtitle-1" style="color: #294C40;">
                {{ col.label }}
              </span>
              <v-chip
                size="small"
                :style="{ background: col.chipBg, color: col.chipText }"
                class="font-weight-bold"
              >
                {{ (applicationsByStatus[col.key] || []).length }}
              </v-chip>
            </div>

            <div
              v-if="!(applicationsByStatus[col.key] || []).length"
              class="text-caption text-center py-6"
              style="color: #9A9E96; border: 1px dashed #DFD8CA; border-radius: 10px;"
            >
              No applications in this stage
            </div>

            <div class="d-flex flex-column ga-3" style="max-height: 62vh; overflow-y: auto;">
              <v-card
                v-for="app in applicationsByStatus[col.key] || []"
                :key="app.id"
                class="pa-3 cursor-pointer jays-card-interactive"
                elevation="0"
                style="background: #FFFFFF; border: 1px solid #E4DCCD; border-radius: 12px;"
                @click="router.push(`/admin/applications/${app.id}`)"
              >
                <div class="d-flex align-center ga-3 mb-2">
                  <v-avatar size="34" color="#294C40" class="text-white font-weight-bold text-caption">
                    {{ getInitials(app.user?.name) }}
                  </v-avatar>
                  <div style="min-width: 0;">
                    <div class="font-weight-bold text-body-2 text-truncate" style="color: #2D302D;">
                      {{ app.user?.name || 'Applicant #' + app.id }}
                    </div>
                    <div class="text-caption text-truncate" style="color: #6B6F69;">
                      {{ app.user?.city || 'Kenya' }} · {{ formatDate(app.submitted_at) }}
                    </div>
                  </div>
                </div>
                <div class="d-flex align-center ga-1 flex-wrap">
                  <v-chip
                    size="x-small"
                    :style="scoreStyle(app.evaluation?.total_score)"
                    class="font-weight-bold"
                  >
                    {{ app.evaluation?.total_score != null ? `${app.evaluation.total_score}/30` : 'Not scored' }}
                  </v-chip>
                  <v-chip
                    v-if="app.evaluation?.suggested_outcome"
                    size="x-small"
                    :style="outcomeStyle(app.evaluation.suggested_outcome)"
                    class="font-weight-medium text-capitalize"
                  >
                    {{ app.evaluation.suggested_outcome }}
                  </v-chip>
                </div>
                <div v-if="app.user_id || app.user?.id" class="mt-2 pt-2" style="border-top: 1px solid #F3EFE6;">
                  <WhatsAppNudgeButton
                    :host-id="app.user_id || app.user?.id"
                    :host-name="app.user?.name || 'Host'"
                    compact
                  />
                </div>
              </v-card>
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
import WhatsAppNudgeButton from '@/components/WhatsAppNudgeButton.vue'
import http from '@/api/http'

const router = useRouter()
const loading = ref(true)
const error = ref('')
const applicationsByStatus = ref({})
const stageFilter = ref('all')

const columns = [
  { key: 'submitted', label: 'Submitted', chipBg: '#FFF3CD', chipText: '#856404' },
  { key: 'in_verification', label: 'In Verification', chipBg: '#CCE5FF', chipText: '#004085' },
  { key: 'awaiting_agreement', label: 'Awaiting Agreement', chipBg: '#D4EDDA', chipText: '#155724' },
  { key: 'agreed', label: 'Agreed', chipBg: '#D1FAE5', chipText: '#065F46' },
  { key: 'conditional', label: 'Conditional', chipBg: '#FFE5D0', chipText: '#8B3A00' },
  { key: 'deferred', label: 'Deferred', chipBg: '#E2E3E5', chipText: '#383D41' },
]

const visibleColumns = computed(() => {
  if (stageFilter.value === 'all') return columns
  return columns.filter((c) => c.key === stageFilter.value)
})

function getInitials(name) {
  if (!name) return 'H'
  return String(name)
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('') || 'H'
}

async function loadApplications() {
  loading.value = true
  error.value = ''
  try {
    const res = await http.get('/admin/applications')
    applicationsByStatus.value = res.data.data || {}
  } catch (err) {
    error.value = err.response?.data?.message || 'Could not load applications.'
  } finally {
    loading.value = false
  }
}

onMounted(loadApplications)

function scoreStyle(score) {
  if (score == null) return { background: '#E8E0D0', color: '#5C4A32' }
  if (score >= 21) return { background: '#D4EDDA', color: '#155724' }
  if (score >= 15) return { background: '#FFF3CD', color: '#856404' }
  return { background: '#F8D7DA', color: '#721C24' }
}

function outcomeStyle(outcome) {
  const map = {
    approve: { background: '#D4EDDA', color: '#155724' },
    conditional: { background: '#FFE5D0', color: '#8B3A00' },
    defer: { background: '#E2E3E5', color: '#383D41' },
    reject: { background: '#F8D7DA', color: '#721C24' },
  }
  return map[outcome] || { background: '#E8E0D0', color: '#5C4A32' }
}

function formatDate(dateStr) {
  if (!dateStr) return 'Draft'
  return new Date(dateStr).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
}
</script>
