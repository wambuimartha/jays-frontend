<template>
  <PortalLayout page-title="Requests &amp; Invitations">

    <!-- ═══════════════════════════════════════════════════════════════
         DIRECT INVITE PANEL — always visible at top
    ════════════════════════════════════════════════════════════════ -->
    <v-card class="jays-card pa-5 mb-5">
      <div class="d-flex align-center justify-space-between mb-4">
        <div>
          <h2 class="font-serif text-h6 mb-0" style="color:#294C40;">Invite someone to host</h2>
          <p class="text-body-2 mt-1 mb-0" style="color:#6B6F69;">
            Send a personal invitation email directly — no access request needed.
          </p>
        </div>
        <v-btn
          :variant="showCompose ? 'flat' : 'outlined'"
          :color="showCompose ? 'primary' : 'primary'"
          size="small"
          class="text-none font-weight-medium"
          @click="showCompose = !showCompose"
        >
          <v-icon start>{{ showCompose ? 'mdi-chevron-up' : 'mdi-email-plus-outline' }}</v-icon>
          {{ showCompose ? 'Close' : 'New Invitation' }}
        </v-btn>
      </div>

      <!-- COMPOSE FORM -->
      <v-expand-transition>
        <div v-if="showCompose">
          <v-divider class="mb-5" />

          <v-alert
            v-if="directSuccess"
            type="success"
            variant="tonal"
            density="compact"
            class="mb-4"
            closable
            @click:close="directSuccess = ''; lastInvitedHostId = null"
          >
            <div class="d-flex align-center justify-space-between flex-wrap ga-2">
              <span>{{ directSuccess }}</span>
              <WhatsAppNudgeButton
                v-if="lastInvitedHostId"
                :host-id="lastInvitedHostId"
                :host-name="lastInvitedName"
                label="Also nudge on WhatsApp"
                compact
              />
            </div>
          </v-alert>
          <v-alert
            v-if="directError"
            type="error"
            variant="tonal"
            density="compact"
            class="mb-4"
            closable
            @click:close="directError = ''"
          >
            {{ directError }}
          </v-alert>

          <v-row>
            <!-- Left: recipient fields -->
            <v-col cols="12" md="4">
              <h3 class="font-serif text-subtitle-1 mb-3" style="color:#294C40;">Recipient details</h3>
              <div class="labelled-box mb-3">
                <label class="labelled-box-label">EMAIL ADDRESS *</label>
                <input v-model="compose.email" type="email" class="labelled-box-input" placeholder="grace@example.com" />
              </div>
              <div class="labelled-box mb-3">
                <label class="labelled-box-label">FULL NAME (optional)</label>
                <input v-model="compose.name" type="text" class="labelled-box-input" placeholder="Grace Wanjiku" />
              </div>
              <div class="labelled-box mb-3">
                <label class="labelled-box-label">PHONE / WHATSAPP (optional)</label>
                <input v-model="compose.phone" type="tel" class="labelled-box-input" placeholder="+254 7XX XXX XXX" />
              </div>
              <v-checkbox
                v-if="compose.phone"
                v-model="compose.whatsapp_opt_in"
                label="Host gave WhatsApp consent"
                color="primary"
                density="compact"
                hide-details
              />
            </v-col>

            <!-- Middle: personal note -->
            <v-col cols="12" md="4">
              <h3 class="font-serif text-subtitle-1 mb-3" style="color:#294C40;">Personal note</h3>
              <v-textarea
                v-model="compose.personal_note"
                label="Add a personal message (optional)"
                variant="outlined"
                rows="5"
                density="compact"
                hint="This appears in the email under the greeting, in a highlighted box."
                persistent-hint
              />
            </v-col>

            <!-- Right: email preview -->
            <v-col cols="12" md="4">
              <h3 class="font-serif text-subtitle-1 mb-3" style="color:#294C40;">Email preview</h3>
              <div class="email-preview-box pa-4 rounded-lg">
                <div class="email-preview-header mb-3">
                  <strong style="font-size:14px; font-family: Georgia, serif;">JAYS Homely</strong><br>
                  <span style="font-size:11px; opacity:0.8;">More Than a Stay. A Shared Life.</span>
                </div>
                <p class="text-body-2 mb-2">Dear <strong>{{ compose.name || 'Host Partner' }}</strong>,</p>
                <p class="text-body-2 mb-2" style="color:#4A4D49; line-height:1.5;">
                  We are delighted to invite you to become a host partner with the JAYS Homely network.
                </p>
                <div v-if="compose.personal_note" class="personal-note-preview mb-2">
                  <em style="font-size:13px;">"{{ compose.personal_note }}"</em>
                </div>
                <div class="email-cta-preview mb-3">Accept your invitation →</div>
                <div style="font-size:11px; color:#4A4D49; border-top:1px solid #E4DCCD; padding-top:8px; line-height:1.55;">
                  <strong style="color:#294C40;">How to get started:</strong>
                  <ol style="margin:4px 0 6px; padding-left:16px;">
                    <li>Click <strong>Accept your invitation</strong> above.</li>
                    <li>Click <strong>Send me a code</strong> to receive a 6-digit login code.</li>
                    <li>Enter the code to verify your email &amp; create your account.</li>
                    <li>Complete the <strong>Host Application</strong> form (auto-saved).</li>
                    <li>Our team will contact you to schedule a home walkthrough.</li>
                  </ol>
                  <strong>Link valid for 30 days.</strong>
                </div>
              </div>
            </v-col>
          </v-row>

          <div class="d-flex align-center justify-end ga-3 mt-4">
            <v-btn variant="text" class="text-none" @click="resetCompose">Clear</v-btn>
            <v-btn
              color="primary"
              variant="flat"
              class="text-none font-weight-bold px-7"
              :loading="directSending"
              :disabled="!compose.email"
              @click="sendDirectInvite"
            >
              <v-icon start>mdi-send-outline</v-icon>
              Send invitation email
            </v-btn>
          </div>
        </div>
      </v-expand-transition>
    </v-card>

    <!-- ═══════════════════════════════════════════════════════════════
         REQUESTS & INVITATIONS SPLIT LIST
    ════════════════════════════════════════════════════════════════ -->
    <v-card class="jays-card overflow-hidden">
      <div v-if="loading" class="d-flex justify-center py-8">
        <v-progress-circular indeterminate color="primary" />
      </div>

      <v-row v-else class="requests-split-row ma-0">
        <!-- LEFT PANEL: Tab bar + List -->
        <v-col cols="12" md="5" class="requests-list-col pa-0">
          <v-tabs
            v-model="selectedTab"
            color="primary"
            density="compact"
            grow
            :show-arrows="false"
            class="px-3 pt-2"
          >
            <v-tab value="new" class="text-none text-caption font-weight-medium px-2">Requests ({{ newRequests.length }})</v-tab>
            <v-tab value="invited" class="text-none text-caption font-weight-medium px-2">Invitations ({{ invitations.length }})</v-tab>
            <v-tab value="declined" class="text-none text-caption font-weight-medium px-2">Declined ({{ declined.length }})</v-tab>
          </v-tabs>

          <v-divider />

          <v-list dense class="pa-2">
            <!-- New Requests list -->
            <template v-if="selectedTab === 'new'">
              <v-list-item
                v-for="req in newRequests"
                :key="req.id"
                class="rounded-lg mb-1 cursor-pointer"
                :style="selectedItem?.id === req.id
                  ? 'border-left: 3px solid #294C40; background: #EEF0E8;'
                  : 'border-left: 3px solid transparent;'"
                @click="selectItem(req, 'new')"
              >
                <v-list-item-title class="font-weight-medium">{{ req.name }}</v-list-item-title>
                <v-list-item-subtitle>{{ req.city_neighbourhood }} · {{ formatDate(req.created_at) }}</v-list-item-subtitle>
              </v-list-item>
              <div v-if="!newRequests.length" class="text-body-2 pa-4 text-center" style="color:#6B6F69;">
                No new requests.
              </div>
            </template>

            <!-- Invitations list -->
            <template v-if="selectedTab === 'invited'">
              <v-list-item
                v-for="inv in invitations"
                :key="inv.id"
                class="rounded-lg mb-1 cursor-pointer"
                :style="selectedItem?.id === inv.id
                  ? 'border-left: 3px solid #294C40; background: #EEF0E8;'
                  : 'border-left: 3px solid transparent;'"
                @click="selectItem(inv, 'invitation')"
              >
                <v-list-item-title class="font-weight-medium">{{ inv.name }}</v-list-item-title>
                <v-list-item-subtitle>{{ inv.email }} · {{ formatDate(inv.last_sent_at) }}</v-list-item-subtitle>
              </v-list-item>
              <div v-if="!invitations.length" class="text-body-2 pa-4 text-center" style="color:#6B6F69;">
                No active invitations.
              </div>
            </template>

            <!-- Declined list -->
            <template v-if="selectedTab === 'declined'">
              <v-list-item
                v-for="req in declined"
                :key="req.id"
                class="rounded-lg mb-1 cursor-pointer"
                :style="selectedItem?.id === req.id
                  ? 'border-left: 3px solid #294C40; background: #EEF0E8;'
                  : 'border-left: 3px solid transparent;'"
                @click="selectItem(req, 'declined')"
              >
                <v-list-item-title class="font-weight-medium">{{ req.name }}</v-list-item-title>
                <v-list-item-subtitle>{{ req.city_neighbourhood }} · {{ formatDate(req.created_at) }}</v-list-item-subtitle>
              </v-list-item>
              <div v-if="!declined.length" class="text-body-2 pa-4 text-center" style="color:#6B6F69;">
                No declined requests.
              </div>
            </template>
          </v-list>
        </v-col>

        <!-- RIGHT PANEL: Detail -->
        <v-col cols="12" md="7" class="pa-5">
          <div v-if="!selectedItem" class="d-flex flex-column align-center justify-center h-100 py-16" style="color:#6B6F69;">
            <v-icon size="48" color="grey-lighten-1">mdi-cursor-pointer</v-icon>
            <div class="text-body-2 mt-3">Select a request or invitation to view details</div>
          </div>

          <!-- NEW REQUEST DETAIL -->
          <div v-else-if="selectedType === 'new'" class="pa-1">
            <h2 class="font-serif text-h5 mb-1" style="color:#294C40;">{{ selectedItem.name }}</h2>
            <div class="text-body-2 mb-4" style="color:#6B6F69;">{{ selectedItem.city_neighbourhood }}</div>

            <v-row dense class="mb-4">
              <v-col cols="12" sm="4">
                <div class="labelled-box">
                  <span class="labelled-box-label">Phone</span>
                  <div class="labelled-box-input">{{ selectedItem.phone || '—' }}</div>
                </div>
              </v-col>
              <v-col cols="12" sm="8">
                <div class="labelled-box">
                  <span class="labelled-box-label">Email</span>
                  <div class="labelled-box-input">{{ selectedItem.email || '—' }}</div>
                </div>
              </v-col>
            </v-row>

            <!-- Referee -->
            <div class="jays-card pa-4 mb-4">
              <div class="text-caption font-weight-bold mb-2" style="color:#A85A38; text-transform:uppercase; letter-spacing:0.5px;">Referee</div>
              <v-row dense>
                <v-col cols="12" sm="6">
                  <div class="labelled-box">
                    <span class="labelled-box-label">Name</span>
                    <div class="labelled-box-input">{{ selectedItem.referee_name || '—' }}</div>
                  </div>
                </v-col>
                <v-col cols="12" sm="6">
                  <div class="labelled-box">
                    <span class="labelled-box-label">Relationship</span>
                    <div class="labelled-box-input">{{ selectedItem.referee_relationship || '—' }}</div>
                  </div>
                </v-col>
                <v-col cols="12" sm="6">
                  <div class="labelled-box mt-2">
                    <span class="labelled-box-label">Contact</span>
                    <div class="labelled-box-input">{{ selectedItem.referee_contact || '—' }}</div>
                  </div>
                </v-col>
                <v-col v-if="selectedItem.referee_church" cols="12" sm="6">
                  <div class="labelled-box mt-2">
                    <span class="labelled-box-label">Church</span>
                    <div class="labelled-box-input">{{ selectedItem.referee_church }}</div>
                  </div>
                </v-col>
              </v-row>
            </div>

            <!-- About them -->
            <div v-if="selectedItem.line_about_you" class="jays-card pa-4 mb-4">
              <div class="text-caption font-weight-bold mb-1" style="color:#A85A38; text-transform:uppercase; letter-spacing:0.5px;">About Them</div>
              <div class="text-body-2" style="white-space: pre-wrap;">{{ selectedItem.line_about_you }}</div>
            </div>

            <!-- Personal note input -->
            <v-textarea
              v-model="personalNote"
              label="Personal note for invitation email (optional)"
              variant="outlined"
              rows="3"
              density="compact"
              class="mb-4"
              hint="This note will appear in the invitation email."
              persistent-hint
            />

            <!-- Action buttons -->
            <div class="d-flex ga-3 flex-wrap">
              <v-btn
                color="primary"
                variant="flat"
                class="text-none font-weight-medium"
                :loading="actionLoading === 'invite'"
                @click="inviteRequest"
              >
                <v-icon start>mdi-email-send-outline</v-icon>
                Send Invitation
              </v-btn>
              <v-btn
                color="error"
                variant="outlined"
                class="text-none font-weight-medium"
                @click="declineDialog = true"
              >
                <v-icon start>mdi-close-circle-outline</v-icon>
                Decline
              </v-btn>
              <v-btn
                color="grey"
                variant="outlined"
                class="text-none font-weight-medium"
                :loading="actionLoading === 'archive'"
                @click="archiveRequest"
              >
                <v-icon start>mdi-archive-outline</v-icon>
                Archive
              </v-btn>
            </div>

            <v-alert v-if="actionSuccess" type="success" variant="tonal" density="compact" class="mt-4">
              {{ actionSuccess }}
            </v-alert>

            <div v-if="selectedItem.host_id" class="mt-4 pt-3" style="border-top: 1px solid #EFEAE0;">
              <div class="text-caption mb-2" style="color: #6B6F69;">Replied by email? Nudge them on WhatsApp:</div>
              <WhatsAppNudgeButton
                :host-id="selectedItem.host_id"
                :host-name="selectedItem.name"
              />
            </div>
            <div v-if="selectedItem.host_id" class="mt-4 pt-3" style="border-top: 1px solid #EFEAE0;">
              <div class="text-caption mb-2" style="color: #6B6F69;">Replied by email? Nudge them on WhatsApp:</div>
              <WhatsAppNudgeButton
                :host-id="selectedItem.host_id"
                :host-name="selectedItem.name"
              />
            </div>
          </div>

          <!-- INVITATION DETAIL -->
          <div v-else-if="selectedType === 'invitation'" class="pa-1">
            <h2 class="font-serif text-h5 mb-1" style="color:#294C40;">{{ selectedItem.name }}</h2>
            <div class="text-body-2 mb-3" style="color:#6B6F69;">{{ selectedItem.email }}</div>

            <div class="d-flex align-center ga-2 mb-4">
              <v-chip
                size="small"
                :style="{ background: invStatusColor(selectedItem.status).bg, color: invStatusColor(selectedItem.status).text }"
              >
                {{ selectedItem.status }}
              </v-chip>
              <span class="text-caption" style="color:#6B6F69;">
                Sent {{ formatDate(selectedItem.last_sent_at) }} · Expires {{ formatDate(selectedItem.expires_at) }}
              </span>
            </div>

            <div v-if="selectedItem.personal_note" class="jays-card pa-4 mb-4">
              <div class="text-caption font-weight-bold mb-1" style="color:#A85A38; text-transform:uppercase; letter-spacing:0.5px;">Personal Note</div>
              <div class="text-body-2 font-italic" style="color:#4A4D49;">"{{ selectedItem.personal_note }}"</div>
            </div>

            <div v-if="selectedItem.status === 'sent'" class="d-flex ga-3 flex-wrap">
              <v-btn
                color="primary"
                variant="flat"
                class="text-none font-weight-medium"
                :loading="actionLoading === 'resend'"
                @click="resendInvitation"
              >
                <v-icon start>mdi-email-sync-outline</v-icon>
                Resend Invitation
              </v-btn>
              <v-btn
                color="error"
                variant="outlined"
                class="text-none font-weight-medium"
                :loading="actionLoading === 'revoke'"
                @click="revokeInvitation"
              >
                <v-icon start>mdi-cancel</v-icon>
                Revoke
              </v-btn>
            </div>
            <div v-else class="text-body-2 pa-3 rounded" style="background:#F0EAE0; color:#6B6F69;">
              This invitation has been <strong>{{ selectedItem.status }}</strong>. No further actions available.
            </div>

            <v-alert v-if="actionSuccess" type="success" variant="tonal" density="compact" class="mt-4">
              {{ actionSuccess }}
            </v-alert>

            <div v-if="selectedItem.host_id" class="mt-4 pt-3" style="border-top: 1px solid #EFEAE0;">
              <div class="text-caption mb-2" style="color: #6B6F69;">Replied by email? Nudge them on WhatsApp:</div>
              <WhatsAppNudgeButton
                :host-id="selectedItem.host_id"
                :host-name="selectedItem.name"
              />
            </div>
          </div>

          <!-- DECLINED DETAIL -->
          <div v-else-if="selectedType === 'declined'" class="pa-1">
            <h2 class="font-serif text-h5 mb-1" style="color:#294C40;">{{ selectedItem.name }}</h2>
            <div class="text-body-2 mb-4" style="color:#6B6F69;">{{ selectedItem.city_neighbourhood }}</div>

            <v-row dense class="mb-4">
              <v-col cols="12" sm="6">
                <div class="labelled-box">
                  <span class="labelled-box-label">Phone</span>
                  <div class="labelled-box-input">{{ selectedItem.phone || '—' }}</div>
                </div>
              </v-col>
              <v-col cols="12" sm="6">
                <div class="labelled-box">
                  <span class="labelled-box-label">Email</span>
                  <div class="labelled-box-input">{{ selectedItem.email || '—' }}</div>
                </div>
              </v-col>
            </v-row>

            <div
              v-if="selectedItem.declined_reason"
              class="pa-3 rounded-lg mb-4"
              style="background:#FFF3CD; border:1px solid #FFEAA7; color:#856404;"
            >
              <div class="text-caption font-weight-bold mb-1">Decline Reason</div>
              <div class="text-body-2">{{ selectedItem.declined_reason }}</div>
            </div>

            <v-btn
              color="grey"
              variant="outlined"
              class="text-none font-weight-medium"
              :loading="actionLoading === 'archive'"
              @click="archiveRequest"
            >
              <v-icon start>mdi-archive-outline</v-icon>
              Archive
            </v-btn>

            <v-alert v-if="actionSuccess" type="success" variant="tonal" density="compact" class="mt-4">
              {{ actionSuccess }}
            </v-alert>

            <div v-if="selectedItem.host_id" class="mt-4 pt-3" style="border-top: 1px solid #EFEAE0;">
              <div class="text-caption mb-2" style="color: #6B6F69;">Replied by email? Nudge them on WhatsApp:</div>
              <WhatsAppNudgeButton
                :host-id="selectedItem.host_id"
                :host-name="selectedItem.name"
              />
            </div>
          </div>
        </v-col>
      </v-row>
    </v-card>

    <!-- Decline Dialog -->
    <v-dialog v-model="declineDialog" max-width="480" @update:model-value="val => { if (!val) declineError = '' }">
      <v-card class="jays-card pa-6">
        <h3 class="font-serif text-subtitle-1 mb-1">Decline this request?</h3>
        <p class="text-body-2 mb-3" style="color: #6B6F69;">
          You are required to give a reason. This reason will be sent to the applicant by email.
        </p>
        <v-alert
          v-if="declineError"
          type="error"
          variant="tonal"
          density="compact"
          class="mb-3 text-body-2"
        >
          {{ declineError }}
        </v-alert>
        <v-textarea
          v-model="declineReason"
          label="Reason for declining (required)"
          placeholder="Explain why this request cannot be approved at this time..."
          variant="outlined"
          rows="3"
          density="compact"
          class="mb-4"
          hide-details
          @update:model-value="declineError = ''"
        />
        <div class="d-flex ga-3 justify-end">
          <v-btn variant="text" class="text-none" @click="declineDialog = false">Cancel</v-btn>
          <v-btn
            color="error"
            variant="flat"
            class="text-none"
            :loading="actionLoading === 'decline'"
            @click="declineRequest"
          >
            Confirm Decline
          </v-btn>
        </div>
      </v-card>
    </v-dialog>
  </PortalLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import PortalLayout from '@/layouts/PortalLayout.vue'
