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

      <v-tabs v-model="activeTab" color="#294C40" class="mb-4" style="border-bottom: 1px solid #E4DCCD;">
        <v-tab value="changes" class="text-none font-weight-medium">
          Pending Change Requests
          <v-chip size="x-small" color="#294C40" variant="tonal" class="ml-2">
            {{ pendingChanges.length }}
          </v-chip>
        </v-tab>
        <v-tab value="calendars" class="text-none font-weight-medium">
          Calendar Status
          <v-chip size="x-small" color="#294C40" variant="tonal" class="ml-2">
            {{ calendarStatus.length }}
          </v-chip>
        </v-tab>
      </v-tabs>

      <!-- TAB 1: PENDING CHANGE REQUESTS -->
      <v-card v-if="activeTab === 'changes'" class="jays-card pa-6">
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

      <!-- TAB 2: CALENDARS & ADMIN BLOCKING -->
      <v-row v-else>
        <v-col cols="12" md="8">
          <!-- Calendar Status (Interactive) -->
          <v-card class="jays-card pa-5 mb-4">
            <div class="d-flex align-center justify-space-between mb-3">
              <div>
                <h3 class="font-serif text-h6 mb-0" style="color: #294C40;">Calendar Status</h3>
                <p class="text-caption mb-0" style="color: #6B6F69;">
                  Click any property to inspect open &amp; blocked dates.
                </p>
              </div>
              <v-chip size="x-small" color="primary" variant="tonal">
                {{ calendarStatus.length }} homes
              </v-chip>
            </div>
            <div v-if="!calendarStatus.length" class="text-body-2" style="color: #6B6F69;">
              No properties yet.
            </div>
            <v-table v-else density="compact">
              <thead>
                <tr>
                  <th>Property</th>
                  <th>Open / Blocked</th>
                  <th>Confirmed</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="c in calendarStatus"
                  :key="c.id"
                  class="cursor-pointer cal-status-row"
                  @click="openHostCalendar(c)"
                >
                  <td class="text-caption font-weight-bold" style="color: #294C40;">
                    {{ c.name || c.host_name || 'Unnamed Property' }}
                  </td>
                  <td class="text-caption">
                    <span class="font-weight-bold" style="color: #2E7D32;">{{ c.open_days_count ?? 0 }}</span>
                    <span style="color: #9A9E96;"> / </span>
                    <span class="font-weight-bold" style="color: #C62828;">{{ c.blocked_days_count ?? 0 }}</span>
                  </td>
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
        </v-col>
        <v-col cols="12" md="4">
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

    <!-- Interactive Host Calendar Inspector Dialog -->
    <v-dialog v-model="calModalOpen" max-width="640">
      <v-card class="jays-card pa-5">
        <div class="d-flex align-center justify-space-between mb-3">
          <div>
            <h3 class="font-serif text-h6 mb-0" style="color: #294C40;">
              {{ activeProperty?.name || 'Host Calendar' }}
            </h3>
            <div class="text-caption" style="color: #6B6F69;">
              Host: {{ activeProperty?.host_name || '—' }} ·
              Last confirmed: {{ calData?.last_confirmed_at ? formatDate(calData.last_confirmed_at) : 'Never' }}
            </div>
          </div>
          <v-btn icon="mdi-close" variant="text" size="small" @click="calModalOpen = false" />
        </div>

        <div class="d-flex align-center justify-space-between mb-3">
          <div class="d-flex align-center ga-2">
            <v-btn icon="mdi-chevron-left" size="small" variant="outlined" @click="shiftInspectorMonth(-1)" />
            <span class="font-serif text-subtitle-1 font-weight-bold" style="color: #294C40;">
              {{ inspectorMonthLabel }}
            </span>
            <v-btn icon="mdi-chevron-right" size="small" variant="outlined" @click="shiftInspectorMonth(1)" />
          </div>
          <div v-if="calData?.counts" class="d-flex ga-2 flex-wrap">
            <v-chip size="x-small" color="success" variant="flat">{{ calData.counts.open }} Open</v-chip>
            <v-chip size="x-small" color="error" variant="flat">{{ calData.counts.blocked_host }} Host Blocked</v-chip>
            <v-chip size="x-small" color="#294C40" variant="flat" class="text-white">{{ calData.counts.blocked_admin }} JAYS Blocked</v-chip>
          </div>
        </div>

        <div v-if="calLoading" class="d-flex justify-center py-8">
          <v-progress-circular indeterminate color="primary" />
        </div>
        <div v-else>
          <div class="admin-cal-grid mb-3">
            <div v-for="w in ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']" :key="w" class="text-center text-caption font-weight-bold" style="color: #6B6F69;">
              {{ w }}
            </div>
            <div v-for="b in inspectorLeadingBlanks" :key="`b-${b}`" />
            <button
              v-for="day in inspectorDays"
              :key="day.date"
              type="button"
              class="admin-cal-cell"
              :class="`status-${day.status}`"
              @click="selectedInspectorDay = day"
            >
              {{ day.dayNum }}
            </button>
          </div>

          <div v-if="selectedInspectorDay" class="pa-3 rounded-lg mb-3" style="background: #FAF6EE; border: 1px solid #E4DCCD;">
            <div class="d-flex align-center justify-space-between flex-wrap ga-2">
              <div class="text-body-2">
                <strong>{{ selectedInspectorDay.date }}</strong>:
                <span class="text-capitalize">{{ selectedInspectorDay.status.replace('_', ' ') }}</span>
                <span v-if="selectedInspectorDay.reason" style="color: #6B6F69;"> — {{ selectedInspectorDay.reason }}</span>
              </div>
              <v-btn
                v-if="activeProperty?.user_id"
                size="x-small"
                color="#A85A38"
                variant="flat"
                class="text-none text-white"
                @click="prefillBlockFromDay(selectedInspectorDay.date)"
              >
                Block from this date
              </v-btn>
            </div>

            <div v-if="modalBlockOpen" class="mt-3 pt-3" style="border-top: 1px solid #E4DCCD;">
              <v-row dense class="mb-2">
                <v-col cols="6">
                  <div class="text-caption mb-1" style="color: #6B6F69;">Start Date</div>
                  <input v-model="modalBlockForm.date_start" type="date" class="date-input" />
                </v-col>
                <v-col cols="6">
                  <div class="text-caption mb-1" style="color: #6B6F69;">End Date</div>
                  <input v-model="modalBlockForm.date_end" type="date" class="date-input" />
                </v-col>
              </v-row>
              <v-text-field
                v-model="modalBlockForm.reason"
                label="Reason for blocking"
                variant="outlined"
                density="compact"
                hide-details
                class="mb-2"
              />
              <v-alert v-if="modalBlockError" type="error" variant="tonal" density="compact" class="mb-2">
                {{ modalBlockError }}
              </v-alert>
              <div class="d-flex justify-end ga-2">
                <v-btn size="x-small" variant="text" class="text-none" @click="modalBlockOpen = false">Cancel</v-btn>
                <v-btn
                  size="x-small"
                  color="#A85A38"
                  variant="flat"
                  class="text-none text-white"
                  :loading="modalBlocking"
                  @click="submitModalBlock"
                >
                  Confirm Block
                </v-btn>
              </div>
            </div>
          </div>
        </div>
      </v-card>
    </v-dialog>
  </PortalLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import PortalLayout from '@/layouts/PortalLayout.vue'
