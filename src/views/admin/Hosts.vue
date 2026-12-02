<template>
  <PortalLayout page-title="Hosts & Compliance">
    <div v-if="loading" class="d-flex justify-center py-12">
      <v-progress-circular indeterminate color="primary" />
    </div>

    <v-alert v-else-if="error" type="error" variant="tonal" class="mt-4">
      {{ error }}
    </v-alert>

    <v-row v-else>
      <!-- LEFT: HOST LIST (5/12) -->
      <v-col cols="12" md="5">
        <v-card class="jays-card pa-4">
          <v-text-field
            v-model="search"
            placeholder="Search hosts by name or email..."
            prepend-inner-icon="mdi-magnify"
            variant="outlined"
            density="compact"
            hide-details
            class="mb-3"
          />

          <div class="d-flex ga-1 flex-wrap mb-3">
            <v-chip
              v-for="f in statusFilters"
              :key="f.value"
              size="small"
              :variant="statusFilter === f.value ? 'flat' : 'outlined'"
              :color="statusFilter === f.value ? '#294C40' : undefined"
              class="text-none cursor-pointer"
              @click="statusFilter = f.value"
            >
              {{ f.label }}
            </v-chip>
          </div>

          <div v-if="!filteredHosts.length" class="text-body-2 text-center py-6" style="color: #6B6F69;">
            No hosts match this filter.
          </div>

          <v-list density="compact" class="pa-0">
            <v-list-item
              v-for="h in filteredHosts"
              :key="h.id"
              class="mb-1 rounded-lg cursor-pointer"
              :style="{
                borderLeft: selectedHostId === h.id ? '4px solid #294C40' : '4px solid transparent',
                background: selectedHostId === h.id ? '#F5F0E6' : 'transparent',
              }"
              @click="selectHost(h.id)"
            >
              <template #title>
                <span class="font-weight-bold text-body-2">{{ h.name }}</span>
              </template>
              <template #subtitle>
                <div class="text-caption">{{ h.property?.name || 'No property' }}</div>
                <div v-if="h.last_nudge" class="text-caption mt-1" style="color: #294C40;">
                  Last nudged {{ formatRelativeTime(h.last_nudge.sent_at) }} by {{ h.last_nudge.actor_name }}
                </div>
              </template>
              <template #append>
                <div class="d-flex flex-column align-end ga-1">
                  <v-chip size="x-small" :style="hostStatusStyle(h.status)" class="text-capitalize">
                    {{ h.status }}
                  </v-chip>
                  <v-chip
                    v-if="h.property"
                    size="x-small"
                    :style="h.property.is_calendar_stale
                      ? { background: '#FFF3CD', color: '#856404' }
                      : { background: '#D4EDDA', color: '#155724' }"
                  >
                    {{ h.property.is_calendar_stale ? 'Stale' : 'Up to date' }}
                  </v-chip>
                </div>
              </template>
            </v-list-item>
          </v-list>
        </v-card>
      </v-col>

      <!-- RIGHT: HOST DETAIL (7/12) -->
      <v-col cols="12" md="7">
        <v-card v-if="!selectedHostId" class="jays-card pa-8 text-center">
          <v-icon size="40" color="grey">mdi-home-account</v-icon>
          <p class="text-body-2 mt-2 mb-0" style="color: #6B6F69;">
            Select a host from the list to view their property, compliance documents, and enforcement options.
          </p>
        </v-card>

        <v-card v-else-if="detailLoading" class="jays-card pa-8 d-flex justify-center">
          <v-progress-circular indeterminate color="primary" />
        </v-card>

        <v-card v-else-if="detail" class="jays-card pa-6">
          <v-alert v-if="feedbackMsg" :type="feedbackType" variant="tonal" closable class="mb-4" @click:close="feedbackMsg = ''">
            {{ feedbackMsg }}
          </v-alert>

          <div class="d-flex align-start justify-space-between flex-wrap ga-2 mb-4 pb-4" style="border-bottom: 1px solid #EFEAE0;">
            <div>
              <h2 class="font-serif text-h5 mb-1" style="color: #294C40;">{{ detail.user.name }}</h2>
              <div class="text-body-2" style="color: #6B6F69;">
                {{ detail.user.email }} · {{ detail.user.phone || 'No phone' }}
              </div>
              <div v-if="detail.last_nudge" class="text-caption mt-1" style="color: #294C40;">
                Last nudged {{ formatRelativeTime(detail.last_nudge.sent_at) }} by {{ detail.last_nudge.actor_name }}
              </div>
              <div class="mt-3">
                <WhatsAppNudgeButton
                  :host-id="detail.user.id"
                  :host-name="detail.user.name"
                  @nudged="onHostNudged"
                />
              </div>
            </div>
            <v-chip size="small" :style="hostStatusStyle(detail.user.status)" class="text-capitalize font-weight-medium">
              {{ detail.user.status }}
            </v-chip>
          </div>

          <!-- Property & Application Summary -->
          <v-row dense class="mb-4">
            <v-col cols="6" sm="4">
              <div class="labelled-box pa-3" style="background: #FBF8F3; border-radius: 8px;">
                <div class="text-caption" style="color: #6B6F69;">Property</div>
                <div class="text-body-2 font-weight-bold">{{ detail.property?.name || '—' }}</div>
              </div>
            </v-col>
            <v-col cols="6" sm="4">
              <div class="labelled-box pa-3" style="background: #FBF8F3; border-radius: 8px;">
                <div class="text-caption" style="color: #6B6F69;">Application Score</div>
                <div class="text-body-2 font-weight-bold">
                  {{ detail.application?.total_score != null ? `${detail.application.total_score}/30` : 'Not evaluated' }}
                </div>
              </div>
            </v-col>
            <v-col cols="12" sm="4">
              <div class="labelled-box pa-3" style="background: #FBF8F3; border-radius: 8px;">
                <div class="text-caption" style="color: #6B6F69;">Calendar Confirmed</div>
                <div class="text-body-2 font-weight-bold">
                  {{ detail.calendar_last_confirmed ? formatDate(detail.calendar_last_confirmed) : 'Never' }}
                </div>
              </div>
            </v-col>
          </v-row>

          <!-- Agreements -->
          <div class="mb-4">
            <h3 class="font-serif text-subtitle-1 mb-2" style="color: #294C40;">Signed Agreements</h3>
            <div v-if="!detail.agreement_acceptances?.length" class="text-body-2" style="color: #6B6F69;">
              No agreements signed yet.
            </div>
            <div v-else class="d-flex flex-column ga-1">
              <div
                v-for="a in detail.agreement_acceptances"
                :key="a.id"
                class="d-flex justify-space-between text-body-2 py-1"
                style="border-bottom: 1px solid #F5F0EA;"
              >
                <span>{{ a.agreement?.title || 'Agreement' }} ({{ a.agreement?.version }})</span>
                <span style="color: #6B6F69;">{{ formatDate(a.accepted_at) }}</span>
              </div>
            </div>
          </div>

          <!-- Compliance Documents -->
          <div class="mb-5">
            <h3 class="font-serif text-subtitle-1 mb-2" style="color: #294C40;">Compliance Documents</h3>
            <v-row dense class="mb-3">
              <v-col v-for="cat in docCategories" :key="cat.key" cols="6" sm="3">
                <div class="pa-3 text-center" style="border: 1px solid #E4DCCD; border-radius: 8px; background: #FBF8F3;">
                  <div class="text-caption font-weight-medium mb-1">{{ cat.label }}</div>
                  <div class="text-body-2 font-weight-bold">
                    {{ (detail.compliance_documents?.[cat.key] || []).length }}
                  </div>
                  <div class="text-caption" style="color: #6B6F69;">
                    {{ latestDocStatus(detail.compliance_documents?.[cat.key]) }}
                  </div>
                </div>
              </v-col>
            </v-row>

            <div v-if="allDocs.length" class="d-flex flex-column ga-3">
              <div
                v-for="doc in allDocs"
                :key="doc.id"
                class="pa-4"
                style="border: 1px solid #E4DCCD; border-radius: 12px; background: #FFFFFF;"
              >
                <div class="d-flex align-center justify-space-between flex-wrap ga-2 mb-3">
                  <div class="d-flex align-center flex-wrap ga-2">
                    <v-chip size="x-small" style="background: #F7F1E7; color: #A85A38;" class="font-weight-bold text-uppercase">
                      {{ categoryLabel(doc.type) }}
                    </v-chip>
                    <span class="text-body-2 font-weight-medium" style="color: #2D302D;">
                      {{ doc.file_name || 'Uploaded document' }}
                    </span>
                    <span v-if="doc.expires_at" class="text-caption" style="color: #6B6F69;">
                      · Expires {{ formatDate(doc.expires_at) }}
                    </span>
                  </div>
                  <div class="d-flex align-center ga-2">
                    <v-chip size="small" :style="docStatusStyle(doc.status)" class="text-capitalize font-weight-medium">
                      {{ doc.status.replace(/_/g, ' ') }}
                    </v-chip>
                    <v-btn
                      size="small"
                      variant="outlined"
                      color="primary"
                      class="text-none"
                      :loading="loadingDocId === doc.id"
                      @click="viewDocument(doc)"
                    >
                      <v-icon start size="16">mdi-eye-outline</v-icon>
                      View Document
                    </v-btn>
                  </div>
                </div>

                <!-- Verified state -->
                <div
                  v-if="doc.status === 'verified'"
                  class="pa-3 rounded-lg d-flex align-center justify-space-between flex-wrap ga-2"
                  style="background: #EEF5EE; border: 1px solid #C8E0C9;"
                >
                  <div class="d-flex align-center ga-2 text-body-2" style="color: #155724;">
                    <v-icon size="18" color="#155724">mdi-check-circle-outline</v-icon>
                    <span>
                      <strong>Verified</strong>
                      <span v-if="doc.reviewed_at"> on {{ formatDate(doc.reviewed_at) }}</span>
                      <span v-if="doc.admin_feedback"> · Note: {{ doc.admin_feedback }}</span>
                    </span>
                  </div>
                  <v-btn
                    size="x-small"
                    variant="text"
                    color="warning"
                    class="text-none"
                    @click="reopenDocReview(doc)"
                  >
                    Request info instead
                  </v-btn>
                </div>

                <!-- Pending or More info needed state -->
                <div v-else>
                  <div
                    v-if="doc.status === 'more_info_needed' && doc.admin_feedback"
                    class="pa-2 px-3 rounded-lg mb-3 text-caption"
                    style="background: #FFF4EC; border: 1px solid #F2D5C8; color: #8A3A1C;"
                  >
                    <strong>Requested info:</strong> {{ doc.admin_feedback }}
                  </div>

                  <v-text-field
                    v-model="docFeedback[doc.id]"
                    label="Feedback / reason (optional for verify, recommended if requesting info)"
                    variant="outlined"
                    density="compact"
                    hide-details
                    class="mb-3"
                  />
                  <div class="d-flex align-center justify-end ga-2 flex-wrap">
                    <v-btn
                      size="small"
                      variant="outlined"
                      color="warning"
                      class="text-none"
                      :loading="reviewingDocId === doc.id"
                      @click="reviewDocument(doc, 'more_info_needed')"
                    >
                      <v-icon start size="16">mdi-message-alert-outline</v-icon>
                      {{ doc.status === 'more_info_needed' ? 'Update Info Request' : 'Request Info' }}
                    </v-btn>
                    <v-btn
                      size="small"
                      color="#294C40"
                      class="text-none text-white"
                      :loading="reviewingDocId === doc.id"
                      @click="reviewDocument(doc, 'verified')"
                    >
                      <v-icon start size="16">mdi-check-circle-outline</v-icon>
                      Verify Document
                    </v-btn>
                  </div>
                </div>
              </div>
            </div>
            <div v-else class="text-body-2" style="color: #6B6F69;">
              No compliance documents uploaded yet.
            </div>
          </div>

          <!-- Enforcement Actions -->
          <div class="pa-4 mb-4" style="border: 1px solid #E8C5B0; background: #FFF9F5; border-radius: 10px;">
            <div class="d-flex align-center ga-2 mb-3">
              <v-icon color="#A85A38" size="20">mdi-shield-alert-outline</v-icon>
              <h3 class="font-serif text-subtitle-1 mb-0" style="color: #A85A38;">Enforcement Actions</h3>
            </div>

            <v-textarea
              v-model="enforceReason"
              label="Reason (required for all enforcement actions)"
              variant="outlined"
              density="compact"
              rows="2"
              class="mb-3 bg-white"
            />

            <v-row dense class="mb-3">
              <v-col cols="6">
                <div class="text-caption mb-1" style="color: #6B6F69;">Block start date (if blocking)</div>
                <input v-model="blockStart" type="date" class="date-input" />
              </v-col>
              <v-col cols="6">
                <div class="text-caption mb-1" style="color: #6B6F69;">Block end date</div>
                <input v-model="blockEnd" type="date" class="date-input" />
              </v-col>
            </v-row>

            <div class="d-flex flex-wrap ga-2 mb-2">
              <v-btn size="small" color="#A85A38" class="text-none text-white" @click="confirmEnforce('block_dates')">
                Block Dates
              </v-btn>
              <v-btn
                v-if="detail.user.status !== 'suspended'"
                size="small"
                color="error"
                class="text-none"
                @click="confirmEnforce('suspend')"
              >
                Suspend Host
              </v-btn>
              <v-btn
                v-if="detail.user.status !== 'active'"
                size="small"
                color="#294C40"
                class="text-none text-white"
                @click="confirmEnforce('reactivate')"
              >
                Reactivate
              </v-btn>
              <v-btn
                v-if="detail.user.status !== 'deactivated'"
                size="small"
                variant="outlined"
                color="grey-darken-2"
                class="text-none"
                @click="confirmEnforce('deactivate')"
              >
                Deactivate
              </v-btn>
            </div>
            <div class="text-caption" style="color: #6B6F69;">
              Every action is saved in the audit log.
            </div>
          </div>

          <!-- Recent Enforcement History -->
          <div v-if="detail.enforcement_actions?.length">
            <h4 class="font-serif text-subtitle-2 mb-2" style="color: #294C40;">Recent Enforcement History</h4>
            <div
              v-for="act in detail.enforcement_actions"
              :key="act.id"
              class="text-caption py-2"
              style="border-bottom: 1px solid #F0EAE0;"
            >
              <strong class="text-capitalize">{{ act.action_type.replace(/_/g, ' ') }}</strong>
              — {{ act.reason }}
              <span style="color: #6B6F69;"> · {{ formatDate(act.created_at) }}</span>
            </div>
          </div>
        </v-card>
      </v-col>
    </v-row>

    <!-- In-app Document Viewer Dialog -->
    <v-dialog v-model="docViewerOpen" max-width="860" @update:model-value="!$event && closeDocViewer()">
      <v-card class="jays-card overflow-hidden">
        <div class="d-flex align-center justify-space-between flex-wrap ga-2 px-5 py-3" style="background: #294C40; color: #FFFFFF;">
          <div class="d-flex align-center ga-3">
            <v-btn
              variant="text"
              size="small"
              class="text-none text-white px-2"
              @click="closeDocViewer"
            >
              <v-icon start size="18">mdi-arrow-left</v-icon>
              Back
            </v-btn>
            <div class="text-body-2 font-weight-bold text-white">
              {{ docViewerDoc ? categoryLabel(docViewerDoc.type) : '' }} — {{ docViewerDoc?.file_name || 'Document' }}
            </div>
          </div>
          <div class="d-flex align-center ga-2">
            <v-chip
              v-if="docViewerDoc"
              size="x-small"
              :style="docStatusStyle(docViewerDoc.status)"
              class="text-capitalize font-weight-medium"
            >
              {{ docViewerDoc.status.replace(/_/g, ' ') }}
            </v-chip>
            <v-btn
              v-if="docViewerUrl"
              :href="docViewerUrl"
              :download="docViewerDoc?.file_name || 'document'"
              variant="outlined"
              size="small"
              class="text-none text-white"
              style="border-color: rgba(255,255,255,0.5);"
            >
              <v-icon start size="16">mdi-download</v-icon>
              Download
            </v-btn>
          </div>
        </div>

        <div class="pa-4 text-center" style="background: #F7F1E7; max-height: 72vh; overflow: auto;">
          <iframe
            v-if="docViewerIsPdf && docViewerUrl"
            :src="docViewerUrl"
            title="Compliance document preview"
            style="width: 100%; height: 65vh; border: none; border-radius: 8px; background: #FFFFFF;"
          />
          <img
            v-else-if="docViewerUrl"
            :src="docViewerUrl"
            :alt="docViewerDoc?.file_name || 'Compliance document'"
            style="max-width: 100%; max-height: 66vh; object-fit: contain; border-radius: 8px; border: 1px solid #E4DCCD; background: #FFFFFF;"
          />
        </div>

        <div
          v-if="docViewerDoc && docViewerDoc.status !== 'verified'"
          class="d-flex align-center justify-space-between flex-wrap ga-2 px-5 py-3"
          style="background: #FFFFFF; border-top: 1px solid #E4DCCD;"
        >
          <v-btn variant="text" class="text-none" @click="closeDocViewer">
            <v-icon start size="16">mdi-arrow-left</v-icon>
            Back to Host
          </v-btn>
          <div class="d-flex align-center ga-2">
            <v-btn
              size="small"
              variant="outlined"
              color="warning"
              class="text-none"
              :loading="reviewingDocId === docViewerDoc.id"
              @click="reviewFromViewer('more_info_needed')"
            >
              Request Info
            </v-btn>
            <v-btn
              size="small"
              color="#294C40"
              class="text-none text-white"
              :loading="reviewingDocId === docViewerDoc.id"
              @click="reviewFromViewer('verified')"
            >
              <v-icon start size="16">mdi-check-circle-outline</v-icon>
              Verify Document
            </v-btn>
          </div>
        </div>
      </v-card>
    </v-dialog>

    <!-- Confirm Dialog -->
    <v-dialog v-model="confirmDialog" max-width="440">
      <v-card class="pa-6">
        <h3 class="font-serif text-h6 mb-2 text-capitalize" style="color: #294C40;">
          Confirm: {{ pendingAction.replace(/_/g, ' ') }}
        </h3>
        <p class="text-body-2 mb-4" style="color: #6B6F69;">
          Are you sure you want to perform this action on <strong>{{ detail?.user?.name }}</strong>?
        </p>
        <div class="d-flex justify-end ga-2">
          <v-btn variant="text" class="text-none" @click="confirmDialog = false">Cancel</v-btn>
          <v-btn
            color="#A85A38"
            class="text-none text-white"
            :loading="enforcing"
            @click="executeEnforce"
          >
            Confirm
          </v-btn>
        </div>
      </v-card>
    </v-dialog>
  </PortalLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import PortalLayout from '@/layouts/PortalLayout.vue'
