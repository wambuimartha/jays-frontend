<template>
  <PortalLayout page-title="Application Review">
    <div v-if="loading" class="d-flex justify-center py-12">
      <v-progress-circular indeterminate color="primary" />
    </div>

    <v-alert v-else-if="error" type="error" variant="tonal" class="mt-4">
      {{ error }}
    </v-alert>

    <div v-else-if="app">
      <!-- Header -->
      <div class="d-flex align-center justify-space-between flex-wrap ga-3 mb-4">
        <div class="d-flex align-center ga-3">
          <h2 class="font-serif text-h5 mb-0" style="color: #294C40;">
            {{ app.user?.name || 'Applicant #' + app.id }}
          </h2>
          <v-chip
            size="small"
            :style="statusStyle(app.status)"
            class="font-weight-medium text-capitalize"
          >
            {{ (app.status || '').replace(/_/g, ' ') }}
          </v-chip>
        </div>
        <div class="d-flex align-center ga-2">
          <v-menu location="bottom end">
            <template #activator="{ props: dlProps }">
              <v-btn
                v-bind="dlProps"
                variant="outlined"
                color="primary"
                size="small"
                class="text-none"
              >
                <v-icon start size="16">mdi-download-outline</v-icon>
                Download Data
              </v-btn>
            </template>
            <v-list density="compact">
              <v-list-item prepend-icon="mdi-file-pdf-box" title="Download PDF Report" @click="downloadApplicationData('pdf')" />
              <v-list-item prepend-icon="mdi-file-delimited-outline" title="Download CSV" @click="downloadApplicationData('csv')" />
              <v-list-item prepend-icon="mdi-code-json" title="Download JSON" @click="downloadApplicationData('json')" />
            </v-list>
          </v-menu>
          <v-btn
            variant="text"
            color="primary"
            class="text-none"
            @click="router.push('/admin/applications')"
          >
            <v-icon start size="18">mdi-arrow-left</v-icon>
            Back to pipeline
          </v-btn>
        </div>
      </div>

      <v-alert v-if="feedbackMsg" :type="feedbackType" variant="tonal" closable class="mb-4" @click:close="feedbackMsg = ''">
        {{ feedbackMsg }}
      </v-alert>

      <!-- Tabs -->
      <v-tabs v-model="selectedTab" color="#294C40" class="mb-4">
        <v-tab value="application" class="text-none">Application</v-tab>
        <v-tab value="references" class="text-none">References</v-tab>
        <v-tab value="evaluation" class="text-none">Evaluation</v-tab>
        <v-tab value="verification" class="text-none">Verification</v-tab>
        <v-tab value="decision" class="text-none">Decision</v-tab>
      </v-tabs>

      <v-window v-model="selectedTab">
        <!-- TAB 1: APPLICATION -->
        <v-window-item value="application">
          <v-card class="jays-card pa-6 mb-4">
            <div class="d-flex flex-wrap ga-6 mb-4 pb-4" style="border-bottom: 1px solid #EFEAE0;">
              <div class="labelled-box">
                <div class="text-caption" style="color: #6B6F69;">Email</div>
                <div class="text-body-2 font-weight-medium">{{ app.user?.email }}</div>
              </div>
              <div class="labelled-box">
                <div class="text-caption" style="color: #6B6F69;">Phone</div>
                <div class="text-body-2 font-weight-medium">{{ app.user?.phone || '—' }}</div>
              </div>
              <div class="labelled-box">
                <div class="text-caption" style="color: #6B6F69;">Submitted</div>
                <div class="text-body-2 font-weight-medium">{{ formatDate(app.submitted_at) }}</div>
              </div>
            </div>

            <div v-for="sec in applicationSections" :key="sec.title" class="mb-6">
              <h3 class="font-serif text-subtitle-1 mb-3" style="color: #294C40;">
                {{ sec.title }}
              </h3>
              <v-row dense>
                <v-col
                  v-for="field in sec.fields"
                  :key="field.key"
                  cols="12"
                  :md="field.wide ? 12 : 6"
                >
                  <div class="labelled-box pa-3" style="background: #FBF8F3; border-radius: 8px; border: 1px solid #EFEAE0;">
                    <div class="text-caption mb-1" style="color: #6B6F69;">{{ field.label }}</div>
                    <div class="text-body-2" style="white-space: pre-wrap;">
                      {{ getFieldDisplay(app.answers, field) }}
                    </div>
                  </div>
                </v-col>
              </v-row>
            </div>

            <!-- Photos -->
            <div>
              <h3 class="font-serif text-subtitle-1 mb-3" style="color: #294C40;">
                G. Uploaded Photos ({{ photoUrls.length }})
              </h3>
              <div v-if="!photoUrls.length" class="text-body-2" style="color: #6B6F69;">
                No photos uploaded.
              </div>
              <v-row v-else dense>
                <v-col v-for="p in photoUrls" :key="p.id" cols="6" sm="4" md="3">
                  <div class="rounded-lg overflow-hidden pa-1" style="border: 1px solid #E4DCCD; background: #fff;">
                    <v-img
                      :src="p.url"
                      aspect-ratio="4/3"
                      cover
                      class="rounded"
                    />
                    <div class="d-flex justify-end pt-1">
                      <v-btn size="x-small" variant="text" color="primary" class="text-none px-1" @click="savePhoto(p)">
                        <v-icon start size="14">mdi-download</v-icon>
                        Save
                      </v-btn>
                    </div>
                  </div>
                </v-col>
              </v-row>
            </div>
          </v-card>
        </v-window-item>

        <!-- TAB 2: REFERENCES -->
        <v-window-item value="references">
          <v-card class="jays-card pa-6">
            <h3 class="font-serif text-h6 mb-4" style="color: #294C40;">Character & Church References</h3>
            <div v-if="!app.references?.length" class="text-body-2" style="color: #6B6F69;">
              No references recorded for this application.
            </div>
            <div v-else class="d-flex flex-column ga-4">
              <div
                v-for="refItem in app.references"
                :key="refItem.id"
                class="pa-4"
                style="border: 1px solid #E4DCCD; border-radius: 10px; background: #FBF8F3;"
              >
                <div class="d-flex align-center justify-space-between flex-wrap ga-2 mb-2">
                  <div>
                    <span class="font-weight-bold text-body-1">{{ refItem.referee_name }}</span>
                    <span class="text-caption ml-2" style="color: #6B6F69;">
                      {{ refItem.relationship }} · {{ refItem.contact }}
                    </span>
                  </div>
                  <v-chip
                    size="small"
                    :style="refItem.confirmed
                      ? { background: '#D4EDDA', color: '#155724' }
                      : { background: '#E2E3E5', color: '#383D41' }"
                  >
                    {{ refItem.confirmed ? 'Confirmed' : 'Pending' }}
                  </v-chip>
                </div>
                <v-textarea
                  v-model="refNotes[refItem.id]"
                  label="Reference call notes"
                  variant="outlined"
                  density="compact"
                  rows="2"
                  hide-details
                  class="mb-3 bg-white"
                />
                <div class="d-flex justify-end ga-2">
                  <v-btn
                    size="small"
                    :color="refItem.confirmed ? 'error' : 'primary'"
                    variant="flat"
                    class="text-none text-white"
                    :loading="savingRefId === refItem.id"
                    @click="toggleReference(refItem)"
                  >
                    {{ refItem.confirmed ? 'Mark Pending' : 'Mark Confirmed' }}
                  </v-btn>
                </div>
              </div>
            </div>
          </v-card>
        </v-window-item>

        <!-- TAB 3: EVALUATION -->
        <v-window-item value="evaluation">
          <v-card class="jays-card pa-6">
            <p class="text-body-2 mb-4" style="color: #6B6F69;">
              Score each section according to the evaluation rubric. Total out of 30 points.
            </p>
            <v-table density="comfortable" class="mb-4">
              <thead>
                <tr>
                  <th>Section</th>
                  <th>Criteria</th>
                  <th style="width: 70px;">Max</th>
                  <th style="width: 110px;">Score</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="row in evalRows" :key="row.key">
                  <td>
                    <v-chip size="x-small" :style="{ background: '#294C40', color: '#FFFFFF' }" class="font-weight-bold">
                      {{ row.letter }}
                    </v-chip>
                  </td>
                  <td class="text-body-2">{{ row.label }}</td>
                  <td class="text-body-2 font-weight-medium">{{ row.max }}</td>
                  <td>
                    <v-text-field
                      :model-value="evalForm[row.key]"
                      type="number"
                      :min="0"
                      :max="row.max"
                      variant="outlined"
                      density="compact"
                      hide-details
                      @update:model-value="clampScore(row.key, row.max, $event)"
                    />
                  </td>
                </tr>
              </tbody>
            </v-table>

            <v-textarea
              v-model="evalForm.notes"
              label="Evaluation notes"
              variant="outlined"
              rows="3"
              class="mb-4"
              @update:model-value="evalSaved = false"
            />

            <v-alert
              v-if="evalFeedback"
              :type="evalFeedbackType"
              variant="tonal"
              density="compact"
              class="mb-4"
              closable
              @click:close="evalFeedback = ''"
            >
              {{ evalFeedback }}
            </v-alert>

            <div class="d-flex align-center justify-space-between flex-wrap ga-3 pt-2" style="border-top: 1px solid #EFEAE0;">
              <div class="d-flex align-center ga-3">
                <div class="text-h6 font-weight-bold" style="color: #294C40;">
                  Total: {{ computedTotal }} / 30
                </div>
                <v-chip
                  size="small"
                  :style="outcomeStyle(computedOutcome)"
                  class="font-weight-medium text-capitalize"
                >
                  Suggested: {{ computedOutcome }}
                </v-chip>
              </div>
              <v-btn
                :color="evalSaved ? 'success' : '#294C40'"
                class="text-none text-white"
                :prepend-icon="evalSaved ? 'mdi-check-circle-outline' : undefined"
                :loading="savingEval"
                @click="saveEvaluation"
              >
                {{ evalSaved ? 'Evaluation Saved' : 'Save Evaluation' }}
              </v-btn>
            </div>
          </v-card>
        </v-window-item>

        <!-- TAB 4: VERIFICATION -->
        <v-window-item value="verification">
          <v-card class="jays-card pa-6">
            <h3 class="font-serif text-h6 mb-4" style="color: #294C40;">Verification Checklist</h3>
            <div class="d-flex flex-column ga-3">
              <div
                v-for="stepDef in verificationStepDefs"
                :key="stepDef.key"
                class="pa-4"
                style="border: 1px solid #E4DCCD; border-radius: 10px; background: #FBF8F3;"
              >
                <div class="d-flex align-center justify-space-between mb-2">
                  <span class="font-weight-bold text-body-2">{{ stepDef.label }}</span>
                  <v-chip
                    size="small"
                    :style="getStepData(stepDef.key)?.completed
                      ? { background: '#D4EDDA', color: '#155724' }
                      : { background: '#E2E3E5', color: '#383D41' }"
                  >
                    {{ getStepData(stepDef.key)?.completed ? 'Complete' : 'Pending' }}
                  </v-chip>
                </div>
                <v-textarea
                  v-model="stepNotes[stepDef.key]"
                  label="Notes"
                  variant="outlined"
                  density="compact"
                  rows="2"
                  hide-details
                  class="mb-3 bg-white"
                />
                <div class="d-flex justify-end">
                  <v-btn
                    size="small"
                    :color="getStepData(stepDef.key)?.completed ? 'grey' : '#294C40'"
                    :variant="getStepData(stepDef.key)?.completed ? 'outlined' : 'flat'"
                    class="text-none"
                    :class="{ 'text-white': !getStepData(stepDef.key)?.completed }"
                    :loading="savingStep === stepDef.key"
                    @click="toggleStep(stepDef.key)"
                  >
                    {{ getStepData(stepDef.key)?.completed ? 'Mark Incomplete' : 'Mark Complete' }}
                  </v-btn>
                </div>
              </div>
            </div>
          </v-card>
        </v-window-item>

        <!-- TAB 5: DECISION -->
        <v-window-item value="decision">
          <v-card class="jays-card pa-6">
            <h3 class="font-serif text-h6 mb-4" style="color: #294C40;">Application Decision</h3>

            <v-alert v-if="!app.evaluation" type="warning" variant="tonal" class="mb-4">
              Complete the Evaluation tab first so a score is recorded before making a final decision.
            </v-alert>

            <div v-else class="pa-4 mb-5" style="background: #FBF8F3; border-radius: 10px; border: 1px solid #E4DCCD;">
              <div class="d-flex align-center ga-4 flex-wrap">
                <div>
                  <div class="text-caption" style="color: #6B6F69;">Evaluation Score</div>
                  <div class="text-h5 font-weight-bold" style="color: #294C40;">
                    {{ app.evaluation.total_score }} / 30
                  </div>
                </div>
                <div>
                  <div class="text-caption" style="color: #6B6F69;">Suggested Outcome</div>
                  <v-chip size="small" :style="outcomeStyle(app.evaluation.suggested_outcome)" class="text-capitalize mt-1">
                    {{ app.evaluation.suggested_outcome }}
                  </v-chip>
                </div>
                <div v-if="app.evaluation.decision">
                  <div class="text-caption" style="color: #6B6F69;">Recorded Decision</div>
                  <v-chip size="small" :style="statusStyle(app.evaluation.decision)" class="text-capitalize mt-1">
                    {{ app.evaluation.decision }}
                  </v-chip>
                </div>
              </div>
            </div>

            <div class="d-flex flex-wrap ga-3">
              <v-btn color="#294C40" class="text-none text-white" @click="openDecisionModal('approved')">
                Approve
              </v-btn>
              <v-btn color="#A85A38" class="text-none text-white" @click="openDecisionModal('conditional')">
                Conditional Approval
              </v-btn>
              <v-btn variant="outlined" color="grey-darken-2" class="text-none" @click="openDecisionModal('deferred')">
                Defer
              </v-btn>
              <v-btn variant="outlined" color="error" class="text-none" @click="openDecisionModal('rejected')">
                Do Not Proceed
              </v-btn>
            </div>
          </v-card>
        </v-window-item>
      </v-window>

      <!-- Decision Modal -->
      <v-dialog v-model="decisionDialog" max-width="520">
        <v-card class="pa-6">
          <h3 class="font-serif text-h6 mb-3 text-capitalize" style="color: #294C40;">
            Confirm Decision: {{ decisionForm.decision }}
          </h3>
          <v-textarea
            v-model="decisionForm.decision_notes"
            label="Decision notes"
            variant="outlined"
            rows="3"
            class="mb-3"
          />
          <v-textarea
            v-if="decisionForm.decision === 'conditional'"
            v-model="decisionForm.conditions"
            label="Conditions (required)"
            variant="outlined"
            rows="3"
            class="mb-3"
          />
          <v-textarea
            v-model="decisionForm.decision_override_reason"
            :label="(decisionForm.decision === 'approved' && (app?.evaluation?.total_score ?? computedTotal) >= 15)
              ? 'Override reason (optional for score 15+)'
              : 'Override reason (if different from suggested outcome)'"
            variant="outlined"
            rows="2"
            class="mb-4"
          />
          <div class="d-flex justify-end ga-2">
            <v-btn variant="text" class="text-none" @click="decisionDialog = false">Cancel</v-btn>
            <v-btn
              color="#294C40"
              class="text-none text-white"
              :loading="savingDecision"
              @click="submitDecision"
            >
              Confirm Decision
            </v-btn>
          </div>
        </v-card>
      </v-dialog>
    </div>
  </PortalLayout>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import PortalLayout from '@/layouts/PortalLayout.vue'
