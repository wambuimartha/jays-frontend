<template>
  <PortalLayout page-title="Archive & Settings">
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
        <!-- LEFT COLUMN (7/12) -->
        <v-col cols="12" md="7">
          <!-- Platform Settings -->
          <v-card class="jays-card pa-6 mb-4">
            <h2 class="font-serif text-h6 mb-4" style="color: #294C40;">Platform Settings</h2>

            <v-row dense>
              <v-col v-for="tile in settingTiles" :key="tile.key" cols="6" sm="4">
                <v-text-field
                  v-model.number="settingsForm[tile.key]"
                  :label="tile.label"
                  type="number"
                  variant="outlined"
                  density="compact"
                />
              </v-col>
            </v-row>

            <div class="d-flex align-center justify-space-between flex-wrap ga-3 mt-2 pt-3" style="border-top: 1px solid #EFEAE0;">
              <v-tooltip text="Phase 2 feature — disabled during Phase 1 pilot">
                <template #activator="{ props }">
                  <div v-bind="props">
                    <v-switch
                      v-model="settingsForm.guest_features_enabled"
                      label="Guest features (Phase 2)"
                      color="#294C40"
                      density="compact"
                      hide-details
                      disabled
                    />
                  </div>
                </template>
              </v-tooltip>

              <v-btn
                color="#294C40"
                class="text-none text-white"
                :loading="savingSettings"
                @click="saveSettings"
              >
                Save Settings
              </v-btn>
            </div>
          </v-card>

          <!-- WhatsApp Message Template -->
          <v-card class="jays-card pa-6 mb-4">
            <h2 class="font-serif text-h6 mb-1" style="color: #294C40;">WhatsApp message</h2>
            <p class="text-caption mb-4" style="color: #6B6F69;">
              Prefilled message used when an admin clicks "Message on WhatsApp". Use <code>{name}</code> for the host's first name. Do not include links, codes, or OTPs.
            </p>

            <v-textarea
              v-model="whatsappTemplate"
              label="WhatsApp nudge template"
              variant="outlined"
              rows="3"
              maxlength="300"
              counter="300"
              class="mb-3"
            />

            <div class="pa-3 rounded-lg mb-4" style="background: #FBF8F3; border: 1px solid #E4DCCD;">
              <div class="text-caption font-weight-bold text-uppercase mb-1" style="color: #A85A38;">
                Live preview (sample host: Grace)
              </div>
              <div class="text-body-2" style="color: #2D302D; white-space: pre-wrap;">
                {{ whatsappPreview }}
              </div>
            </div>

            <div class="d-flex justify-end">
              <v-btn
                color="#294C40"
                class="text-none text-white"
                :loading="savingWhatsappTemplate"
                @click="saveWhatsappTemplate"
              >
                Save WhatsApp Template
              </v-btn>
            </div>
          </v-card>

          <!-- Agreement Versions -->
          <v-card class="jays-card pa-6 mb-4">
            <h2 class="font-serif text-h6 mb-3" style="color: #294C40;">Agreement Versions</h2>
            <div
              v-for="agr in agreements"
              :key="agr.id"
              class="d-flex align-center justify-space-between py-2"
              style="border-bottom: 1px solid #F0EAE0;"
            >
              <div>
                <div class="font-weight-medium text-body-2">{{ agr.title }}</div>
                <div class="text-caption" style="color: #6B6F69;">
                  {{ agr.type }} · Version {{ agr.version }}
                </div>
              </div>
              <div class="d-flex align-center ga-2">
                <v-chip
                  size="x-small"
                  :style="agr.is_active
                    ? { background: '#D4EDDA', color: '#155724' }
                    : { background: '#E2E3E5', color: '#383D41' }"
                >
                  {{ agr.is_active ? 'Active' : 'Archived' }}
                </v-chip>
                <v-btn
                  v-if="agr.is_active"
                  size="x-small"
                  variant="outlined"
                  color="primary"
                  class="text-none"
                  @click="openAgreementModal(agr)"
                >
                  Publish New Version
                </v-btn>
              </div>
            </div>
          </v-card>

          <!-- Email Templates -->
          <v-card class="jays-card pa-6 mb-4">
            <h2 class="font-serif text-h6 mb-3" style="color: #294C40;">Email Templates</h2>
            <div v-if="!templates.length" class="text-body-2" style="color: #6B6F69;">
              No message templates configured.
            </div>
            <div
              v-for="tpl in templates"
              :key="tpl.id"
              class="d-flex align-center justify-space-between py-2"
              style="border-bottom: 1px solid #F0EAE0;"
            >
              <div>
                <div class="font-weight-medium text-body-2">{{ tpl.name }}</div>
                <div class="text-caption" style="color: #6B6F69;">Code: {{ tpl.code }}</div>
              </div>
              <v-btn
                size="x-small"
                variant="outlined"
                color="primary"
                class="text-none"
                @click="openTemplateModal(tpl)"
              >
                Edit
              </v-btn>
            </div>
          </v-card>

          <!-- Archive Table -->
          <v-card class="jays-card pa-6">
            <h2 class="font-serif text-h6 mb-3" style="color: #294C40;">Archived Applications</h2>
            <div v-if="!archiveList.length" class="text-body-2" style="color: #6B6F69;">
              No archived applications.
            </div>
            <v-table v-else density="compact">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Outcome</th>
                  <th>Archived</th>
                  <th>Keep Until</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in archiveList" :key="item.id">
                  <td class="text-body-2 font-weight-medium">{{ item.name }}</td>
                  <td class="text-caption text-capitalize">{{ item.outcome }}</td>
                  <td class="text-caption">{{ item.archived_at || '—' }}</td>
                  <td class="text-caption">{{ item.retention_until || '—' }}</td>
                  <td class="text-right">
                    <v-btn
                      size="x-small"
                      variant="outlined"
                      color="error"
                      class="text-none"
                      @click="confirmPurge(item)"
                    >
                      Purge
                    </v-btn>
                  </td>
                </tr>
              </tbody>
            </v-table>
          </v-card>
        </v-col>

        <!-- RIGHT COLUMN: MILESTONE REPORTS & AUDIT LOG (5/12) -->
        <v-col cols="12" md="5">
          <!-- Milestone Reports Card -->
          <v-card class="jays-card pa-5 mb-4">
            <div class="d-flex align-center justify-space-between flex-wrap ga-2 mb-3">
              <h3 class="font-serif text-h6 mb-0" style="color: #294C40;">System Milestone Reports</h3>
              <div class="d-flex ga-1">
                <v-chip
                  v-for="p in ['daily', 'weekly', 'monthly']"
                  :key="p"
                  size="x-small"
                  :variant="reportPeriod === p ? 'flat' : 'outlined'"
                  :color="reportPeriod === p ? '#294C40' : undefined"
                  class="text-capitalize cursor-pointer"
                  @click="changeReportPeriod(p)"
                >
                  {{ p }}
                </v-chip>
              </div>
            </div>

            <div v-if="reportData?.metrics" class="mb-3">
              <div
                v-for="(m, key) in reportData.metrics"
                :key="key"
                class="d-flex align-center justify-space-between py-1 text-caption"
                style="border-bottom: 1px solid #F0EAE0;"
              >
                <span style="color: #2D302D;">{{ m.label }}</span>
                <span>
                  <strong style="color: #294C40;">{{ m.period_count }}</strong>
                  <span style="color: #9A9E96;"> ({{ m.total_count }} total)</span>
                </span>
              </div>
            </div>

            <div class="d-flex ga-2 flex-wrap">
              <v-btn
                size="small"
                color="#294C40"
                class="text-none text-white"
                :disabled="!reportData"
                @click="downloadMilestoneReport('pdf')"
              >
                <v-icon start size="16">mdi-file-pdf-box</v-icon>
                Download PDF Report
              </v-btn>
              <v-btn
                size="small"
                variant="outlined"
                color="primary"
                class="text-none"
                :disabled="!reportData"
                @click="downloadMilestoneReport('csv')"
              >
                <v-icon start size="16">mdi-file-delimited-outline</v-icon>
                CSV
              </v-btn>
            </div>
          </v-card>

          <!-- User-Friendly Audit Log -->
          <v-card class="jays-card pa-5">
            <h3 class="font-serif text-h6 mb-3" style="color: #294C40;">Activity &amp; Audit Log</h3>
            <div v-if="!auditLog.length" class="text-body-2" style="color: #6B6F69;">
              No activity recorded yet.
            </div>
            <div v-else style="max-height: 560px; overflow-y: auto;">
              <div
                v-for="entry in auditLog"
                :key="entry.id"
                class="py-3"
                style="border-bottom: 1px solid #F0EAE0;"
              >
                <div class="d-flex justify-space-between align-center text-caption mb-1" style="color: #6B6F69;">
                  <span class="font-weight-bold" style="color: #294C40;">{{ entry.user_name || 'System' }}</span>
                  <span>{{ formatDateTime(entry.created_at) }}</span>
                </div>
                <div class="text-body-2 font-weight-medium mb-1" style="color: #2D302D;">
                  {{ formatAuditAction(entry.action) }}
                </div>
                <div v-if="formatAuditDetails(entry.details)" class="text-caption" style="color: #6B6F69;">
                  {{ formatAuditDetails(entry.details) }}
                </div>
              </div>
            </div>
          </v-card>
        </v-col>
      </v-row>
    </div>

    <!-- Agreement New Version Modal -->
    <v-dialog v-model="agreementModal" max-width="600">
      <v-card class="pa-6">
        <h3 class="font-serif text-h6 mb-3" style="color: #294C40;">Publish New Agreement Version</h3>
        <v-text-field v-model="agrForm.title" label="Title" variant="outlined" density="compact" class="mb-3" />
        <v-text-field v-model="agrForm.version" label="Version (e.g. v2.0)" variant="outlined" density="compact" class="mb-3" />
        <v-textarea v-model="agrForm.content" label="Full Content" variant="outlined" rows="8" class="mb-4" />
        <div class="d-flex justify-end ga-2">
          <v-btn variant="text" class="text-none" @click="agreementModal = false">Cancel</v-btn>
          <v-btn color="#294C40" class="text-none text-white" :loading="savingAgr" @click="publishAgreement">
            Publish Version
          </v-btn>
        </div>
      </v-card>
    </v-dialog>

    <!-- Email Template Modal -->
    <v-dialog v-model="templateModal" max-width="600">
      <v-card class="pa-6">
        <h3 class="font-serif text-h6 mb-3" style="color: #294C40;">Edit Email Template</h3>
        <v-text-field v-model="tplForm.name" label="Template Name" variant="outlined" density="compact" class="mb-3" />
        <v-text-field v-model="tplForm.subject" label="Subject" variant="outlined" density="compact" class="mb-3" />
        <v-textarea v-model="tplForm.body" label="Body" variant="outlined" rows="6" class="mb-4" />
        <div class="d-flex justify-end ga-2">
          <v-btn variant="text" class="text-none" @click="templateModal = false">Cancel</v-btn>
          <v-btn color="#294C40" class="text-none text-white" :loading="savingTpl" @click="saveTemplate">
            Save Template
          </v-btn>
        </div>
      </v-card>
    </v-dialog>

    <!-- Purge Confirm Modal -->
    <v-dialog v-model="purgeDialog" max-width="440">
      <v-card class="pa-6">
        <h3 class="font-serif text-h6 mb-2" style="color: #A85A38;">Purge Archived Application?</h3>
        <p class="text-body-2 mb-3" style="color: #6B6F69;">
          Permanently delete the archived application for <strong>{{ purgeTarget?.name }}</strong>? This cannot be undone.
        </p>
        <v-text-field
          v-model="purgeConfirmText"
          label="Type PURGE to confirm"
          variant="outlined"
          density="compact"
          class="mb-4"
        />
        <div class="d-flex justify-end ga-2">
          <v-btn variant="text" class="text-none" @click="purgeDialog = false">Cancel</v-btn>
          <v-btn
            color="error"
            class="text-none"
            :disabled="purgeConfirmText !== 'PURGE'"
            :loading="purging"
            @click="executePurge"
          >
            Purge
          </v-btn>
        </div>
      </v-card>
    </v-dialog>
  </PortalLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import PortalLayout from '@/layouts/PortalLayout.vue'