import WhatsAppNudgeButton from '@/components/WhatsAppNudgeButton.vue'
import http from '@/api/http'

const route = useRoute()

const loading = ref(true)
const error = ref('')
const hosts = ref([])
const search = ref('')
const statusFilter = ref('all')

const selectedHostId = ref(null)
const detailLoading = ref(false)
const detail = ref(null)

const enforceReason = ref('')
const blockStart = ref('')
const blockEnd = ref('')
const confirmDialog = ref(false)
const pendingAction = ref('')
const enforcing = ref(false)
const feedbackMsg = ref('')
const feedbackType = ref('success')

const statusFilters = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Suspended', value: 'suspended' },
  { label: 'Deactivated', value: 'deactivated' },
]

const docCategories = [
  { key: 'licence', label: 'Licence' },
  { key: 'tax_records', label: 'Tax Records' },
  { key: 'insurance', label: 'Insurance' },
  { key: 'safety', label: 'Safety' },
]

const filteredHosts = computed(() => {
  return hosts.value.filter((h) => {
    const matchesStatus = statusFilter.value === 'all' || h.status === statusFilter.value
    const q = search.value.trim().toLowerCase()
    const matchesQuery = !q
      || (h.name || '').toLowerCase().includes(q)
      || (h.email || '').toLowerCase().includes(q)
    return matchesStatus && matchesQuery
  })
})