import http from '@/api/http'
import { downloadReportPdf } from '@/utils/exportPdf'

const route = useRoute()
const router = useRouter()

const loading = ref(true)
const error = ref('')
const app = ref(null)
const selectedTab = ref('application')
const feedbackMsg = ref('')
const feedbackType = ref('success')

const photoUrls = ref([])
const refNotes = ref({})
const savingRefId = ref(null)
const stepNotes = ref({})
const savingStep = ref(null)
const savingEval = ref(false)
const evalFeedback = ref('')
const evalFeedbackType = ref('success')
const savingDecision = ref(false)
const decisionDialog = ref(false)

const evalSaved = ref(false)

const evalForm = ref({
  score_a: 0,
  score_b: 0,
  score_c: 0,
  score_d: 0,
  score_e: 0,
  score_f: 0,
  score_g: 0,
  notes: '',
})

const decisionForm = ref({
  decision: 'approved',
  decision_notes: '',
  conditions: '',
  decision_override_reason: '',
})

const evalRows = [
  { key: 'score_a', letter: 'A', label: 'Christian Foundations & Alignment', max: 2 },
  { key: 'score_b', letter: 'B', label: 'Home & Space Suitability', max: 5 },
  { key: 'score_c', letter: 'C', label: 'Family & Household Dynamics', max: 5 },
  { key: 'score_d', letter: 'D', label: 'Faith & Lifestyle Alignment', max: 5 },
  { key: 'score_e', letter: 'E', label: 'Hosting Experience & Vision', max: 5 },
  { key: 'score_f', letter: 'F', label: 'References', max: 3 },
  { key: 'score_g', letter: 'G', label: 'Practical Readiness', max: 5 },
]

