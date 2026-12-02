<template>
  <PortalLayout page-title="Changes & Calendars">
    <div v-if="loading" class="d-flex justify-center py-12">
      <v-progress-circular indeterminate color="primary" />
    </div>

    <v-alert v-else-if="error" type="error" variant="tonal" class="mt-4">
      {{ error }}
    </v-alert>

    <div v-else>
      <v-alert v-if="feedbackMsg" :type="feedbackType" variant="tonal" closable class="mb-4" @click:close="feedbackMsg = ''">
        {{ feedbackMsg }}
      </v-alert>

      <v-row>
        <!-- LEFT: PENDING CHANGE REQUESTS (7/12) -->
        <v-col cols="12" md="7">
          <v-card class="jays-card pa-6">
            <h2 class="font-serif text-h6 mb-4" style="color: #294C40;">
              Pending Change Requests ({{ pendingChanges.length }})
            </h2>

            <div v-if="!pendingChanges.length" class="text-body-2 text-center py-8" style="color: #6B6F69;">
              No pending property change requests.
            </div>

            <div class="d-flex flex-column ga-4">
              <div
                v-for="change in pendingChanges"
                :key="change.id"
                class="pa-4"
                style="border: 1px solid #E4DCCD; border-radius: 10px; background: #FBF8F3;"
              >
                <div class="d-flex align-center justify-space-between mb-3">
                  <div>
                    <div class="font-weight-bold text-body-1" style="color: #294C40;">
                      {{ change.property?.name || 'Property' }}
                    </div>
                    <div class="text-caption" style="color: #6B6F69;">
                      Host: {{ change.property?.user?.name || 'Unknown' }} · Submitted {{ formatDate(change.created_at) }}
                    </div>
                  </div>
                </div>

                <v-table density="compact" class="mb-3 bg-white rounded">
                  <thead>
                    <tr>
                      <th>Field</th>
                      <th>Proposed Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(val, key) in change.proposed_data" :key="key">
                      <td class="text-caption font-weight-bold text-capitalize">{{ String(key).replace(/_/g, ' ') }}</td>
                      <td class="text-caption">{{ formatVal(val) }}</td>
                    </tr>
                  </tbody>
                </v-table>

                <v-textarea
                  v-model="rejectNotes[change.id]"
                  label="Review note (required if rejecting)"
                  variant="outlined"
                  density="compact"
                  rows="2"
                  hide-details
                  class="mb-3 bg-white"
                />

                <div class="d-flex justify-end ga-2">
                  <v-btn
                    size="small"
                    variant="outlined"
                    color="error"
                    class="text-none"
                    :loading="processingId === change.id"
                    @click="rejectChange(change.id)"
                  >
                    Reject
                  </v-btn>
                  <v-btn
                    size="small"
                    color="#294C40"
                    class="text-none text-white"
                    :loading="processingId === change.id"
                    @click="approveChange(change.id)"
                  >
                    Approve
                  </v-btn>
                </div>
              </div>
            </div>
          </v-card>
        </v-col>

        <!-- RIGHT: CALENDARS & ADMIN BLOCKING (5/12) -->
        <v-col cols="12" md="5">
          <!-- Calendar Status -->
          <v-card class="jays-card pa-5 mb-4">
            <h3 class="font-serif text-h6 mb-3" style="color: #294C40;">Calendar Status</h3>
            <div v-if="!calendarStatus.length" class="text-body-2" style="color: #6B6F69;">
              No properties yet.
            </div>
            <v-table v-else density="compact">
              <thead>
                <tr>
                  <th>Property</th>
                  <th>Confirmed</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="c in calendarStatus" :key="c.id">
                  <td class="text-caption font-weight-medium">{{ c.name || c.host_name || 'Unnamed Property' }}</td>
                  <td class="text-caption" style="color: #6B6F69;">
                    {{ c.last_calendar_confirmed_at ? formatDate(c.last_calendar_confirmed_at) : 'Never' }}
                  </td>
                  <td>
                    <v-chip
                      size="x-small"
                      :style="c.is_calendar_stale
                        ? { background: '#FFF3CD', color: '#856404' }
                        : { background: '#D4EDDA', color: '#155724' }"
                    >
                      {{ c.is_calendar_stale ? 'Stale' : 'Up to date' }}
                    </v-chip>
                  </td>
                </tr>
              </tbody>
            </v-table>
          </v-card>

          <!-- Block Dates Form -->
          <v-card class="jays-card pa-5">
            <h3 class="font-serif text-h6 mb-3" style="color: #294C40;">Block Dates for Host</h3>
            <p class="text-caption mb-3" style="color: #6B6F69;">
              JAYS can block host dates for compliance or operational reasons. Hosts cannot override admin-blocked dates.
            </p>

            <v-select
              v-model="blockForm.host_id"
              :items="hosts"
              item-title="name"
              item-value="id"
              label="Select Host"
              variant="outlined"
              density="compact"
              class="mb-3"
            />

            <v-row dense class="mb-3">
              <v-col cols="6">
                <div class="text-caption mb-1" style="color: #6B6F69;">Start Date</div>
                <input v-model="blockForm.date_start" type="date" class="date-input" />
              </v-col>
              <v-col cols="6">
                <div class="text-caption mb-1" style="color: #6B6F69;">End Date</div>
                <input v-model="blockForm.date_end" type="date" class="date-input" />
              </v-col>
            </v-row>

            <v-textarea
              v-model="blockForm.reason"
              label="Reason"
              variant="outlined"
              density="compact"
              rows="2"
              class="mb-3"
            />

            <v-btn
              block
              color="#A85A38"
              class="text-none text-white"
              :loading="blocking"
              @click="submitBlockDates"
            >
              Block Dates
            </v-btn>
          </v-card>
        </v-col>
      </v-row>
    </div>
  </PortalLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import PortalLayout from '@/layouts/PortalLayout.vue'
