<template>
  <PortalLayout page-title="Agreements">
    <div v-if="loading" class="d-flex justify-center py-12">
      <v-progress-circular indeterminate color="primary" />
    </div>

    <div v-else class="agreements-page">
      <h1 class="font-serif text-h4 mb-4">Agreements and legal declaration</h1>

      <!-- 3-Step Stepper -->
      <v-row dense class="mb-6">
        <v-col cols="4">
          <div class="stepper-pill done pa-3 rounded-lg text-body-2 font-weight-medium d-flex align-center justify-center ga-2">
            <v-icon size="16">mdi-check</v-icon>
            <span>Read</span>
          </div>
        </v-col>
        <v-col cols="4">
          <div
            class="stepper-pill pa-3 rounded-lg text-body-2 font-weight-medium d-flex align-center justify-center ga-2"
            :class="allSigned ? 'done' : 'current'"
          >
            <v-icon v-if="allSigned" size="16">mdi-check</v-icon>
            <span>Accept</span>
          </div>
        </v-col>
        <v-col cols="4">
          <div
            class="stepper-pill pa-3 rounded-lg text-body-2 font-weight-medium d-flex align-center justify-center ga-2"
            :class="allSigned ? 'done' : 'upcoming'"
          >
            <v-icon v-if="allSigned" size="16">mdi-check</v-icon>
            <span>Signed</span>
          </div>
        </v-col>
      </v-row>

      <!-- 2 Summary Cards -->
      <v-row class="mb-6">
        <v-col cols="12" md="6">
          <v-card class="jays-card pa-6 h-100 d-flex flex-column justify-space-between">
            <div>
              <h2 class="font-serif text-h5 mb-1">
                {{ hostPartnerAgreement?.title || 'Host–Partner Agreement' }}
              </h2>
              <div class="text-caption mb-4" style="color: #6B6F69;">
                Version {{ hostPartnerAgreement?.version || '1' }} · includes calendar and availability clauses
              </div>

              <ul class="agreement-bullets text-body-2 pl-4 mb-4" style="color: #2D302D;">
                <li>Mandatory calendar participation</li>
                <li>Accuracy of availability, updated within 24 hours</li>
                <li>Booking confirmation and calendar locking</li>
                <li>Cancellations and corrective actions</li>
                <li>Platform oversight: JAYS may block dates, never create them</li>
                <li>Standard Operating Procedures, brand protection</li>
              </ul>
            </div>

            <div>
              <a
                href="#"
                class="text-body-2 font-weight-medium text-decoration-underline"
                @click.prevent="openAgreementModal(hostPartnerAgreement)"
              >
                Read the full agreement
              </a>
            </div>
          </v-card>
        </v-col>

        <v-col cols="12" md="6">
          <v-card class="jays-card pa-6 h-100 d-flex flex-column justify-space-between">
            <div>
              <h2 class="font-serif text-h5 mb-1">
                {{ statutoryAgreement?.title || 'Statutory and legal obligations' }}
              </h2>
              <div class="text-caption mb-4" style="color: #6B6F69;">
                Version {{ statutoryAgreement?.version || '1' }} · host obligations and JAYS disclaimer
              </div>

              <ul class="agreement-bullets text-body-2 pl-4 mb-4" style="color: #2D302D;">
                <li>Business registration and licensing</li>
                <li>Tax compliance and record keeping (5 years)</li>
                <li>Health, safety and hygiene, insurance</li>
                <li>Data and guest privacy (Kenya Data Protection Act 2019)</li>
                <li>Legal disputes, record keeping and audits</li>
              </ul>
            </div>

            <div>
              <a
                href="#"
                class="text-body-2 font-weight-medium text-decoration-underline"
                @click.prevent="openAgreementModal(statutoryAgreement)"
              >
                Read the full policy
              </a>
            </div>
          </v-card>
        </v-col>
      </v-row>

      <!-- Your Declaration Card -->
      <v-card class="jays-card pa-6">
        <h2 class="font-serif text-h5 mb-4">Your declaration</h2>

        <div v-if="allSigned" class="pa-4 rounded-lg mb-4" style="background: #EEF0E8; border: 1px solid #B4C1AD;">
          <div class="d-flex align-center ga-2 text-body-1 font-weight-bold mb-1" style="color: #294C40;">
            <v-icon color="primary">mdi-check-circle</v-icon>
            <span>Signed and accepted</span>
          </div>
          <div class="text-body-2" style="color: #2D302D;">
            Signed by <strong>{{ signedName }}</strong> on {{ signedDate }}.
            Your homestay is now active in the JAYS network.
          </div>
          <div class="mt-3">
            <v-btn color="primary" variant="flat" to="/host" class="text-none">
              Return to Host Dashboard
            </v-btn>
          </div>
        </div>

        <form v-else @submit.prevent="submitSignature">
          <v-checkbox
            v-model="consentStatutory"
            color="primary"
            density="compact"
            hide-details
            class="mb-2"
          >
            <template #label>
              <span class="text-body-2" style="color: #2D302D; line-height: 1.5;">
                I, the Host Partner, confirm I am fully responsible for complying with all Kenyan statutory, tax, licensing and safety requirements for my homestay. JAYS provides platform services only. I agree to indemnify JAYS against claims arising from my failure to comply.
              </span>
            </template>
          </v-checkbox>

          <v-checkbox
            v-model="consentHostPartner"
            color="primary"
            density="compact"
            hide-details
            class="mb-5"
          >
            <template #label>
              <span class="text-body-2" style="color: #2D302D; line-height: 1.5;">
                I have read and accept the Host–Partner Agreement, including the calendar and availability clauses, and consent to receive WhatsApp coordination updates from JAYS Homestays.
              </span>
            </template>
          </v-checkbox>

          <v-row class="mb-4">
            <v-col cols="12" sm="8">
              <div class="labelled-box">
                <label class="labelled-box-label" for="sign-full-name">Type your full name to sign</label>
                <input
                  id="sign-full-name"
                  v-model="fullName"
                  type="text"
                  class="labelled-box-input"
                  placeholder="Full name"
                  required
                />
              </div>
            </v-col>
            <v-col cols="12" sm="4">
              <div class="labelled-box" style="background: #FAF6EE;">
                <span class="labelled-box-label">Date</span>
                <div class="labelled-box-input" style="color: #6B6F69;">
                  {{ todayLabel }}
                </div>
              </div>
            </v-col>
          </v-row>

          <v-alert v-if="formError" type="error" variant="tonal" class="mb-4" density="compact">
            {{ formError }}
          </v-alert>

          <div class="d-flex flex-wrap align-center ga-4">
            <v-btn
              type="submit"
              color="primary"
              variant="flat"
              size="large"
              :loading="submitting"
              :disabled="!canSubmit"
              class="text-none font-weight-medium px-6"
            >
              Accept and sign
            </v-btn>
            <span class="text-caption" style="color: #6B6F69;">
              Your time, IP address and device are recorded as proof.
            </span>
          </div>
        </form>
      </v-card>
    </div>

    <!-- Full Agreement Reader Modal -->
    <v-dialog v-model="modalOpen" max-width="760" scrollable>
      <v-card class="jays-card pa-2">
        <v-card-title class="d-flex align-center justify-space-between font-serif text-h5 pa-4">
          <span>{{ activeAgreement?.title }}</span>
          <v-btn icon="mdi-close" variant="text" size="small" @click="modalOpen = false" />
        </v-card-title>
        <v-divider />
        <v-card-text class="pa-6 text-body-2" style="white-space: pre-wrap; line-height: 1.7; color: #2D302D;">
          {{ activeAgreement?.content }}
        </v-card-text>
        <v-divider />
        <v-card-actions class="pa-4 justify-end">
          <v-btn color="primary" variant="flat" class="text-none" @click="modalOpen = false">
            Close
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </PortalLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import PortalLayout from '@/layouts/PortalLayout.vue'
import { useAuthStore } from '@/stores/auth'
import http from '@/api/http'