const verificationStepDefs = [
  { key: 'referee_contacted', label: 'Referee Contacted' },
  { key: 'alignment_conversation', label: 'Alignment Conversation' },
  { key: 'home_walkthrough', label: 'Home Walkthrough' },
  { key: 'decision_communicated', label: 'Decision Communicated' },
]

const applicationSections = [
  {
    title: 'A. About you and your home',
    fields: [
      { keys: ['host_names', 'full_name'], label: 'Full Name(s) of Host(s)' },
      { keys: ['phone'], label: 'Phone' },
      { keys: ['email'], label: 'Email' },
      { keys: ['location', 'city_neighbourhood'], label: 'Location (town & neighbourhood)' },
      { keys: ['category'], label: 'Accommodation Category' },
      { keys: ['property_type'], label: 'Property Type' },
      { keys: ['adults_count'], label: 'Adults in Household' },
      { keys: ['children_count'], label: 'Children in Household' },
      { keys: ['other_occupants'], label: 'Other Occupants', wide: true },
    ],
  },
  {
    title: 'B. Connection and motivation',
    fields: [
      { keys: ['heard_from'], label: 'How They Heard About JAYS' },
      { keys: ['knows_someone'], label: 'Knows Someone in JAYS' },
      { keys: ['knows_someone_details'], label: 'Who Referred / Connection Details', wide: true },
      { keys: ['why_jays'], label: 'Why They Want to Host with JAYS', wide: true },
      { keys: ['references'], label: 'Character / Church References', wide: true },
    ],
  },
  {
    title: 'C. Hospitality style',
    fields: [
      { keys: ['hosted_before'], label: 'Hosted Guests Before' },
      { keys: ['welcome_style'], label: 'How They Welcome Guests', wide: true },
      { keys: ['enjoy_most'], label: 'What They Enjoy Most About Hosting', wide: true },
    ],
  },
  {
    title: 'D. The guest space',
    fields: [
      { keys: ['guest_space_description', 'home_description'], label: 'Description of Guest Space', wide: true },
      { keys: ['guest_access'], label: 'Guest Access' },
      { keys: ['amenities'], label: 'Amenities', wide: true },
      { keys: ['clean_and_safe'], label: 'Cleanliness & Safety Practices', wide: true },
    ],
  },
  {
    title: 'E. Faith and values',
    fields: [
      { keys: ['faith_hospitality', 'faith_story'], label: 'Faith & Hospitality Alignment', wide: true },
      { keys: ['comfortable_all_guests'], label: 'Comfortable Welcoming All Guests' },
      { keys: ['household_practices'], label: 'Household Practices / Expectations', wide: true },
    ],
  },
  {
    title: 'F. Hosting expectations',
    fields: [
      { keys: ['hosting_frequency'], label: 'Hosting Frequency' },
      { keys: ['preferred_stay_lengths'], label: 'Preferred Stay Lengths' },
      { keys: ['availability_limits'], label: 'Availability Limits / Notes', wide: true },
    ],
  },
  {
    title: 'G. Your commitment',
    fields: [
      { keys: ['commitments'], label: 'Commitments Agreed To', wide: true },
      { keys: ['anything_else'], label: 'Anything Else Shared', wide: true },
    ],
  },
]