import WhatsAppNudgeButton from '@/components/WhatsAppNudgeButton.vue'
import http from '@/api/http'

// ── data ──────────────────────────────────────────────────────────────────────
const loading    = ref(true)
const requests   = ref([])
const invitations = ref([])

// split-view
const selectedTab  = ref('new')
const selectedItem = ref(null)
const selectedType = ref(null)
const personalNote = ref('')
const declineDialog = ref(false)
const declineReason = ref('')
const declineError = ref('')
const actionLoading = ref(null)
const actionSuccess = ref('')

// direct invite compose
const showCompose  = ref(true)
const directSending = ref(false)
const directSuccess = ref('')
const directError   = ref('')
const compose = ref({ name: '', email: '', phone: '', personal_note: '', whatsapp_opt_in: false })
const lastInvitedHostId = ref(null)
const lastInvitedName = ref('')

// ── computed ───────────────────────────────────────────────────────────────────
const newRequests = computed(() => requests.value.filter(r => r.status === 'new'))
const declined    = computed(() => requests.value.filter(r => r.status === 'declined'))

// ── lifecycle ──────────────────────────────────────────────────────────────────
onMounted(loadData)

async function loadData() {
  loading.value = true
  try {
    const [reqRes, invRes] = await Promise.all([
      http.get('/admin/requests'),
      http.get('/admin/invitations'),
    ])
    requests.value    = reqRes.data?.data || []
    invitations.value = invRes.data?.data || []
  } finally {
    loading.value = false
  }
}

