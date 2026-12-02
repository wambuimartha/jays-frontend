<template>
  <div class="join-page min-vh-100 d-flex flex-column" style="background-color: var(--color-cream);">
    <PublicHeader />

    <!-- BANNER -->
    <div class="px-4 px-md-8 pt-6 pb-2">
      <div class="mx-auto" style="max-width: 640px;">
        <div class="join-banner pa-5 pa-md-6 rounded-xl text-white">
          <div class="d-inline-block px-3 py-1 rounded-pill mb-2 font-weight-bold text-caption" style="background: #F7C948; color: #1E372E; letter-spacing: 0.5px;">
            HOST INVITATION
          </div>
          <h1 class="font-serif text-h4 mb-1" style="color: #FFFFFF !important;">Welcome to JAYS Homely</h1>
          <p class="text-body-2 mb-0" style="color: rgba(255, 255, 255, 0.88);">
            You have been personally invited to join our curated network of Christian homestays.
          </p>
        </div>
      </div>
    </div>

    <!-- MAIN CONTAINER -->
    <main class="flex-grow-1 px-4 px-md-8 py-6 d-flex align-center justify-center">
      <v-container class="pa-0" style="max-width: 640px;">
        <!-- LOADING INVITATION STATE -->
        <v-card v-if="loadingInvitation" class="pa-8 jays-card text-center">
          <v-progress-circular indeterminate color="primary" size="48" class="mb-4" />
          <h2 class="font-serif text-h5 text-forest mb-2">Validating your invitation...</h2>
          <p class="text-body-2 text-muted mb-0">Please wait while we verify your link.</p>
        </v-card>

        <!-- INVALID / EXPIRED INVITATION STATE -->
        <v-card v-else-if="!invitationValid" class="pa-8 jays-card text-center">
          <v-icon color="error" size="56" class="mb-3">mdi-alert-circle-outline</v-icon>
          <h2 class="font-serif text-h5 text-forest mb-2">Invitation Expired or Invalid</h2>
          <p class="text-body-2 text-muted mb-6" style="color: #6B6F69; line-height: 1.6;">
            {{ invalidMessage || 'This invitation link is invalid, has already been used, or has expired. The JAYS team will be happy to assist you.' }}
          </p>
          <div class="d-flex justify-center ga-3">
            <v-btn to="/contact" color="primary" class="text-none">Contact the JAYS Team</v-btn>
            <v-btn to="/" variant="outlined" color="primary" class="text-none">Return Home</v-btn>
          </div>
        </v-card>

        <!-- VALID INVITATION: JOIN FORM -->
        <v-card v-else class="pa-6 pa-sm-8 jays-card">
          <h2 class="font-serif text-h5 mb-2 text-forest">Hello {{ invitationName }}</h2>
          <p class="text-body-2 text-muted mb-6" style="color: #6B6F69; line-height: 1.6;">
            Confirm your email address by receiving a 6-digit code. No passwords required.
          </p>

          <v-alert
            v-if="errorMessage"
            type="error"
            variant="tonal"
            color="error"
            class="mb-4 text-body-2"
            closable
            @click:close="errorMessage = ''"
          >
            {{ errorMessage }}
          </v-alert>

          <v-alert
            v-if="infoMessage"
            type="info"
            variant="tonal"
            color="primary"
            class="mb-4 text-body-2"
            closable
            @click:close="infoMessage = ''"
          >
            {{ infoMessage }}
          </v-alert>

          <!-- LOCKED MASKED EMAIL -->
          <div class="labelled-box mb-4" style="background: #F7F1E7;">
            <label class="labelled-box-label">INVITED EMAIL (LOCKED)</label>
            <input
              type="text"
              class="labelled-box-input"
              disabled
              :value="maskedEmail"
              style="color: #2D302D; font-weight: 500;"
            />
          </div>

          <!-- STEP 1: REQUEST CODE -->
          <div v-if="!codeSent" class="mb-4">
            <v-btn
              color="primary"
              block
              size="large"
              class="text-none font-weight-bold"
              style="background-color: #294C40 !important;"
              :loading="sendingCode"
              @click="handleRequestCode"
            >
              Send me a code
            </v-btn>
          </div>

          <!-- STEP 2: ENTER CODE -->
          <div v-else class="mb-4">
            <div class="pa-4 mb-4 rounded-lg" style="background: #EEF0E8; border: 1px solid #E4DCCD;">
              <p class="text-caption mb-2 text-center" style="color: #294C40; font-weight: 500;">
                Enter the 6-digit code sent to {{ maskedEmail }}
              </p>
              <OtpInput v-model="otpCode" :autofocus="true" @complete="handleVerifyCode" />
            </div>

            <v-btn
              color="secondary"
              block
              size="large"
              class="text-none font-weight-bold text-white mb-3"
              style="background-color: #A85A38 !important;"
              :loading="verifyingCode"
              :disabled="otpCode.length !== 6"
              @click="handleVerifyCode"
            >
              Confirm and begin application
            </v-btn>

            <div class="text-caption text-muted text-center" style="color: #6B6F69;">
              <span v-if="cooldownSeconds > 0">
                Resend in {{ formatCooldown(cooldownSeconds) }} · Link expires in 7 days
              </span>
              <span v-else>
                <a href="#" class="text-primary font-weight-medium" @click.prevent="handleRequestCode">
                  Resend code now
                </a>
              </span>
            </div>
          </div>

          <v-divider class="my-5" />

          <p class="text-caption text-muted mb-0" style="color: #6B6F69; line-height: 1.5;">
            By confirming, you will create your JAYS host profile and begin the host partner onboarding journey.
          </p>
        </v-card>
      </v-container>
    </main>

    <!-- FOOTER -->
    <footer class="py-4 px-6 text-center text-caption text-muted" style="border-top: 1px solid var(--color-line); color: #6B6F69;">
      JAYS Homely · More Than a Stay. A Shared Life.
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import http from '@/api/http'
import PublicHeader from '@/components/PublicHeader.vue'
import OtpInput from '@/components/OtpInput.vue'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