import http from '@/api/http'

const activeTab = ref('changes')
const loading = ref(true)
const error = ref('')
const pendingChanges = ref([])
const calendarStatus = ref([])
const hosts = ref([])

const calModalOpen = ref(false)
const calLoading = ref(false)
const activeProperty = ref(null)
const inspectorMonth = ref(new Date().toISOString().slice(0, 7))
const calData = ref(null)
const selectedInspectorDay = ref(null)
const modalBlockOpen = ref(false)
const modalBlocking = ref(false)
const modalBlockError = ref('')
const modalBlockForm = ref({ date_start: '', date_end: '', reason: '' })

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

const inspectorMonthLabel = computed(() => {
  const [y, m] = inspectorMonth.value.split('-').map(Number)
  return new Date(y, m - 1, 1).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })
})

const inspectorLeadingBlanks = computed(() => {
  const [y, m] = inspectorMonth.value.split('-').map(Number)
  const day = new Date(y, m - 1, 1).getDay()
  return day === 0 ? 6 : day - 1
})

const inspectorDays = computed(() => {
  const [y, m] = inspectorMonth.value.split('-').map(Number)
  const total = new Date(y, m, 0).getDate()
  const cal = calData.value?.calendar || {}
  const reasons = calData.value?.reasons || {}
  const res = []
  for (let d = 1; d <= total; d++) {
    const date = `${inspectorMonth.value}-${String(d).padStart(2, '0')}`
    res.push({
      date,
      dayNum: d,
      status: cal[date] || 'closed',
      reason: reasons[date] || '',
    })
  }
  return res
})