// ── direct invite ──────────────────────────────────────────────────────────────
function resetCompose() {
  compose.value = { name: '', email: '', phone: '', personal_note: '', whatsapp_opt_in: false }
  directSuccess.value = ''
  directError.value   = ''
  lastInvitedHostId.value = null
  lastInvitedName.value = ''
}

async function sendDirectInvite() {
  if (!compose.value.email) return
  directSending.value = true
  directSuccess.value = ''
  directError.value   = ''
  lastInvitedHostId.value = null
  try {
    const sentEmail = compose.value.email
    const sentName = compose.value.name || 'Host Partner'
    const hadPhoneAndConsent = Boolean(compose.value.phone && compose.value.whatsapp_opt_in)
    const res = await http.post('/admin/invitations/direct', compose.value)
    if (hadPhoneAndConsent && res.data?.host_id) {
      lastInvitedHostId.value = res.data.host_id
      lastInvitedName.value = sentName
    }
    compose.value = { name: '', email: '', phone: '', personal_note: '', whatsapp_opt_in: false }
    directSuccess.value = `Successfully sent invitation email to ${sentEmail}. They will receive the onboarding steps and their personal join link.`
    await loadData()
    // Switch to invitations tab so they can see it
    selectedTab.value = 'invited'
  } catch (err) {
    directError.value = err.response?.data?.message || 'Failed to send invitation. Please try again.'
  } finally {
    directSending.value = false
  }
}

