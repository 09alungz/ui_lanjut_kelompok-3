<script setup lang="ts">
import { computed } from 'vue'

interface Option {
  value: string
  label: string
}

interface Props {
  modelValue?: string
  label?: string
  error?: string
  options: Option[]
  required?: boolean
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  disabled: false,
  required: false
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const selectClasses = computed(() => [
  'w-full px-4 py-2 bg-white border rounded-xl transition-all duration-200',
  props.error 
    ? 'border-[#E11D48] focus:ring-2 focus:ring-[#E11D48] focus:border-[#E11D48]' 
    : 'border-[#E2E8F0] focus:ring-2 focus:ring-[#D4AF37] focus:border-[#1e3a5f]',
  'disabled:bg-[#F1F5F9] disabled:cursor-not-allowed outline-none'
])
</script>

<template>
  <div class="w-full">
    <label v-if="label" class="block mb-2 text-[#0F172A]">
      {{ label }}
      <span v-if="required" class="text-[#E11D48] ml-1">*</span>
    </label>
    <select
      :value="modelValue"
      :required="required"
      :disabled="disabled"
      :class="selectClasses"
      @change="emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
    >
      <option v-for="option in options" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
    <p v-if="error" class="mt-1.5 text-[#E11D48] text-sm">{{ error }}</p>
  </div>
</template>
