<template>
  <div class="login-page min-vh-100 d-flex flex-column" style="background-color: var(--color-cream);">
    <!-- PUBLIC HEADER -->
    <PublicHeader />

    <!-- HEADER -->
    <div class="px-4 px-md-8 pt-6 pb-2">
      <div class="mx-auto" style="max-width: 1040px;">
        <div class="login-banner pa-5 pa-md-6 rounded-xl d-flex flex-column flex-sm-row align-start align-sm-center justify-space-between ga-4">
          <div>
            <div class="d-inline-block px-3 py-1 rounded-pill mb-2 font-weight-bold text-caption" style="background: #F7C948; color: #1E372E; letter-spacing: 0.5px;">
              SIGN IN &amp; HOST PORTAL
            </div>
            <h1 class="font-serif text-h4 mb-1" style="color: #FFFFFF !important;">Sign in and join</h1>
            <p class="text-body-2 mb-0" style="color: rgba(255, 255, 255, 0.88);">
              Email codes only by default. No passwords required, no invitation codes to type.
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- MAIN TWO-COLUMN CONTENT -->
    <main class="flex-grow-1 px-4 px-md-8 py-6 d-flex align-center justify-center">
      <v-container class="pa-0" style="max-width: 1040px;">
        <v-row>
          <!-- LEFT CARD: SIGN IN (CODE OR PASSWORD MODE) -->
          <v-col cols="12" md="6">
            <v-card class="pa-6 pa-sm-8 jays-card h-100">
              <h2 class="font-serif text-h5 mb-4 text-forest">Sign in</h2>

              <!-- Alert error message -->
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

              <!-- Success info message -->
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

              <!-- MODE A: CODE (OTP) SIGN IN (DEFAULT) -->
              <div v-if="loginMode === 'code'">
                <div class="labelled-box mb-4">
                  <label class="labelled-box-label">EMAIL</label>
                  <input
                    v-model="email"
                    type="email"
                    class="labelled-box-input"
                    placeholder="grace@email.com"
                    autocomplete="email"
                    :disabled="codeSent && !editingEmail"
                    @keydown.enter="!codeSent ? handleRequestOtp() : null"
                  />
                </div>

                <div v-if="!codeSent" class="mb-4">
                  <v-btn
                    color="primary"
                    block
                    size="large"
                    class="text-none font-weight-bold"
                    style="background-color: #294C40 !important;"
                    :loading="loadingOtp"
                    :disabled="!email"
                    @click="handleRequestOtp"
                  >
                    Send me a code
                  </v-btn>
                </div>

                <!-- OTP CODE INPUT BOXES -->
                <div v-else class="mb-4">
                  <div class="pa-3 mb-4 rounded-lg" style="background: #EEF0E8; border: 1px solid #E4DCCD;">
                    <div class="d-flex align-center justify-space-between mb-1">
                      <p class="text-caption mb-0" style="color: #294C40; font-weight: 500;">
                        Enter the 6-digit code we emailed to {{ email }}
                      </p>
                      <a href="#" class="text-caption text-primary" @click.prevent="editingEmail = true; codeSent = false">
                        Edit
                      </a>
                    </div>
                    <OtpInput v-model="otpCode" :autofocus="true" @complete="handleVerifyOtp" />
                  </div>

                  <v-btn
                    color="secondary"
                    block
                    size="large"
                    class="text-none font-weight-bold text-white mb-3"
                    style="background-color: #A85A38 !important;"
                    :loading="verifyingOtp"
                    :disabled="otpCode.length !== 6"
                    @click="handleVerifyOtp"
                  >
                    Verify and continue
                  </v-btn>

                  <div class="text-caption text-muted text-center" style="color: #6B6F69;">
                    <span v-if="cooldownSeconds > 0">
                      Resend in {{ formatCooldown(cooldownSeconds) }} · The code expires in 10 minutes · 5 attempts
                    </span>
                    <span v-else>
                      <a href="#" class="text-primary font-weight-medium" @click.prevent="handleRequestOtp">
                        Resend code now
                      </a>
                      · Expires in 10 minutes
                    </span>
                  </div>
                </div>

                <v-divider class="my-5" />

                <div class="text-center">
                  <a href="#" class="text-body-2 text-muted" style="color: #6B6F69;" @click.prevent="switchMode('password')">
                    Use a password instead
                  </a>
                </div>
              </div>

              <!-- MODE B: PASSWORD SIGN IN -->
              <div v-else>
                <div class="labelled-box mb-4">
                  <label class="labelled-box-label">EMAIL</label>
                  <input
                    v-model="email"
                    type="email"
                    class="labelled-box-input"
                    placeholder="grace@email.com"
                    autocomplete="email"
                  />
                </div>

                <div class="mb-4">
                  <PasswordField
                    v-model="password"
                    label="PASSWORD"
                    placeholder="••••••••••"
                    autocomplete="current-password"
                    @enter="handlePasswordLogin"
                  />
                </div>

                <v-btn
                  color="primary"
                  block
                  size="large"
                  class="text-none font-weight-bold mb-4"
                  style="background-color: #294C40 !important;"
                  :loading="loggingInPassword"
                  :disabled="!email || !password"
                  @click="handlePasswordLogin"
                >
                  Sign in
                </v-btn>

                <div class="d-flex flex-column align-center ga-2 text-caption">
                  <a href="#" class="text-primary font-weight-medium" @click.prevent="switchMode('code')">
                    Forgot it? Email me a code instead
                  </a>
                  <a href="#" class="text-muted" style="color: #6B6F69;" @click.prevent="switchMode('code')">
                    Use an email code instead
                  </a>
                </div>
              </div>
            </v-card>
          </v-col>

          <!-- RIGHT CARD: INVITED TO HOST? -->
          <v-col cols="12" md="6">
            <v-card class="pa-6 pa-sm-8 jays-card h-100 d-flex flex-column justify-space-between">
              <div>
                <h2 class="font-serif text-h5 mb-3 text-forest">Invited to host?</h2>
                <p class="text-body-2 text-muted mb-4" style="color: #6B6F69; line-height: 1.6;">
                  Open the personal invitation email from JAYS and tap <strong>Accept invitation</strong>. You will land directly on the join page with your email already filled in.
                </p>

                <div class="labelled-box mb-4" style="background: #F7F1E7;">
                  <label class="labelled-box-label">INVITED EMAIL (LOCKED)</label>
                  <input
                    type="text"
                    class="labelled-box-input"
                    disabled
                    value="esther@email.com"
                    style="color: #6B6F69;"
                  />
                </div>

                <v-btn
                  variant="flat"
                  disabled
                  block
                  size="large"
                  class="text-none font-weight-bold mb-4"
                  style="background: #294C40 !important; color: white !important; opacity: 0.65;"
                >
                  Send me a code
                </v-btn>

                <div class="d-flex justify-center ga-2 mb-4 opacity-50">
                  <div v-for="i in 6" :key="i" class="otp-digit-box d-flex align-center justify-center">
                    <span style="font-size: 14px; color: #6B6F69;">•</span>
                  </div>
                </div>
              </div>

              <div class="pt-4 border-t" style="border-top: 1px solid var(--color-line);">
                <p class="text-caption text-muted mb-0" style="color: #6B6F69;">
                  No password and no invitation code to type. The link works once, for this email only, and expires in 7 days.
                </p>
                <div class="mt-2 text-caption">
                  Looking to become a host?
                  <router-link to="/request-access" class="font-weight-bold text-primary">
                    Request access here
                  </router-link>
                </div>
              </div>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </main>

    <PublicFooter />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import PublicHeader from '@/components/PublicHeader.vue'