async function loadHosts() {
  loading.value = true
  error.value = ''
  try {
    const res = await http.get('/admin/hosts')
    hosts.value = res.data.data || []
    if (route.params.id) {
      await selectHost(Number(route.params.id))
    }
  } catch (err) {
    error.value = err.response?.data?.message || 'Could not load hosts.'
  } finally {
    loading.value = false
  }
}

async function selectHost(id) {
  selectedHostId.value = id
  detailLoading.value = true
  feedbackMsg.value = ''
  try {
    const res = await http.get(`/admin/hosts/${id}`)
    detail.value = res.data.data
  } catch (err) {
    feedbackMsg.value = err.response?.data?.message || 'Could not load host details.'
    feedbackType.value = 'error'
  } finally {
    detailLoading.value = false
  }
}

function confirmEnforce(actionType) {
  if (!enforceReason.value.trim()) {
    feedbackMsg.value = 'Please enter a reason before taking an enforcement action.'
    feedbackType.value = 'error'
    return
  }
  if (actionType === 'block_dates' && (!blockStart.value || !blockEnd.value)) {
    feedbackMsg.value = 'Please select both start and end dates to block.'
    feedbackType.value = 'error'
    return
  }
  pendingAction.value = actionType
  confirmDialog.value = true
}

async function executeEnforce() {
  enforcing.value = true
  try {
    const payload = {
      action_type: pendingAction.value,
      reason: enforceReason.value,
    }
    if (pendingAction.value === 'block_dates') {
      payload.date_start = blockStart.value
      payload.date_end = blockEnd.value
    }
    await http.post(`/admin/hosts/${selectedHostId.value}/enforce`, payload)
    confirmDialog.value = false
    enforceReason.value = ''
    feedbackMsg.value = 'Enforcement action recorded.'
    feedbackType.value = 'success'
    await loadHosts()
    await selectHost(selectedHostId.value)
  } catch (err) {
    feedbackMsg.value = err.response?.data?.message || 'Enforcement action failed.'
    feedbackType.value = 'error'
    confirmDialog.value = false
  } finally {
    enforcing.value = false
  }
}

