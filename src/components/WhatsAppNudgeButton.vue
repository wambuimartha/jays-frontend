<template>
  <div class="d-inline-flex align-center flex-wrap ga-1" @click.stop>
    <v-btn
      :size="compact ? 'x-small' : 'small'"
      color="#294C40"
      variant="flat"
      class="text-none text-white font-weight-medium"
      :loading="loadingNudge"
      :disabled="!hostId || loadingCopy"
      @click="openWhatsApp"
    >
      <v-icon start size="16">mdi-whatsapp</v-icon>
      {{ label }}
    </v-btn>

    <v-btn
      :size="compact ? 'x-small' : 'small'"
      color="secondary"
      variant="outlined"
      class="text-none font-weight-medium"
      :loading="loadingCopy"
      :disabled="!hostId || loadingNudge"
      @click="copyMessage"
    >
      <v-icon start size="14">mdi-content-copy</v-icon>
      Copy message
    </v-btn>

    <v-snackbar
      v-model="snackbar.open"
      :color="snackbar.color"
      timeout="4000"
      location="bottom end"
    >
      {{ snackbar.text }}
    </v-snackbar>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import http from '@/api/http'

const props = defineProps({
  hostId: {
    type: [Number, String],
    default: null,
  },
  hostName: {
    type: String,
    default: 'Host',
  },
  compact: {
    type: Boolean,
    default: false,
  },
  label: {
    type: String,
    default: 'Message on WhatsApp',
  },
})

const emit = defineEmits(['nudged'])

const loadingNudge = ref(false)
const loadingCopy = ref(false)
const snackbar = ref({ open: false, text: '', color: '#294C40' })

function showToast(text, isError = false) {
  snackbar.value = {
    open: true,
    text,
    color: isError ? '#8A3A1C' : '#294C40',
  }
}

async function openWhatsApp() {
  if (!props.hostId) return
  loadingNudge.value = true
  try {
    const res = await http.post(`/admin/hosts/${props.hostId}/whatsapp-nudge`)
    window.open(res.data.url, '_blank', 'noopener')
    emit('nudged')
  } catch (err) {
    showToast(err.response?.data?.message || 'Could not open WhatsApp.', true)
  } finally {
    loadingNudge.value = false
  }
}

async function copyMessage() {
  if (!props.hostId) return
  loadingCopy.value = true
  try {
    const res = await http.post(`/admin/hosts/${props.hostId}/whatsapp-nudge`)
    await navigator.clipboard.writeText(res.data.message)
    showToast(`Message for ${props.hostName} copied to clipboard.`)
    emit('nudged')
  } catch (err) {
    showToast(err.response?.data?.message || 'Could not copy message.', true)
  } finally {
    loadingCopy.value = false
  }
}
</script>