// ── split view actions ─────────────────────────────────────────────────────────
function selectItem(item, type) {
  selectedItem.value = item
  selectedType.value = type
  personalNote.value = ''
  actionSuccess.value = ''
}

async function inviteRequest() {
  actionLoading.value = 'invite'
  actionSuccess.value = ''
  try {
    const recipientEmail = selectedItem.value.email
    await http.post(`/admin/requests/${selectedItem.value.id}/invite`, { personal_note: personalNote.value })
    directSuccess.value = `Successfully sent invitation email to ${recipientEmail}.`
    await loadData()
    selectedItem.value = null
    selectedTab.value  = 'invited'
  } finally {
    actionLoading.value = null
  }
}

async function declineRequest() {
  const trimmed = declineReason.value.trim()
  if (trimmed.length < 3) {
    declineError.value = 'A reason is required and will be sent to the applicant.'
    return
  }

  actionLoading.value = 'decline'
  declineError.value = ''
  try {
    await http.post(`/admin/requests/${selectedItem.value.id}/decline`, { reason: trimmed })
    declineDialog.value = false
    declineReason.value = ''
    actionSuccess.value = 'Request declined and applicant notified by email.'
    await loadData()
    selectedItem.value = null
  } catch (err) {
    declineError.value = err.response?.data?.message || 'Please provide a valid reason for declining.'
  } finally {
    actionLoading.value = null
  }
}