onMounted(loadHosts)

const docFeedback = ref({})
const reviewingDocId = ref(null)
const loadingDocId = ref(null)
const docViewerOpen = ref(false)
const docViewerUrl = ref('')
const docViewerDoc = ref(null)
const docViewerIsPdf = ref(false)

const allDocs = computed(() => {
  const grouped = detail.value?.compliance_documents || {}
  return Object.values(grouped).flat()
})

function categoryLabel(type) {
  return docCategories.find((c) => c.key === type)?.label || type
}

function docStatusStyle(status) {
  const map = {
    verified: { background: '#D4EDDA', color: '#155724' },
    pending_review: { background: '#FFF3CD', color: '#856404' },
    more_info_needed: { background: '#F8D7DA', color: '#721C24' },
  }
  return map[status] || { background: '#E2E3E5', color: '#383D41' }
}

async function viewDocument(doc) {
  loadingDocId.value = doc.id
  try {
    const res = await http.get(`/admin/documents/${doc.id}/view`, { responseType: 'blob' })
    if (docViewerUrl.value) URL.revokeObjectURL(docViewerUrl.value)
    docViewerUrl.value = URL.createObjectURL(res.data)
    docViewerDoc.value = doc
    const mime = res.data?.type || ''
    docViewerIsPdf.value = mime.includes('pdf') || (doc.file_name || '').toLowerCase().endsWith('.pdf')
    docViewerOpen.value = true
  } catch (err) {
    feedbackMsg.value = err.response?.data?.message || 'Could not open document.'
    feedbackType.value = 'error'
  } finally {
    loadingDocId.value = null
  }
}

