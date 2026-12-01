<template>
  <PortalLayout page-title="Application Status">
    <div v-if="loading" class="d-flex justify-center py-12">
      <v-progress-circular indeterminate color="primary" />
    </div>

    <div v-else-if="application" class="application-status">
      <!-- Header + Status Chip -->
      <div class="d-flex flex-wrap align-center justify-space-between ga-3 mb-4">
        <h1 class="font-serif text-h4 mb-0">{{ headerTitle }}</h1>
        <v-chip
          size="small"
          :class="statusChipClass"
          class="font-weight-medium px-3"
        >
          {{ statusLabel }}
        </v-chip>
      </div>

      <!-- 6-Step Progress Stepper -->
      <v-row dense class="mb-6">
        <v-col v-for="step in stepperSteps" :key="step.key" cols="6" sm="4" md>
          <div
            class="stepper-pill pa-3 rounded-lg text-body-2 font-weight-medium d-flex align-center justify-center ga-2"
            :class="step.state"
          >
            <v-icon v-if="step.state === 'done'" size="16">mdi-check</v-icon>
            <span>{{ step.label }}</span>
          </div>
        </v-col>
      </v-row>

      <!-- Top Row: Where things stand + Host dashboard locked card -->
      <v-row class="mb-5">
        <v-col cols="12" md="7">
          <v-card class="jays-card pa-6 h-100">
            <h2 class="font-serif text-h5 mb-4">Where things stand</h2>

            <div class="checklist-rows">
              <div class="checklist-row d-flex align-start ga-3 py-2">
                <v-icon size="20" color="primary" class="mt-0.5">mdi-checkbox-marked</v-icon>
                <span class="text-body-2 font-weight-medium">
                  Application submitted {{ formattedSubmittedDate }}
                </span>
              </div>

              <div
                v-for="item in checklistItems"
                :key="item.key"
                class="checklist-row d-flex align-start ga-3 py-2"
              >
                <v-icon
                  size="20"
                  :color="item.completed ? 'primary' : 'grey-lighten-1'"
                  class="mt-0.5"
                >
                  {{ item.completed ? 'mdi-checkbox-marked' : 'mdi-checkbox-blank-outline' }}
                </v-icon>
                <span class="text-body-2" :class="item.completed ? 'font-weight-medium' : 'text-muted'">
                  {{ item.label }}
                </span>
              </div>
            </div>

            <div class="mt-4 pt-3" style="border-top: 1px solid var(--color-line);">
              <span class="text-body-2" style="color: #6B6F69;">Your answers are now read-only. </span>
              <router-link to="/host/application" class="text-body-2 font-weight-medium text-decoration-underline">
                View my application
              </router-link>
            </div>
          </v-card>
        </v-col>

        <v-col cols="12" md="5">
          <v-card
            class="pa-6 h-100"
            style="background: #FAF6EE; border: 1px solid #E4DCCD; border-radius: 14px;"
            elevation="0"
          >
            <div class="d-flex align-center ga-2 mb-2">
              <v-icon size="18" color="secondary">mdi-lock-outline</v-icon>
              <h2 class="font-serif text-h6 mb-0" style="color: #5C5F5A;">Host dashboard</h2>
            </div>
            <p class="text-body-2 mb-0" style="color: #6B6F69; line-height: 1.6;">
              Opens when you are approved. You will then see Agreements, Documents and, after activation, My property and Availability.
            </p>
            <div v-if="isApproved" class="mt-4">
              <v-btn color="primary" variant="flat" size="small" to="/host" class="text-none">
                Open Host Dashboard
              </v-btn>
            </div>
          </v-card>
        </v-col>
      </v-row>

      <!-- Bottom Row: What you will see after the decision -->
      <v-card class="jays-card pa-6">
        <h2 class="font-serif text-h5 mb-4">What you will see after the decision</h2>

        <div class="decision-guide">
          <div class="decision-row d-flex flex-column flex-sm-row align-sm-center ga-3 py-3">
            <div class="decision-badge-col">
              <v-chip size="small" style="background: #EEF0E8; color: #294C40;" class="font-weight-medium">
                Approved
              </v-chip>
            </div>
            <div class="text-body-2" style="color: #2D302D;">
              You get an email and your dashboard opens, with agreements as your next step.
            </div>
          </div>

          <div class="decision-row d-flex flex-column flex-sm-row align-sm-center ga-3 py-3">
            <div class="decision-badge-col">
              <v-chip size="small" class="chip-warning font-weight-medium">
                Conditional
              </v-chip>
            </div>
            <div class="text-body-2" style="color: #2D302D;">
              You see the conditions (for example training or a visit). The dashboard opens once they are met and JAYS approves.
            </div>
          </div>

          <div class="decision-row d-flex flex-column flex-sm-row align-sm-center ga-3 py-3">
            <div class="decision-badge-col">
              <v-chip size="small" style="background: #EBE8E1; color: #5C5F5A;" class="font-weight-medium">
                Deferred
              </v-chip>
            </div>
            <div class="text-body-2" style="color: #2D302D;">
              A kind message explains what we need and when we will follow up. You stay on this page.
            </div>
          </div>

          <div class="decision-row d-flex flex-column flex-sm-row align-sm-center ga-3 py-3">
            <div class="decision-badge-col">
              <v-chip size="small" style="background: #F6DFD8; color: #924B2C;" class="font-weight-medium">
                Not proceeding
              </v-chip>
            </div>
            <div class="text-body-2" style="color: #2D302D;">
              A respectful closing message. Your records are archived, not deleted.
            </div>
          </div>
        </div>
      </v-card>
    </div>

    <v-alert v-else-if="error" type="error" variant="tonal" class="mt-4">
      {{ error }}
    </v-alert>
  </PortalLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import PortalLayout from '@/layouts/PortalLayout.vue'