import http from '@/api/http'

const loading = ref(true)
const error = ref('')
const pendingChanges = ref([])
const calendarStatus = ref([])
const hosts = ref([])

const rejectNotes = ref({})
const processingId = ref(null)
const blocking = ref(false)
const feedbackMsg = ref('')
const feedbackType = ref('success')

const blockForm = ref({
  host_id: null,
  date_start: '',
  date_end: '',
  reason: '',
})

async function loadData() {
  loading.value = true
  error.value = ''
  try {
    const [changesRes, hostsRes] = await Promise.all([
      http.get('/admin/changes'),
      http.get('/admin/hosts'),
    ])
    pendingChanges.value = changesRes.data.pending_changes || []
    calendarStatus.value = changesRes.data.calendar_status || []
    hosts.value = hostsRes.data.data || []
  } catch (err) {
    error.value = err.response?.data?.message || 'Could not load changes and calendars.'
  } finally {
    loading.value = false
  }
}

onMounted(loadData)

async function approveChange(id) {
  processingId.value = id
  try {
    await http.post(`/admin/changes/${id}/approve`, {})
    feedbackMsg.value = 'Change request approved and applied to property.'
    feedbackType.value = 'success'
    await loadData()
  } catch (err) {
    feedbackMsg.value = err.response?.data?.message || 'Failed to approve change.'
    feedbackType.value = 'error'
  } finally {
    processingId.value = null
  }
}

async function rejectChange(id) {
  const note = (rejectNotes.value[id] || '').trim()
  if (!note) {
    feedbackMsg.value = 'Please provide a review note when rejecting a change request.'
    feedbackType.value = 'error'
    return
  }
  processingId.value = id
  try {
    await http.post(`/admin/changes/${id}/reject`, { review_note: note })
    feedbackMsg.value = 'Change request rejected.'
    feedbackType.value = 'success'
    await loadData()
  } catch (err) {
    feedbackMsg.value = err.response?.data?.message || 'Failed to reject change.'
    feedbackType.value = 'error'
  } finally {
    processingId.value = null
  }
}

async function submitBlockDates() {
  if (!blockForm.value.host_id || !blockForm.value.date_start || !blockForm.value.date_end || !blockForm.value.reason.trim()) {
    feedbackMsg.value = 'Please fill in host, start date, end date, and reason.'
    feedbackType.value = 'error'
    return
  }
  blocking.value = true
  try {
    const res = await http.post('/admin/calendars/block', blockForm.value)
    feedbackMsg.value = `Blocked ${res.data.dates_blocked} date(s) for host.`
    feedbackType.value = 'success'
    blockForm.value = { host_id: null, date_start: '', date_end: '', reason: '' }
  } catch (err) {
    feedbackMsg.value = err.response?.data?.message || 'Could not block dates.'
    feedbackType.value = 'error'
  } finally {
    blocking.value = false
  }
}

function formatVal(val) {
  if (Array.isArray(val)) return val.join(', ')
  if (typeof val === 'object' && val !== null) return JSON.stringify(val)
  return String(val ?? '—')
}

function formatDate(dateStr) {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
}
</script>

<style scoped>
.date-input {
  width: 100%;
  padding: 7px 10px;
  border: 1px solid #C8C1B4;
  border-radius: 6px;
  background: #FFFFFF;
  font-size: 0.875rem;
}
</style>