function getFieldDisplay(answers, field) {
  if (!answers) return '—'
  const keys = field.keys || [field.key]
  for (const k of keys) {
    const val = answers[k]
    if (val !== null && val !== undefined && val !== '' && (!Array.isArray(val) || val.length > 0)) {
      if (k === 'references' && Array.isArray(val)) {
        return val
          .map((r) => `${r.referee_name || '—'} (${r.relationship || '—'} · ${r.contact || '—'})`)
          .join('\n')
      }
      return formatAnswer(val)
    }
  }
  return '—'
}

function clampScore(key, max, raw) {
  evalSaved.value = false
  if (raw === '' || raw === null || raw === undefined) {
    evalForm.value[key] = 0
    return
  }
  let num = Math.floor(Number(raw))
  if (Number.isNaN(num) || num < 0) num = 0
  if (num > max) num = max
  evalForm.value[key] = num
}

const computedTotal = computed(() => {
  return (Number(evalForm.value.score_a) || 0)
    + (Number(evalForm.value.score_b) || 0)
    + (Number(evalForm.value.score_c) || 0)
    + (Number(evalForm.value.score_d) || 0)
    + (Number(evalForm.value.score_e) || 0)
    + (Number(evalForm.value.score_f) || 0)
    + (Number(evalForm.value.score_g) || 0)
})

