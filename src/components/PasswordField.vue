<template>
  <div class="labelled-box position-relative" :class="{ 'opacity-60': disabled }">
    <label class="labelled-box-label">{{ label }}</label>
    <div class="d-flex align-center">
      <input
        :type="showPassword ? 'text' : 'password'"
        :value="modelValue"
        class="labelled-box-input pe-8"
        :placeholder="placeholder"
        :disabled="disabled"
        :autocomplete="autocomplete"
        @input="$emit('update:modelValue', $event.target.value)"
        @keydown.enter="$emit('enter')"
      />
      <v-btn
        icon
        variant="text"
        size="x-small"
        class="position-absolute right-0 me-2"
        style="top: 50%; transform: translateY(-50%); color: #6B6F69;"
        tabindex="-1"
        :aria-label="showPassword ? 'Hide password' : 'Show password'"
        @click="showPassword = !showPassword"
      >
        <v-icon size="18">{{ showPassword ? 'mdi-eye-off-outline' : 'mdi-eye-outline' }}</v-icon>
      </v-btn>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  modelValue: {
    type: String,
    default: '',
  },
  label: {
    type: String,
    default: 'Password',
  },
  placeholder: {
    type: String,
    default: '••••••••••',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  autocomplete: {
    type: String,
    default: 'current-password',
  },
})

defineEmits(['update:modelValue', 'enter'])

const showPassword = ref(false)
</script>