import PublicFooter from '@/components/PublicFooter.vue'
import OtpInput from '@/components/OtpInput.vue'
import PasswordField from '@/components/PasswordField.vue'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

// State
const loginMode = ref(localStorage.getItem('jays_login_method') || 'code')
const email = ref('')
const password = ref('')
const otpCode = ref('')
const codeSent = ref(false)
const editingEmail = ref(false)
const cooldownSeconds = ref(0)
const loadingOtp = ref(false)
const verifyingOtp = ref(false)
const loggingInPassword = ref(false)
const errorMessage = ref('')
const infoMessage = ref('')

let cooldownInterval = null

function switchMode(mode) {
  loginMode.value = mode
  localStorage.setItem('jays_login_method', mode)
  errorMessage.value = ''
  infoMessage.value = ''
}

function formatCooldown(secs) {
  const m = Math.floor(secs / 60)
  const s = secs % 60
  return `${m}:${s < 10 ? '0' : ''}${s}`
}

function startCooldown(seconds) {
  cooldownSeconds.value = seconds
  clearInterval(cooldownInterval)
  cooldownInterval = setInterval(() => {
    if (cooldownSeconds.value > 0) {
      cooldownSeconds.value--
    } else {
      clearInterval(cooldownInterval)
    }
  }, 1000)
}

function redirectAfterAuth() {
  const redirect = route.query.redirect
  if (redirect) {
    router.push(redirect)
    return
  }
  if (authStore.isStaff) {
    router.push('/admin')
  } else if (authStore.isHost) {
    if (authStore.user?.access_level === 'applicant') {
      router.push('/host/application/status')
    } else {
      router.push('/host')
    }
  } else {
    router.push('/')
  }
}

async function handleRequestOtp() {
  if (!email.value) return
  loadingOtp.value = true
  errorMessage.value = ''
  infoMessage.value = ''

  try {
    const data = await authStore.requestOtp(email.value)
    codeSent.value = true
    editingEmail.value = false
    infoMessage.value = data.message
    startCooldown(data.cooldown_seconds || 60)
  } catch (err) {
    errorMessage.value = err.response?.data?.message || 'Failed to request sign-in code.'
    if (err.response?.data?.retry_after) {
      startCooldown(err.response.data.retry_after)
    }
  } finally {
    loadingOtp.value = false
  }
}

async function handleVerifyOtp() {
  if (otpCode.value.length !== 6) return
  verifyingOtp.value = true
  errorMessage.value = ''

  try {
    await authStore.verifyOtp(email.value, otpCode.value)
    redirectAfterAuth()
  } catch (err) {
    errorMessage.value = err.response?.data?.message || 'Invalid or expired code. Please try again.'
  } finally {
    verifyingOtp.value = false
  }
}

async function handlePasswordLogin() {
  if (!email.value || !password.value) return
  loggingInPassword.value = true
  errorMessage.value = ''

  try {
    await authStore.loginWithPassword(email.value, password.value)
    redirectAfterAuth()
  } catch (err) {
    errorMessage.value = err.response?.data?.message || 'Email or password is incorrect.'
  } finally {
    loggingInPassword.value = false
  }
}

onMounted(() => {
  if (route.query.email) {
    email.value = route.query.email
  }
  if (route.query.reason === 'timeout') {
    infoMessage.value = 'You were signed out because you were away for a while. Please sign in again.'
  }
})

onUnmounted(() => {
  clearInterval(cooldownInterval)
})
</script>

<style scoped>
.login-banner {
  background-color: var(--color-forest);
  background-image: linear-gradient(135deg, rgba(41, 76, 64, 0.98), rgba(30, 55, 46, 0.95));
}
</style>