const computedOutcome = computed(() => {
  const t = computedTotal.value
  if (t >= 25) return 'approve'
  if (t >= 18) return 'conditional'
  if (t >= 12) return 'defer'
  return 'reject'
})

async function loadApplication() {
  loading.value = true
  error.value = ''
  try {
    const res = await http.get(`/admin/applications/${route.params.id}`)
    app.value = res.data.data

    if (app.value.evaluation) {
      evalSaved.value = true
      Object.assign(evalForm.value, {
        score_a: app.value.evaluation.score_a ?? 0,
        score_b: app.value.evaluation.score_b ?? 0,
        score_c: app.value.evaluation.score_c ?? 0,
        score_d: app.value.evaluation.score_d ?? 0,
        score_e: app.value.evaluation.score_e ?? 0,
        score_f: app.value.evaluation.score_f ?? 0,
        score_g: app.value.evaluation.score_g ?? 0,
        notes: app.value.evaluation.notes ?? '',
      })
    }

    for (const r of app.value.references || []) {
      refNotes.value[r.id] = r.notes || ''
    }

    for (const s of app.value.verification_steps || []) {
      stepNotes.value[s.step] = s.notes || ''
    }

    await loadPhotos(app.value.photos || [])
  } catch (err) {
    error.value = err.response?.data?.message || 'Could not load application.'
  } finally {
    loading.value = false
  }
}