import http from '@/api/http'
import { downloadReportPdf } from '@/utils/exportPdf'

const loading = ref(true)
const error = ref('')
const feedbackMsg = ref('')
const feedbackType = ref('success')

const settingsForm = ref({
  score_approve: 25,
  score_conditional: 18,
  score_defer: 12,
  retention_months: 12,
  calendar_stale_days: 14,
  target_homes: 10,
  guest_features_enabled: false,
})

const agreements = ref([])
const templates = ref([])
const archiveList = ref([])
const auditLog = ref([])
const reportPeriod = ref('weekly')
const reportData = ref(null)

const savingSettings = ref(false)
const agreementModal = ref(false)
const savingAgr = ref(false)
const agrForm = ref({ id: null, title: '', version: '', content: '' })

const templateModal = ref(false)
const savingTpl = ref(false)
const tplForm = ref({ id: null, name: '', subject: '', body: '' })

const purgeDialog = ref(false)
const purgeTarget = ref(null)
const purgeConfirmText = ref('')
const purging = ref(false)
const whatsappTemplate = ref('')
const savingWhatsappTemplate = ref(false)

const whatsappPreview = computed(() => {
  return (whatsappTemplate.value || '').replaceAll('{name}', 'Grace')
})

const settingTiles = [
  { key: 'score_approve', label: 'Approve from (score)' },
  { key: 'score_conditional', label: 'Conditional from' },
  { key: 'score_defer', label: 'Defer from' },
  { key: 'retention_months', label: 'Retention months' },
  { key: 'calendar_stale_days', label: 'Calendar reminder days' },
  { key: 'target_homes', label: 'Target homes' },
]