const token = ref(route.query.token || '')
const loadingInvitation = ref(true)
const invitationValid = ref(false)
const invitationName = ref('')
const maskedEmail = ref('')
const invalidMessage = ref('')

const codeSent = ref(false)
const otpCode = ref('')
const cooldownSeconds = ref(0)
const sendingCode = ref(false)
const verifyingCode = ref(false)
const errorMessage = ref('')
const infoMessage = ref('')

let timer = null

function formatCooldown(secs) {
  const m = Math.floor(secs / 60)
  const s = secs % 60
  return `${m}:${s < 10 ? '0' : ''}${s}`
}

function startCooldown(seconds) {
  cooldownSeconds.value = seconds
  clearInterval(timer)
  timer = setInterval(() => {
    if (cooldownSeconds.value > 0) {
      cooldownSeconds.value--
    } else {
      clearInterval(timer)
    }
  }, 1000)
}

async function validateInvitation() {
  if (!token.value) {
    loadingInvitation.value = false
    invitationValid.value = false
    invalidMessage.value = 'No invitation token was provided. Please use the link sent in your invitation email.'
    return
  }

  loadingInvitation.value = true
  try {
    const res = await http.get(`/join/invitation?token=${encodeURIComponent(token.value)}`)
    invitationValid.value = res.data.valid
    invitationName.value = res.data.name
    maskedEmail.value = res.data.masked_email
  } catch (err) {
    invitationValid.value = false
    invalidMessage.value = err.response?.data?.message || 'Invalid or expired invitation link.'
  } finally {
    loadingInvitation.value = false
  }
}

async function handleRequestCode() {
  sendingCode.value = true
  errorMessage.value = ''
  infoMessage.value = ''

  try {
    const res = await http.post('/join/otp/request', { token: token.value })
    codeSent.value = true
    infoMessage.value = res.data.message
    startCooldown(res.data.cooldown_seconds || 60)
  } catch (err) {
    errorMessage.value = err.response?.data?.message || 'Failed to send verification code.'
    if (err.response?.data?.retry_after) {
      startCooldown(err.response.data.retry_after)
    }
  } finally {
    sendingCode.value = false
  }
}

async function handleVerifyCode() {
  if (otpCode.value.length !== 6) return
  verifyingCode.value = true
  errorMessage.value = ''

  try {
    const res = await http.post('/join/verify', {
      token: token.value,
      code: otpCode.value,
    })
    authStore.setAuth(res.data.token, res.data.user)
    router.push('/host/application')
  } catch (err) {
    errorMessage.value = err.response?.data?.message || 'Invalid or expired code. Please try again.'
  } finally {
    verifyingCode.value = false
  }
}

onMounted(() => {
  validateInvitation()
})

onUnmounted(() => {
  clearInterval(timer)
})
</script>

<style scoped>
.join-banner {
  background-color: var(--color-forest);
  background-image: linear-gradient(135deg, rgba(41, 76, 64, 0.98), rgba(30, 55, 46, 0.95));
}
</style>
