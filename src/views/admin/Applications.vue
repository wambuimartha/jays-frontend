<template>
  <PortalLayout page-title="Applications Pipeline">
    <div v-if="loading" class="d-flex justify-center py-12">
      <v-progress-circular indeterminate color="primary" />
    </div>

    <v-alert v-else-if="error" type="error" variant="tonal" class="mt-4">
      {{ error }}
    </v-alert>

    <div v-else>
      <div class="d-flex align-center justify-space-between mb-4">
        <p class="text-body-2 mb-0" style="color: #6B6F69;">
          Click any application card to review answers, verify references, score, and record a decision.
        </p>
        <v-btn variant="outlined" size="small" color="primary" class="text-none" @click="loadApplications">
          <v-icon start size="16">mdi-refresh</v-icon>
          Refresh
        </v-btn>
      </div>

      <div class="kanban-scroll d-flex ga-4 pb-4" style="overflow-x: auto;">
        <div
          v-for="col in columns"
          :key="col.key"
          class="kanban-col flex-shrink-0"
          style="width: 270px;"
        >
          <v-card class="jays-card pa-3" style="background: #FBF8F3;">
            <div class="d-flex align-center justify-space-between mb-3 px-1">
              <span class="font-serif font-weight-bold text-subtitle-2" style="color: #294C40;">
                {{ col.label }}
              </span>
              <v-chip
                size="x-small"
                :style="{ background: col.chipBg, color: col.chipText }"
                class="font-weight-bold"
              >
                {{ (applicationsByStatus[col.key] || []).length }}
              </v-chip>
            </div>

            <div
              v-if="!(applicationsByStatus[col.key] || []).length"
              class="text-caption text-center py-6"
              style="color: #9A9E96; border: 1px dashed #DFD8CA; border-radius: 8px;"
            >
              No applications
            </div>

            <div class="d-flex flex-column ga-2" style="max-height: 70vh; overflow-y: auto;">
              <v-card
                v-for="app in applicationsByStatus[col.key] || []"
                :key="app.id"
                class="pa-3 cursor-pointer"
                elevation="0"
                style="background: #FFFFFF; border: 1px solid #E4DCCD; border-radius: 10px;"
                @click="router.push(`/admin/applications/${app.id}`)"
              >
                <div class="font-weight-bold text-body-2 mb-1" style="color: #2D302D;">
                  {{ app.user?.name || 'Applicant #' + app.id }}
                </div>
                <div class="text-caption mb-2" style="color: #6B6F69;">
                  {{ app.user?.city || 'Kenya' }} · {{ formatDate(app.submitted_at) }}
                </div>
                <div class="d-flex align-center ga-1 flex-wrap">
                  <v-chip
                    size="x-small"
                    :style="scoreStyle(app.evaluation?.total_score)"
                    class="font-weight-medium"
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
        </div>
      </div>
    </div>
  </PortalLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import PortalLayout from '@/layouts/PortalLayout.vue'
import WhatsAppNudgeButton from '@/components/WhatsAppNudgeButton.vue'
import http from '@/api/http'

const router = useRouter()
const loading = ref(true)
const error = ref('')
const applicationsByStatus = ref({})

const columns = [
  { key: 'submitted', label: 'Submitted', chipBg: '#FFF3CD', chipText: '#856404' },
  { key: 'in_verification', label: 'In Verification', chipBg: '#CCE5FF', chipText: '#004085' },
  { key: 'awaiting_agreement', label: 'Awaiting Agreement', chipBg: '#D4EDDA', chipText: '#155724' },
  { key: 'conditional', label: 'Conditional', chipBg: '#FFE5D0', chipText: '#8B3A00' },
  { key: 'deferred', label: 'Deferred', chipBg: '#E2E3E5', chipText: '#383D41' },
]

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