function closeDocViewer() {
  docViewerOpen.value = false
  if (docViewerUrl.value) {
    URL.revokeObjectURL(docViewerUrl.value)
    docViewerUrl.value = ''
  }
  docViewerDoc.value = null
}

function reopenDocReview(doc) {
  doc.status = 'more_info_needed'
  docFeedback.value[doc.id] = doc.admin_feedback || ''
}

async function reviewFromViewer(status) {
  if (!docViewerDoc.value) return
  const target = docViewerDoc.value
  await reviewDocument(target, status)
  closeDocViewer()
}

async function reviewDocument(doc, status) {
  reviewingDocId.value = doc.id
  feedbackMsg.value = ''
  try {
    await http.put(`/admin/documents/${doc.id}/review`, {
      status,
      admin_feedback: docFeedback.value[doc.id] || '',
    })
    feedbackMsg.value = status === 'verified' ? 'Document marked as verified.' : 'Requested more info from host.'
    feedbackType.value = 'success'
    await loadHosts()
    await selectHost(selectedHostId.value)
  } catch (err) {
    feedbackMsg.value = err.response?.data?.message || 'Failed to review document.'
    feedbackType.value = 'error'
  } finally {
    reviewingDocId.value = null
  }
}

function latestDocStatus(docs) {
  if (!docs || !docs.length) return 'None'
  return docs[0].status.replace(/_/g, ' ')
}

function hostStatusStyle(status) {
  const map = {
    active: { background: '#D4EDDA', color: '#155724' },
    suspended: { background: '#F8D7DA', color: '#721C24' },
    deactivated: { background: '#E2E3E5', color: '#383D41' },
  }
  return map[status] || { background: '#E8E0D0', color: '#5C4A32' }
}

function formatDate(dateStr) {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

function formatRelativeTime(dateStr) {
  if (!dateStr) return ''
  const diffMs = Date.now() - new Date(dateStr).getTime()
  const mins = Math.max(0, Math.floor(diffMs / 60000))
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  return days === 1 ? '1 day ago' : `${days} days ago`
}

async function onHostNudged() {
  await loadHosts()
  if (selectedHostId.value) {
    await selectHost(selectedHostId.value)
  }
}
</script>

<style scoped>
.date-input {
  width: 100%;
  padding: 6px 10px;
  border: 1px solid #C8C1B4;
  border-radius: 6px;
  background: #FFFFFF;
  font-size: 0.875rem;
}
</style>
