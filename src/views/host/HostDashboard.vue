<template>
  <PortalLayout page-title="Host Dashboard">
    <div v-if="loading" class="d-flex justify-center py-12">
      <v-progress-circular indeterminate color="primary" />
    </div>

    <div v-else-if="data" class="host-dashboard">
      <!-- Greeting + Status pills -->
      <div class="d-flex flex-wrap align-center justify-space-between ga-3 mb-4">
        <div>
          <h1 class="font-serif text-h4 mb-2">Welcome, {{ firstName }}</h1>
          <div class="d-flex flex-wrap align-center ga-2">
            <v-chip
              size="small"
              :color="isActivated ? 'primary' : 'primary'"
              variant="flat"
              class="font-weight-medium"
            >
              {{ statusPillText }}
            </v-chip>
            <v-chip
              v-if="data.property"
              size="small"
              variant="outlined"
              color="primary"
              style="background: #FFFFFF;"
            >
              {{ isActivated ? 'Active' : 'Pending activation' }}
            </v-chip>
          </div>
        </div>
      </div>

      <!-- Info Banner -->
      <div
        v-if="!isActivated"
        class="pa-3 px-4 rounded-lg mb-5 d-flex align-center ga-3"
        style="background: #EEF0E8; border: 1px solid #DDE2D5; color: #294C40;"
      >
        <span style="font-size: 18px;">🎉</span>
        <span class="text-body-2 font-weight-medium">
          You have been approved as a JAYS host family.
          {{ !data.agreements?.all_signed ? 'Sign your agreements and your home goes live in the network.' : 'Finalising your homestay activation.' }}
        </span>
      </div>

      <!-- 5-Step Progress Stepper -->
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

      <!-- Main Cards Grid -->
      <v-row>
        <!-- Left Top: Your Next Step -->
        <v-col cols="12" md="6">
          <v-card class="jays-card pa-6 h-100 d-flex flex-column justify-space-between">
            <div>
              <div class="text-caption font-weight-bold text-uppercase mb-1" style="color: #A85A38; letter-spacing: 0.5px;">
                Your next step
              </div>
              <h2 class="font-serif text-h5 mb-2">{{ nextStep.title }}</h2>
              <p class="text-body-2 mb-4" style="color: #6B6F69;">
                {{ nextStep.subtitle }}
              </p>

              <!-- Progress bar for agreements if not all signed -->
              <div v-if="!data.agreements?.all_signed" class="mb-4">
                <v-progress-linear
                  :model-value="agreementProgress"
                  color="primary"
                  bg-color="#EEF0E8"
                  height="8"
                  rounded
                  class="mb-2"
                />
                <div class="text-caption" style="color: #6B6F69;">
                  {{ data.agreements?.signed || 0 }} of {{ data.agreements?.total || 2 }} signed
                </div>
              </div>
            </div>

            <div>
              <v-btn
                color="primary"
                variant="flat"
                class="text-none font-weight-medium px-5"
                :to="nextStep.to"
              >
                {{ nextStep.cta }}
              </v-btn>
            </div>
          </v-card>
        </v-col>

        <!-- Right Top: Availability Calendar -->
        <v-col cols="12" md="6">
          <v-card
            class="jays-card pa-6 h-100 d-flex flex-column justify-space-between"
            :style="!isActivated ? 'background: #FAF6EE; opacity: 0.92;' : ''"
          >
            <div>
              <div class="d-flex align-center justify-space-between mb-2">
                <h2 class="font-serif text-h5">Availability calendar</h2>
                <v-chip
                  v-if="isActivated && data.availability?.is_stale"
                  size="x-small"
                  class="chip-warning font-weight-medium"
                >
                  Confirmation due
                </v-chip>
              </div>

              <div v-if="!isActivated" class="mb-3">
                <v-chip size="x-small" style="background: #E4DCCD; color: #5C5F5A;" class="font-weight-medium">
                  Unlocks after activation
                </v-chip>
              </div>

              <p class="text-body-2 mb-4" style="color: #6B6F69;">
                <template v-if="!isActivated">
                  Once active, keep your calendar up to date and update it within 24 hours of any change.
                </template>
                <template v-else>
                  <strong>{{ data.availability?.open_dates_next_30_days || 0 }}</strong> open dates in the next 30 days.
                  Keep your calendar up to date and update it within 24 hours of any change.
                </template>
              </p>
            </div>

            <div v-if="isActivated">
              <v-btn
                variant="outlined"
                color="primary"
                class="text-none font-weight-medium"
                to="/host/availability"
              >
                Manage availability
              </v-btn>
            </div>
          </v-card>
        </v-col>

        <!-- Left Bottom: Documents -->
        <v-col cols="12" md="6">
          <v-card class="jays-card pa-6 h-100 d-flex flex-column justify-space-between">
            <div>
              <div class="d-flex align-center justify-space-between mb-2">
                <h2 class="font-serif text-h5">Documents</h2>
                <v-chip size="x-small" color="primary" variant="tonal">
                  {{ data.documents?.verified || 0 }} / {{ data.documents?.required || 5 }} verified
                </v-chip>
              </div>
              <p class="text-body-2 mb-4" style="color: #6B6F69;">
                Upload your ID/passport, licence, tax, insurance and safety records so JAYS can verify them.
              </p>
            </div>

            <div>
              <v-btn
                variant="outlined"
                color="primary"
                class="text-none font-weight-medium"
                to="/host/documents"
              >
                Upload documents
              </v-btn>
            </div>
          </v-card>
        </v-col>

        <!-- Right Bottom: Phase 2 Ghost Card -->
        <v-col cols="12" md="6">
          <v-card
            class="pa-6 h-100 d-flex flex-column justify-center"
            style="background: #FAF6EE; border: 1.5px dashed #D6CEBE; border-radius: 14px;"
            elevation="0"
          >
            <h3 class="font-serif text-subtitle-1 mb-1" style="color: #5C5F5A;">
              Booking requests and Confirmed stays
            </h3>
            <p class="text-body-2 mb-0" style="color: #6B6F69;">
              These cards appear here when JAYS opens to guests. They are hidden for now.
            </p>
          </v-card>
        </v-col>
      </v-row>
    </div>

    <v-alert v-else-if="error" type="error" variant="tonal" class="mt-4">
      {{ error }}
    </v-alert>
  </PortalLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import PortalLayout from '@/layouts/PortalLayout.vue'