import { useAuthStore } from '@/stores/auth'
import http from '@/api/http'

const router = useRouter()
const authStore = useAuthStore()

const loading = ref(true)
const error = ref('')
const application = ref(null)
const verificationSteps = ref([])
const references = ref([])

onMounted(async () => {
  try {
    const res = await http.get('/host/application')
    application.value = res.data.application
    verificationSteps.value = res.data.verification_steps || []
    references.value = res.data.references || []

    if (application.value?.status === 'draft') {
      router.replace('/host/application')
    }
  } catch (err) {
    error.value = err.response?.data?.message || 'Could not load application status.'
  } finally {
    loading.value = false
  }
})

const isApproved = computed(() => authStore.isApprovedHost)

const headerTitle = computed(() => {
  const s = application.value?.status
  if (s === 'approved' || s === 'awaiting_agreement') return 'Application approved'
  if (s === 'rejected') return 'Application update'
  return 'Application submitted'
})

const statusLabel = computed(() => {
  const map = {
    submitted: 'Submitted',
    in_verification: 'In verification',
    awaiting_agreement: 'Approved',
    conditional: 'Conditional',
    deferred: 'Deferred',
    approved: 'Approved',
    rejected: 'Not proceeding',
  }
  return map[application.value?.status] || 'In verification'
})

const statusChipClass = computed(() => {
  const s = application.value?.status
  if (s === 'approved' || s === 'awaiting_agreement') return 'bg-primary text-white'
  if (s === 'rejected') return 'bg-error-subtle text-error'
  return 'chip-warning'
})

const formattedSubmittedDate = computed(() => {
  if (!application.value?.submitted_at) return ''
  return new Date(application.value.submitted_at).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
  })
})

const stepperSteps = computed(() => {
  const s = application.value?.status
  const approved = isApproved.value || s === 'approved' || s === 'awaiting_agreement'
  const active = authStore.isActiveHost
  return [
    { key: 'inv', label: 'Invited', state: 'done' },
    { key: 'app', label: 'Application', state: 'done' },
    { key: 'ver', label: 'Verification', state: approved ? 'done' : 'current' },
    { key: 'appd', label: 'Approved', state: approved ? 'done' : 'upcoming' },
    { key: 'agr', label: 'Agreement', state: active ? 'done' : (approved ? 'current' : 'upcoming') },
    { key: 'act', label: 'Activated', state: active ? 'done' : 'upcoming' },
  ]
})

const stepCompleted = (name) => {
  return verificationSteps.value.some((s) => s.step_name === name && s.status === 'completed')
}

const checklistItems = computed(() => {
  const firstRef = references.value[0]?.referee_name
  const refLabel = firstRef ? `Referee contacted (${firstRef})` : 'Referee contacted'
  const refDone = references.value.some((r) => r.confirmed) || stepCompleted('referee_contacted')

  return [
    { key: 'referee_contacted', label: refLabel, completed: refDone },
    {
      key: 'alignment_conversation',
      label: 'Friendly alignment conversation (we will message you to arrange)',
      completed: stepCompleted('alignment_conversation'),
    },
    {
      key: 'home_walkthrough',
      label: 'Home walkthrough, virtual or in person',
      completed: stepCompleted('home_walkthrough'),
    },
    {
      key: 'decision_communicated',
      label: 'Decision from the JAYS team',
      completed: stepCompleted('decision_communicated') || ['approved', 'awaiting_agreement', 'conditional', 'deferred', 'rejected'].includes(application.value?.status),
    },
  ]
})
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

.checklist-row + .checklist-row {
  border-top: 1px solid var(--color-line);
}

.decision-row + .decision-row {
  border-top: 1px solid var(--color-line);
}

.decision-badge-col {
  min-width: 130px;
}

.text-muted {
  color: var(--color-muted);
}
</style>