async function loadPhotos(photos) {
  revokePhotoUrls()
  const loaded = []
  for (const p of photos) {
    try {
      const res = await http.get(`/admin/photos/${p.id}`, { responseType: 'blob' })
      loaded.push({ id: p.id, url: URL.createObjectURL(res.data) })
    } catch {
      // skip broken photo
    }
  }
  photoUrls.value = loaded
}

function revokePhotoUrls() {
  for (const p of photoUrls.value) {
    URL.revokeObjectURL(p.url)
  }
  photoUrls.value = []
}

onMounted(loadApplication)
onBeforeUnmount(revokePhotoUrls)

async function toggleReference(refItem) {
  savingRefId.value = refItem.id
  try {
    const res = await http.put(`/admin/references/${refItem.id}/confirm`, {
      confirmed: !refItem.confirmed,
      notes: refNotes.value[refItem.id] || '',
    })
    Object.assign(refItem, res.data.data)
    showFeedback('Reference updated.', 'success')
  } catch (err) {
    showFeedback(err.response?.data?.message || 'Failed to update reference.', 'error')
  } finally {
    savingRefId.value = null
  }
}

async function saveEvaluation() {
  savingEval.value = true
  evalFeedback.value = ''
  try {
    const res = await http.put(`/admin/applications/${app.value.id}/evaluation`, evalForm.value)
    app.value.evaluation = res.data.data
    evalSaved.value = true
    evalFeedbackType.value = 'success'
    evalFeedback.value = 'Evaluation saved successfully.'
    showFeedback('Evaluation saved successfully.', 'success')
  } catch (err) {
    const msg = err.response?.data?.message || 'Failed to save evaluation.'
    evalFeedbackType.value = 'error'
    evalFeedback.value = msg
    showFeedback(msg, 'error')
  } finally {
    savingEval.value = false
  }
}