async function openHostCalendar(prop) {
  activeProperty.value = prop
  selectedInspectorDay.value = null
  modalBlockOpen.value = false
  modalBlockError.value = ''
  calModalOpen.value = true
  await loadInspectorCalendar()
}

async function loadInspectorCalendar() {
  if (!activeProperty.value?.id) return
  calLoading.value = true
  try {
    const res = await http.get(`/admin/calendars/${activeProperty.value.id}?month=${inspectorMonth.value}`)
    calData.value = res.data
  } finally {
    calLoading.value = false
  }
}

function shiftInspectorMonth(delta) {
  const [y, m] = inspectorMonth.value.split('-').map(Number)
  const dt = new Date(y, m - 1 + delta, 1)
  inspectorMonth.value = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}`
  selectedInspectorDay.value = null
  modalBlockOpen.value = false
  loadInspectorCalendar()
}

function prefillBlockFromDay(dateStr) {
  modalBlockError.value = ''
  modalBlockForm.value = {
    date_start: dateStr,
    date_end: dateStr,
    reason: modalBlockForm.value.reason || '',
  }
  modalBlockOpen.value = true
}

async function submitModalBlock() {
  if (!activeProperty.value?.user_id || !modalBlockForm.value.date_start || !modalBlockForm.value.date_end || !modalBlockForm.value.reason.trim()) {
    modalBlockError.value = 'Please enter start date, end date, and a reason.'
    return
  }
  modalBlocking.value = true
  modalBlockError.value = ''
  try {
    const res = await http.post('/admin/calendars/block', {
      host_id: activeProperty.value.user_id,
      date_start: modalBlockForm.value.date_start,
      date_end: modalBlockForm.value.date_end,
      reason: modalBlockForm.value.reason.trim(),
    })
    modalBlockOpen.value = false
    modalBlockForm.value.reason = ''
    feedbackMsg.value = `Blocked ${res.data.dates_blocked} date(s) for ${activeProperty.value.host_name || 'host'}.`
    feedbackType.value = 'success'
    await Promise.all([loadInspectorCalendar(), loadData()])
  } catch (err) {
    modalBlockError.value = err.response?.data?.message || 'Could not block dates.'
  } finally {
    modalBlocking.value = false
  }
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

.cal-status-row:hover {
  background-color: #FAF6EE;
}

.admin-cal-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 6px;
}

.admin-cal-cell {
  height: 38px;
  border-radius: 8px;
  font-size: 0.82rem;
  font-weight: 600;
  border: 1px solid #E4DCCD;
  cursor: pointer;
}

.admin-cal-cell.status-open {
  background: #4E7A56;
  border-color: #3E6445;
  color: #FFFFFF;
}

.admin-cal-cell.status-blocked_host {
  background: #D93829;
  border-color: #B02A1E;
  color: #FFFFFF;
}

.admin-cal-cell.status-blocked_admin {
  background: #294C40;
  border-color: #1E372E;
  color: #FFFFFF;
}

.admin-cal-cell.status-closed {
  background: #F5F2EB;
  color: #6B6F69;
}
</style>
