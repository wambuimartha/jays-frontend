<template>
  <PortalLayout page-title="Availability">
    <div v-if="loading" class="d-flex justify-center py-12">
      <v-progress-circular indeterminate color="primary" />
    </div>

    <div v-else class="availability-page">
      <h1 class="font-serif text-h4 mb-4">Availability calendar</h1>

      <v-row>
        <!-- Left: Month Calendar Grid -->
        <v-col cols="12" md="6">
          <v-card class="jays-card pa-6">
            <div class="d-flex align-center justify-space-between mb-2">
              <div class="d-flex align-center ga-2">
                <h2 class="font-serif text-h5 mb-0">{{ monthLabel }}</h2>
                <v-btn icon="mdi-chevron-left" variant="text" size="x-small" @click="shiftMonth(-1)" />
                <v-btn icon="mdi-chevron-right" variant="text" size="x-small" @click="shiftMonth(1)" />
              </div>
            </div>

            <div class="mb-4">
              <v-chip
                size="x-small"
                :class="isStale ? 'chip-warning' : ''"
                :style="!isStale ? 'background: #EEF0E8; color: #294C40;' : ''"
                class="font-weight-medium"
              >
                {{ lastConfirmedText }} · {{ isStale ? 'Confirmation due' : 'Up to date' }}
              </v-chip>
            </div>

            <!-- Weekday headers -->
            <div class="cal-grid cal-weekdays mb-2">
              <div v-for="wd in ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']" :key="wd" class="text-caption text-center font-weight-medium" style="color: #6B6F69;">
                {{ wd }}
              </div>
            </div>

            <!-- Days grid -->
            <div class="cal-grid mb-4">
              <div v-for="blank in leadingBlanks" :key="'b-' + blank" />
              <button
                v-for="day in monthDays"
                :key="day.date"
                type="button"
                class="cal-day-cell"
                :class="[
                  'status-' + day.status,
                  { selected: selectedDates.includes(day.date), past: day.isPast }
                ]"
                :disabled="day.isPast || day.status === 'blocked_admin'"
                @click="toggleDate(day.date)"
              >
                {{ day.dayNum }}
              </button>
            </div>

            <!-- Legend -->
            <div class="d-flex flex-wrap ga-2 mb-4">
              <span class="legend-pill status-open">Open</span>
              <span class="legend-pill status-blocked_host">Blocked by me</span>
              <span class="legend-pill status-blocked_admin">Blocked by JAYS</span>
            </div>

            <p class="text-caption mb-4" style="color: #6B6F69; line-height: 1.5;">
              Update within 24 hours of any change. JAYS can block dates but never opens them for you. Tap dates to select.
            </p>

            <div class="d-flex flex-wrap ga-2">
              <v-btn
                variant="outlined"
                color="primary"
                :loading="confirming"
                class="text-none font-weight-medium"
                @click="confirmUpToDate"
              >
                Confirm my calendar is up to date
              </v-btn>

              <v-btn
                v-if="selectedDates.length > 0"
                variant="flat"
                color="primary"
                :loading="updatingDates"
                class="text-none font-weight-medium text-white"
                @click="openSelectedDates"
              >
                Open {{ selectedDates.length }} selected
              </v-btn>

              <v-btn
                v-if="selectedDates.length > 0"
                variant="outlined"
                color="secondary"
                :loading="updatingDates"
                class="text-none font-weight-medium"
                @click="blockSelectedDates"
              >
                Block {{ selectedDates.length }} selected
              </v-btn>
            </div>

            <v-alert v-if="calFeedback" :type="calFeedbackType" variant="tonal" density="compact" class="mt-3">
              {{ calFeedback }}
            </v-alert>
          </v-card>
        </v-col>

        <!-- Right: Calendar Readiness Checklist -->
        <v-col cols="12" md="6">
          <v-card class="jays-card pa-6">
            <div class="text-caption font-weight-bold text-uppercase mb-1" style="color: #A85A38; letter-spacing: 0.5px;">
              Before you open dates
            </div>
            <h2 class="font-serif text-h5 mb-4">Calendar readiness checklist</h2>

            <div v-for="group in checklistGroups" :key="group.title" class="mb-4">
              <div class="text-body-2 font-weight-bold mb-1" style="color: #294C40;">{{ group.title }}</div>
              <div v-for="item in group.items" :key="item.key" class="checklist-item">
                <v-checkbox
                  v-model="checklistState[item.key]"
                  :label="item.label"
                  color="primary"
                  density="compact"
                  hide-details
                />
              </div>
            </div>

            <p class="text-caption mb-4" style="color: #6B6F69; line-height: 1.55;">
              By opening these dates, I confirm my home, household and schedule are ready and I am committed to hosting in line with JAYS standards.
            </p>

            <div class="d-flex flex-column ga-2">
              <v-btn
                color="secondary"
                variant="flat"
                size="large"
                block
                :disabled="!allChecked || selectedDates.length === 0"
                :loading="updatingDates"
                class="text-none font-weight-medium"
                @click="confirmAndOpenDates"
              >
                I confirm and open the selected dates
                <span v-if="selectedDates.length > 0" class="ml-1">({{ selectedDates.length }})</span>
              </v-btn>

              <v-btn
                variant="outlined"
                color="primary"
                block
                class="text-none font-weight-medium"
                @click="selectedDates = []"
              >
                Keep dates closed for now
              </v-btn>
            </div>

            <div class="text-caption mt-3" style="color: #6B6F69;">
              The confirm button stays disabled until every item is ticked.
              <span v-if="allChecked && selectedDates.length === 0"> Tap dates on the calendar to open them.</span>
            </div>
          </v-card>
        </v-col>
      </v-row>
    </div>
  </PortalLayout>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import PortalLayout from '@/layouts/PortalLayout.vue'