function getStepData(stepKey) {
  return (app.value?.verification_steps || []).find((s) => s.step === stepKey)
}

async function toggleStep(stepKey) {
  savingStep.value = stepKey
  const current = getStepData(stepKey)
  try {
    const res = await http.put(`/admin/applications/${app.value.id}/verification/${stepKey}`, {
      completed: !current?.completed,
      notes: stepNotes.value[stepKey] || '',
    })
    const updated = res.data.data
    if (!app.value.verification_steps) app.value.verification_steps = []
    const idx = app.value.verification_steps.findIndex((s) => s.step === stepKey)
    if (idx >= 0) {
      app.value.verification_steps[idx] = updated
    } else {
      app.value.verification_steps.push(updated)
    }
    if (updated.completed && app.value.status === 'submitted') {
      app.value.status = 'in_verification'
    }
    showFeedback('Verification step updated.', 'success')
  } catch (err) {
    showFeedback(err.response?.data?.message || 'Failed to update step.', 'error')
  } finally {
    savingStep.value = null
  }
}

function openDecisionModal(decision) {
  decisionForm.value = {
    decision,
    decision_notes: '',
    conditions: '',
    decision_override_reason: '',
  }
  decisionDialog.value = true
}

async function submitDecision() {
  if (decisionForm.value.decision === 'conditional' && !decisionForm.value.conditions.trim()) {
    showFeedback('Conditions are required for conditional approval.', 'error')
    return
  }
  savingDecision.value = true
  try {
    await http.post(`/admin/applications/${app.value.id}/decision`, decisionForm.value)
    decisionDialog.value = false
    router.push('/admin/applications')
  } catch (err) {
    showFeedback(err.response?.data?.message || 'Failed to record decision.', 'error')
  } finally {
    savingDecision.value = false
  }
}

