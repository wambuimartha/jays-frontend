<template>
  <v-dialog :model-value="modelValue" max-width="500" persistent @update:model-value="$emit('update:modelValue', $event)">
    <v-card class="pa-6 jays-card" style="border-radius: 14px;">
      <div class="d-flex align-center justify-space-between mb-4">
        <div class="d-flex align-center ga-2">
          <v-icon color="primary" size="24">mdi-shield-lock-outline</v-icon>
          <h3 class="font-serif text-h6 mb-0">{{ hasPassword ? 'Account Security' : 'Set a Password' }}</h3>
        </div>
        <v-btn icon="mdi-close" variant="text" size="small" @click="close" />
      </div>

      <!-- Success message banner -->
      <v-alert
        v-if="successMsg"
        type="success"
        variant="tonal"
        color="primary"
        class="mb-4 text-body-2"
        closable
        @click:close="successMsg = ''"
      >
        {{ successMsg }}
      </v-alert>

      <!-- Error message banner -->
      <v-alert
        v-if="errorMsg"
        type="error"
        variant="tonal"
        color="error"
        class="mb-4 text-body-2"
        closable
        @click:close="errorMsg = ''"
      >
        {{ errorMsg }}
      </v-alert>

      <!-- FORM CONTENT -->
      <div v-if="!hasPassword">
        <!-- MODE 1: SET FIRST PASSWORD -->
        <p class="text-body-2 text-muted mb-4" style="color: #6B6F69;">
          Add a password to sign in with either email codes or your password. Setting a password requires a verification code sent to <strong>{{ userEmail }}</strong>.
        </p>

        <div class="mb-3">
          <PasswordField
            v-model="newPassword"
            label="NEW PASSWORD"
            placeholder="At least 10 letters & numbers"
            autocomplete="new-password"
          />
          <div class="text-caption text-muted mt-1" style="color: #6B6F69;">
            At least 10 characters, with letters and numbers.
          </div>
        </div>

        <div class="mb-4">
          <PasswordField
            v-model="confirmPassword"
            label="CONFIRM NEW PASSWORD"
            placeholder="Repeat your password"
            autocomplete="new-password"
          />
        </div>

        <!-- Request OTP button / status -->
        <div class="d-flex align-center justify-space-between mb-3">
          <span class="text-caption font-weight-medium" style="color: #A85A38;">
            VERIFICATION CODE
          </span>
          <v-btn
            variant="text"
            color="primary"
            size="small"
            class="px-1 text-caption"
            :disabled="otpCooldown > 0 || sendingOtp"
            @click="sendReauthOtp"
          >
            {{ otpCooldown > 0 ? `Resend in ${otpCooldown}s` : (otpSent ? 'Resend code' : 'Email me a code') }}
          </v-btn>
        </div>

        <div v-if="otpSent" class="mb-4">
          <div class="pa-3 mb-2 rounded-lg" style="background: #EEF0E8; border: 1px solid #E4DCCD;">
            <p class="text-caption mb-1" style="color: #294C40;">
              Enter the 6-digit code sent to {{ userEmail }}
            </p>
            <OtpInput v-model="otpCode" :autofocus="true" />
          </div>
        </div>

        <div class="d-flex justify-end ga-2 mt-4">
          <v-btn variant="outlined" color="muted" @click="close">Cancel</v-btn>
          <v-btn
            color="primary"
            :disabled="!isSetFormValid"
            :loading="submitting"
            @click="handleSavePassword"
          >
            Save password
          </v-btn>
        </div>
      </div>

      <div v-else>
        <!-- MODE 2: CHANGE OR REMOVE EXISTING PASSWORD -->
        <div class="d-flex align-center justify-space-between mb-3">
          <div class="text-body-2" style="color: #294C40; font-weight: 500;">
            <v-icon size="18" color="success" class="me-1">mdi-check-circle-outline</v-icon>
            Password is active on your account
          </div>
          <v-btn
            variant="text"
            color="error"
            size="small"
            class="text-caption"
            @click="showRemoveConfirm = true"
          >
            Remove password
          </v-btn>
        </div>

        <v-divider class="mb-4" />

        <div v-if="useOtpForChange">
          <p class="text-body-2 text-muted mb-3" style="color: #6B6F69;">
            Forgot your current password? We'll verify you via an emailed code to <strong>{{ userEmail }}</strong>.
          </p>

          <div class="d-flex align-center justify-space-between mb-2">
            <span class="text-caption font-weight-medium" style="color: #A85A38;">VERIFICATION CODE</span>
            <v-btn
              variant="text"
              color="primary"
              size="small"
              class="px-1 text-caption"
              :disabled="otpCooldown > 0 || sendingOtp"
              @click="sendReauthOtp"
            >
              {{ otpCooldown > 0 ? `Resend in ${otpCooldown}s` : (otpSent ? 'Resend code' : 'Email me a code') }}
            </v-btn>
          </div>

          <div v-if="otpSent" class="mb-3">
            <OtpInput v-model="otpCode" />
          </div>

          <div class="text-right mb-3">
            <a href="#" class="text-caption text-primary" @click.prevent="useOtpForChange = false">
              Use my current password instead
            </a>
          </div>
        </div>

        <div v-else class="mb-3">
          <PasswordField
            v-model="currentPassword"
            label="CURRENT PASSWORD"
            placeholder="Your existing password"
            autocomplete="current-password"
          />
          <div class="text-right mt-1">
            <a href="#" class="text-caption text-primary" @click.prevent="switchToOtpChange">
              I forgot my current password
            </a>
          </div>
        </div>

        <div class="mb-3">
          <PasswordField
            v-model="newPassword"
            label="NEW PASSWORD"
            placeholder="At least 10 letters & numbers"
            autocomplete="new-password"
          />
          <div class="text-caption text-muted mt-1" style="color: #6B6F69;">
            At least 10 characters, with letters and numbers.
          </div>
        </div>

        <div class="mb-4">
          <PasswordField
            v-model="confirmPassword"
            label="CONFIRM NEW PASSWORD"
            placeholder="Repeat new password"
            autocomplete="new-password"
          />
        </div>

        <div class="d-flex justify-end ga-2 mt-4">
          <v-btn variant="outlined" color="muted" @click="close">Cancel</v-btn>
          <v-btn
            color="primary"
            :disabled="!isChangeFormValid"
            :loading="submitting"
            @click="handleSavePassword"
          >
            Update password
          </v-btn>
        </div>
      </div>
    </v-card>

    <!-- CONFIRM REMOVE PASSWORD DIALOG -->
    <ConfirmDialog
      v-model="showRemoveConfirm"
      title="Remove Password?"
      confirm-text="Yes, remove password"
      cancel-text="Keep password"
      :is-destructive="true"
      :loading="submitting"
      @confirm="handleRemovePassword"
      @cancel="showRemoveConfirm = false"
    >
      <p>
        Removing your password will return your account to code-only access. You will sign in by receiving a single-use verification code in your email.
      </p>
      <div v-if="!useOtpForChange" class="mt-3">
        <PasswordField
          v-model="currentPassword"
          label="CONFIRM CURRENT PASSWORD"
          placeholder="Enter current password to remove"
        />
      </div>
    </ConfirmDialog>
  </v-dialog>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import PasswordField from './PasswordField.vue'
