<template>
  <v-dialog :model-value="modelValue" max-width="480" persistent @update:model-value="$emit('update:modelValue', $event)">
    <v-card class="pa-5 jays-card" style="border-radius: 14px;">
      <div class="d-flex align-center ga-3 mb-3">
        <v-icon :color="isDestructive ? 'error' : 'primary'" size="28">
          {{ isDestructive ? 'mdi-alert-circle-outline' : 'mdi-help-circle-outline' }}
        </v-icon>
        <h3 class="font-serif mb-0 text-h6">{{ title }}</h3>
      </div>

      <div class="text-body-2 text-muted mb-6" style="line-height: 1.6; color: #6B6F69;">
        <slot>{{ message }}</slot>
      </div>

      <div class="d-flex justify-end ga-3">
        <v-btn
          variant="outlined"
          color="muted"
          :disabled="loading"
          @click="$emit('cancel')"
        >
          {{ cancelText }}
        </v-btn>
        <v-btn
          :color="isDestructive ? 'error' : 'primary'"
          :loading="loading"
          @click="$emit('confirm')"
        >
          {{ confirmText }}
        </v-btn>
      </div>
    </v-card>
  </v-dialog>
</template>

<script setup>
defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String,
    default: 'Confirm action',
  },
  message: {
    type: String,
    default: 'Are you sure you want to proceed?',
  },
  confirmText: {
    type: String,
    default: 'Confirm',
  },
  cancelText: {
    type: String,
    default: 'Cancel',
  },
  isDestructive: {
    type: Boolean,
    default: false,
  },
  loading: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['update:modelValue', 'confirm', 'cancel'])
</script>
