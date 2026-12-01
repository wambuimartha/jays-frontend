<template>
  <div class="d-flex justify-center align-center ga-2 ga-sm-3 my-2" role="group" aria-label="6-digit verification code">
    <input
      v-for="(digit, index) in digits"
      :key="index"
      :ref="el => inputRefs[index] = el"
      v-model="digits[index]"
      type="text"
      inputmode="numeric"
      pattern="[0-9]*"
      maxlength="1"
      class="otp-digit-box"
      :disabled="disabled"
      :aria-label="`Digit ${index + 1}`"
      @input="handleInput(index, $event)"
      @keydown="handleKeyDown(index, $event)"
      @paste="handlePaste"
      @focus="handleFocus(index)"
    />
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'

const props = defineProps({
  modelValue: {
    type: String,
    default: '',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  autofocus: {
    type: Boolean,
    default: true,
  },
})

const emit = defineEmits(['update:modelValue', 'complete'])

const digits = ref(['', '', '', '', '', ''])
const inputRefs = ref([])

watch(
  () => props.modelValue,
  newVal => {
    if (!newVal) {
      digits.value = ['', '', '', '', '', '']
      return
    }
    const chars = newVal.split('').slice(0, 6)
    digits.value = [
      chars[0] || '',
      chars[1] || '',
      chars[2] || '',
      chars[3] || '',
      chars[4] || '',
      chars[5] || '',
    ]
  },
  { immediate: true }
)

function emitValue() {
  const code = digits.value.join('')
  emit('update:modelValue', code)
  if (code.length === 6 && digits.value.every(d => d !== '')) {
    emit('complete', code)
  }
}

function handleInput(index, event) {
  const val = event.target.value.replace(/\D/g, '')
  if (val.length > 0) {
    digits.value[index] = val[val.length - 1]
    emitValue()
    if (index < 5) {
      inputRefs.value[index + 1]?.focus()
    }
  } else {
    digits.value[index] = ''
    emitValue()
  }
}

function handleKeyDown(index, event) {
  if (event.key === 'Backspace') {
    if (!digits.value[index] && index > 0) {
      inputRefs.value[index - 1]?.focus()
    } else {
      digits.value[index] = ''
      emitValue()
    }
  } else if (event.key === 'ArrowLeft' && index > 0) {
    inputRefs.value[index - 1]?.focus()
  } else if (event.key === 'ArrowRight' && index < 5) {
    inputRefs.value[index + 1]?.focus()
  }
}

function handlePaste(event) {
  event.preventDefault()
  const pasted = (event.clipboardData || window.clipboardData).getData('text')
  const numbers = pasted.replace(/\D/g, '').slice(0, 6).split('')
  if (numbers.length > 0) {
    numbers.forEach((num, i) => {
      if (i < 6) digits.value[i] = num
    })
    emitValue()
    const targetIdx = Math.min(numbers.length, 5)
    inputRefs.value[targetIdx]?.focus()
  }
}

function handleFocus(index) {
  inputRefs.value[index]?.select()
}

onMounted(() => {
  if (props.autofocus) {
    inputRefs.value[0]?.focus()
  }
})
</script>