async function loadAll() {
  loading.value = true
  error.value = ''
  try {
    const [res, waRes] = await Promise.all([
      http.get('/admin/settings'),
      http.get('/admin/settings/whatsapp-template'),
    ])
    Object.assign(settingsForm.value, res.data.settings || {})
    agreements.value = res.data.agreements || []
    templates.value = res.data.templates || []
    archiveList.value = res.data.archive_list || []
    auditLog.value = res.data.audit_log || []
    whatsappTemplate.value = waRes.data?.template || ''
    fetchReports()
  } catch (err) {
    error.value = err.response?.data?.message || 'Could not load settings.'
  } finally {
    loading.value = false
  }
}

onMounted(loadAll)

async function saveSettings() {
  savingSettings.value = true
  try {
    await http.put('/admin/settings', settingsForm.value)
    feedbackMsg.value = 'Settings saved.'
    feedbackType.value = 'success'
    await loadAll()
  } catch (err) {
    feedbackMsg.value = err.response?.data?.message || 'Failed to save settings.'
    feedbackType.value = 'error'
  } finally {
    savingSettings.value = false
  }
}

async function saveWhatsappTemplate() {
  savingWhatsappTemplate.value = true
  feedbackMsg.value = ''
  try {
    const res = await http.put('/admin/settings/whatsapp-template', {
      template: whatsappTemplate.value,
    })
    whatsappTemplate.value = res.data.template
    feedbackMsg.value = res.data.message || 'WhatsApp message template saved.'
    feedbackType.value = 'success'
  } catch (err) {
    const firstErr = err.response?.data?.errors
      ? Object.values(err.response.data.errors).flat()[0]
      : null
    feedbackMsg.value = firstErr || err.response?.data?.message || 'Failed to save WhatsApp template.'
    feedbackType.value = 'error'
  } finally {
    savingWhatsappTemplate.value = false
  }
}