import http from '@/api/http'

const loading = ref(true)
const error = ref('')
const data = ref(null)

onMounted(async () => {
  try {
    const res = await http.get('/host/dashboard')
    data.value = res.data
  } catch (err) {
    error.value = err.response?.data?.message || 'Could not load dashboard.'
  } finally {
    loading.value = false
  }
})

const firstName = computed(() => {
  const full = data.value?.user?.name || 'Host'
  return full.split(' ')[0]
})

const isActivated = computed(() => {
  return data.value?.user?.access_level === 'active' && data.value?.user?.status === 'active'
})

const statusPillText = computed(() => {
  if (isActivated.value) return 'Active host family'
  if (!data.value?.agreements?.all_signed) return 'Approved, agreement pending'
  return 'Approved, activating'
})

const agreementProgress = computed(() => {
  const total = data.value?.agreements?.total || 0
  const signed = data.value?.agreements?.signed || 0
  if (!total) return 0
  return Math.round((signed / total) * 100)
})

const stepperSteps = computed(() => {
  const stage = data.value?.stage || 'agreement'
  const allSigned = data.value?.agreements?.all_signed
  return [
    { key: 'app', label: 'Application', state: 'done' },
    { key: 'ver', label: 'Verification', state: 'done' },
    { key: 'appd', label: 'Approved', state: 'done' },
    { key: 'agr', label: 'Agreement', state: allSigned ? 'done' : 'current' },
    { key: 'act', label: 'Activated', state: stage === 'activated' ? 'done' : (allSigned ? 'current' : 'upcoming') },
  ]
})

const nextStep = computed(() => {
  if (!data.value?.agreements?.all_signed) {
    return {
      title: 'Read and sign your agreements',
      subtitle: 'Host–Partner Agreement and Statutory and legal obligations',
      cta: 'Go to agreements',
      to: '/host/agreements',
    }
  }
  if (data.value?.availability?.is_stale) {
    return {
      title: 'Confirm your availability calendar',
      subtitle: 'Keep your calendar accurate and confirm your home is ready to welcome guests.',
      cta: 'Update availability',
      to: '/host/availability',
    }
  }
  if ((data.value?.documents?.verified || 0) < (data.value?.documents?.required || 5)) {
    return {
      title: 'Keep your compliance records current',
      subtitle: 'Upload your ID/passport, licence, tax, insurance and safety documents for JAYS verification.',
      cta: 'Go to documents',
      to: '/host/documents',
    }
  }
  return {
    title: 'Your homestay is active',
    subtitle: 'Review your property profile or keep your calendar updated.',
    cta: 'View my property',
    to: '/host/property',
  }
})
</script>

<style scoped>
.stepper-pill {
  border: 1px solid var(--color-line);
  transition: all 0.15s ease;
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
</style>