import http from '@/api/http'

const loading = ref(true)
const confirming = ref(false)
const updatingDates = ref(false)
const calFeedback = ref('')
const calFeedbackType = ref('success')

const now = new Date()
const currentMonth = ref(`${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`)
const calendarMap = ref({})
const isStale = ref(true)
const lastConfirmedAt = ref(null)
const selectedDates = ref([])

const checklistGroups = [
  {
    title: 'A. Household',
    items: [
      { key: 'a1', label: 'All adults know the proposed dates' },
      { key: 'a2', label: 'No family events or travel conflict' },
      { key: 'a3', label: 'Everyone is comfortable receiving a guest' },
    ],
  },
  {
    title: 'B. Physical home',
    items: [
      { key: 'b1', label: 'Guest room is clean and reserved' },
      { key: 'b2', label: 'Bedding and furnishings in good condition' },
      { key: 'b3', label: 'Water, electricity and bathroom reliable' },
      { key: 'b4', label: 'Safety basics in place' },
    ],
  },
  {
    title: 'C. Operations',
    items: [
      { key: 'c1', label: 'Check-in and check-out are clear' },
      { key: 'c2', label: 'Access or welcome arrangements planned' },
      { key: 'c3', label: 'House rules are current' },
      { key: 'c4', label: 'I can reply to guests in time' },
    ],
  },
  {
    title: 'D. Heart readiness',
    items: [
      { key: 'd1', label: 'Willing to welcome a guest respectfully' },
      { key: 'd2', label: 'I have the capacity to host' },
      { key: 'd3', label: 'Ready to engage without resentment' },
    ],
  },
  {
    title: 'E. Commitment',
    items: [
      { key: 'e1', label: 'Opening dates is a professional commitment' },
      { key: 'e2', label: 'I intend to honour confirmed bookings' },
      { key: 'e3', label: 'Avoidable cancellations affect my status' },
    ],
  },
]

const checklistState = reactive({})
checklistGroups.forEach((g) => g.items.forEach((i) => { checklistState[i.key] = false }))

const allChecked = computed(() => Object.values(checklistState).every(Boolean))

const monthLabel = computed(() => {
  const [y, m] = currentMonth.value.split('-').map(Number)
  return new Date(y, m - 1, 1).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })
})

const lastConfirmedText = computed(() => {
  if (!lastConfirmedAt.value) return 'Not yet confirmed'
  const d = new Date(lastConfirmedAt.value).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
  return `Last confirmed ${d}`
})

const leadingBlanks = computed(() => {
  const [y, m] = currentMonth.value.split('-').map(Number)
  const day = new Date(y, m - 1, 1).getDay() // 0=Sun..6=Sat
  return day === 0 ? 6 : day - 1 // Mon=0..Sun=6
})