import OtpInput from './OtpInput.vue'
import ConfirmDialog from './ConfirmDialog.vue'

defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['update:modelValue', 'saved'])

const authStore = useAuthStore()

const currentPassword = ref('')
const newPassword = ref('')
const confirmPassword = ref('')
const otpCode = ref('')
const otpSent = ref(false)
const otpCooldown = ref(0)
const sendingOtp = ref(false)
const submitting = ref(false)
const useOtpForChange = ref(false)
const showRemoveConfirm = ref(false)
const successMsg = ref('')
const errorMsg = ref('')

let timer = null

const hasPassword = computed(() => authStore.hasPassword)
const userEmail = computed(() => authStore.user?.email || '')

const isSetFormValid = computed(() => {
  return (
    newPassword.value.length >= 10 &&
    newPassword.value === confirmPassword.value &&
    otpCode.value.length === 6
  )
})

const isChangeFormValid = computed(() => {
  const passValid = newPassword.value.length >= 10 && newPassword.value === confirmPassword.value
  if (useOtpForChange.value) {
    return passValid && otpCode.value.length === 6
  }
  return passValid && currentPassword.value.length > 0
})

function switchToOtpChange() {
  useOtpForChange.value = true
  if (!otpSent.value) {
    sendReauthOtp()
  }
}

async function sendReauthOtp() {
  sendingOtp.value = true
  errorMsg.value = ''
  try {
    const data = await authStore.requestPasswordOtp()
    otpSent.value = true
    otpCooldown.value = data.cooldown_seconds || 60
    startCooldownTimer()
  } catch (err) {
    errorMsg.value = err.response?.data?.message || 'Failed to send verification code.'
  } finally {
    sendingOtp.value = false
  }
}

function startCooldownTimer() {
  clearInterval(timer)
  timer = setInterval(() => {
    if (otpCooldown.value > 0) {
      otpCooldown.value--
    } else {
      clearInterval(timer)
    }
  }, 1000)
}

async function handleSavePassword() {
  submitting.value = true
  errorMsg.value = ''
  successMsg.value = ''

  try {
    const payload = {
      password: newPassword.value,
      password_confirmation: confirmPassword.value,
    }

    if (hasPassword.value && !useOtpForChange.value) {
      payload.current_password = currentPassword.value
    } else {
      payload.otp = otpCode.value
    }

    const data = await authStore.updatePassword(payload)
    successMsg.value = data.message || 'Password saved successfully. Other devices were signed out.'
    newPassword.value = ''
    confirmPassword.value = ''
    currentPassword.value = ''
    otpCode.value = ''
    emit('saved')
    setTimeout(() => {
      close()
    }, 1800)
  } catch (err) {
    errorMsg.value = err.response?.data?.message || 'Failed to update password.'
  } finally {
    submitting.value = false
  }
}

async function handleRemovePassword() {
  submitting.value = true
  errorMsg.value = ''

  try {
    const payload = {}
    if (currentPassword.value) {
      payload.current_password = currentPassword.value
    } else if (otpCode.value) {
      payload.otp = otpCode.value
    }

    const data = await authStore.removePassword(payload)
    successMsg.value = data.message || 'Password removed. Your account is now code-only.'
    showRemoveConfirm.value = false
    emit('saved')
    setTimeout(() => {
      close()
    }, 1800)
  } catch (err) {
    errorMsg.value = err.response?.data?.message || 'Failed to remove password.'
  } finally {
    submitting.value = false
  }
}

function close() {
  clearInterval(timer)
  successMsg.value = ''
  errorMsg.value = ''
  newPassword.value = ''
  confirmPassword.value = ''
  currentPassword.value = ''
  otpCode.value = ''
  useOtpForChange.value = false
  emit('update:modelValue', false)
}
</script>