const authStore = useAuthStore()

const loading = ref(true)
const submitting = ref(false)
const formError = ref('')
const agreements = ref([])
const allSigned = ref(false)

const consentStatutory = ref(false)
const consentHostPartner = ref(false)
const fullName = ref('')

const modalOpen = ref(false)
const activeAgreement = ref(null)

const todayLabel = new Date().toLocaleDateString('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

async function fetchAgreements() {
  loading.value = true
  try {
    const res = await http.get('/host/agreements')
    agreements.value = res.data.agreements || []
    allSigned.value = !!res.data.all_signed
  } finally {
    loading.value = false
  }
}

onMounted(fetchAgreements)

const hostPartnerAgreement = computed(() =>
  agreements.value.find((a) => a.type === 'host_partner') || agreements.value[0]
)

const statutoryAgreement = computed(() =>
  agreements.value.find((a) => a.type === 'statutory_legal') || agreements.value[1]
)

const signedName = computed(() => {
  return agreements.value.find((a) => a.accepted_name)?.accepted_name || authStore.user?.name
})

const signedDate = computed(() => {
  const iso = agreements.value.find((a) => a.accepted_at)?.accepted_at
  if (!iso) return todayLabel
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
})

const canSubmit = computed(() => {
  return consentStatutory.value && consentHostPartner.value && fullName.value.trim().length >= 3
})

function openAgreementModal(agreement) {
  if (!agreement) return
  activeAgreement.value = agreement
  modalOpen.value = true
}

async function submitSignature() {
  formError.value = ''
  submitting.value = true
  try {
    await http.post('/host/agreements/accept-all', {
      full_name: fullName.value.trim(),
      consent_statutory: consentStatutory.value,
      consent_host_partner: consentHostPartner.value,
    })
    await fetchAgreements()
    await authStore.fetchMe()
  } catch (err) {
    formError.value = err.response?.data?.message || 'Could not record signature. Please try again.'
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.stepper-pill {
  border: 1px solid var(--color-line);
}

.stepper-pill.done {
  background-color: #B4C1AD;
  border-color: #A2B19A;
  color: #1E372E;
}

.stepper-pill.current {
  background-color: var(--color-forest);
  border-color: var(--color-forest);
  color: #FFFFFF;
}

.stepper-pill.upcoming {
  background-color: #FFFFFF;
  color: #6B6F69;
}

.agreement-bullets li {
  margin-bottom: 6px;
}
</style>