const monthDays = computed(() => {
  const [y, m] = currentMonth.value.split('-').map(Number)
  const daysInMonth = new Date(y, m, 0).getDate()
  const todayStr = new Date().toISOString().slice(0, 10)
  const result = []
  for (let d = 1; d <= daysInMonth; d++) {
    const date = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`
    result.push({
      date,
      dayNum: d,
      status: calendarMap.value[date] || 'closed',
      isPast: date < todayStr,
    })
  }
  return result
})

async function fetchAvailability() {
  loading.value = true
  try {
    const res = await http.get(`/host/availability?month=${currentMonth.value}`)
    calendarMap.value = res.data.calendar || {}
    isStale.value = !!res.data.is_stale
    lastConfirmedAt.value = res.data.last_confirmed_at
  } finally {
    loading.value = false
  }
}

onMounted(fetchAvailability)

function shiftMonth(delta) {
  const [y, m] = currentMonth.value.split('-').map(Number)
  const dt = new Date(y, m - 1 + delta, 1)
  currentMonth.value = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}`
  selectedDates.value = []
  fetchAvailability()
}

function toggleDate(date) {
  const idx = selectedDates.value.indexOf(date)
  if (idx >= 0) {
    selectedDates.value.splice(idx, 1)
  } else {
    selectedDates.value.push(date)
  }
}

async function confirmUpToDate() {
  confirming.value = true
  calFeedback.value = ''
  try {
    const res = await http.post('/host/availability/confirm-calendar', { checklist: checklistState })
    lastConfirmedAt.value = res.data.confirmed_at
    isStale.value = false
    calFeedbackType.value = 'success'
    calFeedback.value = 'Calendar confirmed as up to date.'
  } catch (err) {
    calFeedbackType.value = 'error'
    calFeedback.value = err.response?.data?.message || 'Could not confirm calendar.'
  } finally {
    confirming.value = false
  }
}

async function blockSelectedDates() {
  updatingDates.value = true
  calFeedback.value = ''
  try {
    await http.post('/host/availability', { dates: selectedDates.value, status: 'blocked_host' })
    selectedDates.value = []
    await fetchAvailability()
    calFeedbackType.value = 'success'
    calFeedback.value = 'Selected dates blocked.'
  } finally {
    updatingDates.value = false
  }
}

async function openSelectedDates() {
  updatingDates.value = true
  calFeedback.value = ''
  try {
    await http.post('/host/availability', { dates: selectedDates.value, status: 'open' })
    selectedDates.value = []
    await fetchAvailability()
    calFeedbackType.value = 'success'
    calFeedback.value = 'Selected dates are now open (green).'
  } catch (err) {
    calFeedbackType.value = 'error'
    calFeedback.value = err.response?.data?.message || 'Could not open dates.'
  } finally {
    updatingDates.value = false
  }
}

async function confirmAndOpenDates() {
  updatingDates.value = true
  calFeedback.value = ''
  try {
    await http.post('/host/availability/confirm-calendar', { checklist: checklistState })
    await http.post('/host/availability', { dates: selectedDates.value, status: 'open' })
    selectedDates.value = []
    await fetchAvailability()
    calFeedbackType.value = 'success'
    calFeedback.value = 'Readiness confirmed and selected dates are now open.'
  } catch (err) {
    calFeedbackType.value = 'error'
    calFeedback.value = err.response?.data?.message || 'Could not open dates.'
  } finally {
    updatingDates.value = false
  }
}
</script>

<style scoped>
.cal-grid {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 6px;
}

.cal-day-cell {
  height: 40px;
  border-radius: 8px;
  border: 1px solid var(--color-line);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.12s ease;
  background: #FAF6EE;
  color: #2D302D;
}

.cal-day-cell.past {
  opacity: 0.45;
  cursor: not-allowed;
}

.cal-day-cell.status-open {
  background: #4E7A56;
  border-color: #3F6647;
  color: #FFFFFF;
}

.cal-day-cell.status-blocked_host {
  background: #F4D5CE;
  border-color: #E7B9AF;
  color: #7B3A22;
}

.cal-day-cell.status-blocked_admin {
  background: #294C40;
  border-color: #1E372E;
  color: #FFFFFF;
  cursor: not-allowed;
}

.cal-day-cell.selected {
  outline: 2.5px solid var(--color-forest);
  outline-offset: 1px;
}

.legend-pill {
  padding: 4px 12px;
  border-radius: 99px;
  font-size: 12px;
  font-weight: 500;
}

.legend-pill.status-open {
  background: #4E7A56;
  color: #FFFFFF;
}

.legend-pill.status-blocked_host {
  background: #F4D5CE;
  color: #7B3A22;
}

.legend-pill.status-blocked_admin {
  background: #294C40;
  color: #FFFFFF;
}

.checklist-item {
  border-bottom: 1px solid #F0EAE0;
}
</style>