function openAgreementModal(agr) {
  agrForm.value = { id: agr.id, title: agr.title, version: '', content: agr.content }
  agreementModal.value = true
}

async function publishAgreement() {
  savingAgr.value = true
  try {
    await http.post(`/admin/agreements/${agrForm.value.id}/new-version`, {
      title: agrForm.value.title,
      version: agrForm.value.version,
      content: agrForm.value.content,
    })
    agreementModal.value = false
    feedbackMsg.value = 'New agreement version published.'
    feedbackType.value = 'success'
    await loadAll()
  } catch (err) {
    feedbackMsg.value = err.response?.data?.message || 'Failed to publish version.'
    feedbackType.value = 'error'
  } finally {
    savingAgr.value = false
  }
}

function openTemplateModal(tpl) {
  tplForm.value = { id: tpl.id, name: tpl.name, subject: tpl.subject, body: tpl.body }
  templateModal.value = true
}

async function saveTemplate() {
  savingTpl.value = true
  try {
    await http.put(`/admin/templates/${tplForm.value.id}`, {
      name: tplForm.value.name,
      subject: tplForm.value.subject,
      body: tplForm.value.body,
    })
    templateModal.value = false
    feedbackMsg.value = 'Email template updated.'
    feedbackType.value = 'success'
    await loadAll()
  } catch (err) {
    feedbackMsg.value = err.response?.data?.message || 'Failed to update template.'
    feedbackType.value = 'error'
  } finally {
    savingTpl.value = false
  }
}