async function archiveRequest() {
  actionLoading.value = 'archive'
  try {
    await http.post(`/admin/requests/${selectedItem.value.id}/archive`, {})
    actionSuccess.value = 'Request archived.'
    await loadData()
    selectedItem.value = null
  } finally {
    actionLoading.value = null
  }
}

async function resendInvitation() {
  actionLoading.value = 'resend'
  try {
    await http.post(`/admin/invitations/${selectedItem.value.id}/resend`, {})
    actionSuccess.value = 'Invitation resent with a fresh link.'
    await loadData()
  } finally {
    actionLoading.value = null
  }
}

async function revokeInvitation() {
  actionLoading.value = 'revoke'
  try {
    await http.post(`/admin/invitations/${selectedItem.value.id}/revoke`, {})
    actionSuccess.value = 'Invitation revoked.'
    await loadData()
    selectedItem.value = null
  } finally {
    actionLoading.value = null
  }
}

// ── helpers ────────────────────────────────────────────────────────────────────
function invStatusColor(status) {
  if (status === 'sent')    return { bg: '#D4EDDA', text: '#155724' }
  if (status === 'accepted') return { bg: '#CCE5FF', text: '#004085' }
  if (status === 'revoked') return { bg: '#F8D7DA', text: '#721C24' }
  if (status === 'expired') return { bg: '#E2E3E5', text: '#383D41' }
  return { bg: '#E8E0D0', text: '#5C4A32' }
}

function formatDate(dateStr) {
  if (!dateStr) return ''
  return new Date(dateStr).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}
</script>

<style scoped>
.requests-list-col {
  border-bottom: 1px solid #E4DCCD;
}

@media (min-width: 960px) {
  .requests-split-row {
    min-height: 480px;
  }
  .requests-list-col {
    border-bottom: none;
    border-right: 1px solid #E4DCCD;
  }
}

.email-preview-box {
  background: #F8F5F0;
  border: 1px solid #E4DCCD;
  font-size: 13px;
  line-height: 1.5;
  color: #2D302D;
  min-height: 220px;
}

.email-preview-header {
  background: #294C40;
  color: #FFFFFF;
  padding: 10px 14px;
  border-radius: 8px;
  font-size: 13px;
}

.personal-note-preview {
  background: #FAF6ED;
  border-left: 3px solid #F7C948;
  padding: 8px 12px;
  border-radius: 0 6px 6px 0;
  color: #294C40;
  font-size: 13px;
}

.email-cta-preview {
  display: inline-block;
  background: #A85A38;
  color: #FFFFFF;
  padding: 8px 18px;
  border-radius: 50px;
  font-size: 13px;
  font-weight: 600;
}
</style>