function savePhoto(photo) {
  if (!photo?.url) return
  const a = document.createElement('a')
  a.href = photo.url
  a.download = `application-photo-${photo.id}.jpg`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
}

function downloadApplicationData(format = 'pdf') {
  if (!app.value) return
  const safeName = (app.value.user?.name || `applicant-${app.value.id}`).toLowerCase().replace(/[^a-z0-9]+/g, '-')

  if (format === 'pdf') {
    const sections = [
      {
        heading: 'Applicant Details',
        rows: [
          ['Name', app.value.user?.name || '—'],
          ['Email', app.value.user?.email || '—'],
          ['Phone', app.value.user?.phone || '—'],
          ['Status', (app.value.status || '').replace(/_/g, ' ')],
        ],
      },
      {
        heading: 'Application Answers',
        rows: Object.entries(app.value.answers || {}).map(([k, v]) => [k.replace(/_/g, ' '), formatAnswer(v)]),
      },
      {
        heading: 'References',
        rows: (app.value.references || []).map((r) => [
          r.referee_name || 'Referee',
          `${r.relationship || ''} · ${r.contact || ''} (${r.confirmed ? 'Confirmed' : 'Pending'})`,
        ]),
      },
    ]
    downloadReportPdf(
      `Host Application: ${app.value.user?.name || `Applicant #${app.value.id}`}`,
      `Status: ${(app.value.status || '').replace(/_/g, ' ')}`,
      sections,
      `${safeName}-application.pdf`,
    )
    return
  }

  if (format === 'json') {
    const blob = new Blob([JSON.stringify(app.value, null, 2)], { type: 'application/json' })
    triggerDownload(blob, `${safeName}-application.json`)
    return
  }

  const rows = [['Section', 'Field', 'Value']]
  const pushRow = (sec, field, val) => {
    const clean = String(val ?? '').replace(/"/g, '""')
    rows.push([`"${sec}"`, `"${String(field).replace(/"/g, '""')}"`, `"${clean}"`])
  }

  pushRow('Applicant', 'Name', app.value.user?.name)
  pushRow('Applicant', 'Email', app.value.user?.email)
  pushRow('Applicant', 'Phone', app.value.user?.phone)
  pushRow('Applicant', 'Status', app.value.status)

  for (const [k, v] of Object.entries(app.value.answers || {})) {
    pushRow('Answers', k.replace(/_/g, ' '), formatAnswer(v))
  }
  for (const r of app.value.references || []) {
    pushRow('References', r.referee_name || 'Referee', `${r.relationship || ''} · ${r.contact || ''} (${r.confirmed ? 'Confirmed' : 'Pending'})`)
  }

  const csv = rows.map((r) => r.join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  triggerDownload(blob, `${safeName}-application.csv`)
}

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

function showFeedback(msg, type = 'success') {
  feedbackMsg.value = msg
  feedbackType.value = type
}

function formatAnswer(val) {
  if (val == null || val === '') return '—'
  if (Array.isArray(val)) return val.join(', ')
  if (typeof val === 'object') return JSON.stringify(val)
  return String(val)
}

function formatDate(dateStr) {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

function statusStyle(status) {
  const map = {
    draft: { background: '#E8E0D0', color: '#5C4A32' },
    submitted: { background: '#FFF3CD', color: '#856404' },
    in_verification: { background: '#CCE5FF', color: '#004085' },
    awaiting_agreement: { background: '#D4EDDA', color: '#155724' },
    conditional: { background: '#FFE5D0', color: '#8B3A00' },
    deferred: { background: '#E2E3E5', color: '#383D41' },
    approved: { background: '#D4EDDA', color: '#155724' },
    rejected: { background: '#F8D7DA', color: '#721C24' },
  }
  return map[status] || { background: '#E8E0D0', color: '#5C4A32' }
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
</script>