function confirmPurge(item) {
  purgeTarget.value = item
  purgeConfirmText.value = ''
  purgeDialog.value = true
}

async function executePurge() {
  purging.value = true
  try {
    await http.delete(`/admin/archive/${purgeTarget.value.id}`, {
      data: { confirmation: purgeConfirmText.value },
    })
    purgeDialog.value = false
    feedbackMsg.value = 'Archived application purged.'
    feedbackType.value = 'success'
    await loadAll()
  } catch (err) {
    feedbackMsg.value = err.response?.data?.message || 'Failed to purge archive.'
    feedbackType.value = 'error'
  } finally {
    purging.value = false
  }
}

function formatAuditAction(action) {
  const map = {
    contact_message_sent: 'Guest / visitor sent a contact message',
    access_request_submitted: 'New host access request submitted',
    invitation_accepted: 'Host accepted an invitation & joined',
    application_submitted: 'Host submitted an application',
    agreement_accepted: 'Host signed an agreement',
    agreements_accepted_all: 'Host signed all active agreements',
    host_activated: 'Host account activated',
    property_change_requested: 'Host requested property detail changes',
    availability_updated: 'Host updated calendar availability',
    calendar_confirmed: 'Host confirmed calendar is up to date',
    'admin.request.invited': 'Admin sent a host invitation',
    'admin.request.declined': 'Admin declined an access request',
    'admin.change.approved': 'Admin approved property change request',
    'admin.change.rejected': 'Admin rejected property change request',
    'admin.calendar.blocked': 'Admin blocked host calendar dates',
    'admin.host.photo_uploaded': 'Admin uploaded a house photo',
    'admin.host.photo_verified_to_property': 'Admin verified applicant photo onto host home',
    'admin.whatsapp.nudge_opened': 'Admin opened a WhatsApp nudge for a host',
    'admin.whatsapp_template.updated': 'Admin updated the WhatsApp message template',
  }
  if (map[action]) return map[action]
  return String(action || 'Activity').replace(/[._]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}

function formatAuditDetails(details) {
  if (!details || typeof details !== 'object') return ''
  const parts = []
  for (const [k, v] of Object.entries(details)) {
    if (v === null || v === undefined || v === '') continue
    const label = k.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
    parts.push(`${label}: ${typeof v === 'object' ? JSON.stringify(v) : String(v)}`)
  }
  return parts.join(' · ')
}

async function fetchReports() {
  try {
    const res = await http.get(`/admin/reports?period=${reportPeriod.value}`)
    reportData.value = res.data
  } catch {
    // non-fatal
  }
}

function changeReportPeriod(p) {
  reportPeriod.value = p
  fetchReports()
}

function downloadMilestoneReport(format = 'pdf') {
  if (!reportData.value?.metrics) return
  const periodLabel = reportPeriod.value.charAt(0).toUpperCase() + reportPeriod.value.slice(1)
  const rows = Object.values(reportData.value.metrics).map((m) => [
    m.label,
    `${m.period_count} (${m.total_count} all-time)`,
  ])

  if (format === 'pdf') {
    downloadReportPdf(
      `JAYS Homestays — ${periodLabel} Milestone Report`,
      `Generated ${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}`,
      [{ heading: `${periodLabel} Platform Milestones`, rows }],
      `jays-${reportPeriod.value}-report.pdf`,
    )
    return
  }

  const csvRows = [['Metric', `${periodLabel} Count`, 'All-Time Total']]
  for (const m of Object.values(reportData.value.metrics)) {
    csvRows.push([`"${m.label}"`, m.period_count, m.total_count])
  }
  const blob = new Blob([csvRows.map((r) => r.join(',')).join('\n')], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `jays-${reportPeriod.value}-report.csv`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

function formatDateTime(dateStr) {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleString('en-GB', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  })
}
</script>
