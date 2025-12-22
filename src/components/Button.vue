<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  variant?: 'primary' | 'secondary' | 'destructive' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  disabled: false
})

const baseStyles = 'inline-flex items-center justify-center gap-2 rounded-xl transition-all duration-200 font-medium focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed'

const variantStyles = computed(() => ({
  primary: 'bg-gradient-to-r from-[#1e3a5f] to-[#0f1f3d] text-white hover:shadow-lg active:scale-[0.98]',
  secondary: 'bg-gradient-to-r from-[#D4AF37] to-[#F5B800] text-white hover:shadow-lg active:scale-[0.98]',
  destructive: 'bg-[#E11D48] text-white hover:bg-[#BE123C] active:scale-[0.98]',
  ghost: 'text-[#334155] hover:bg-[#F1F5F9] active:scale-[0.98]',
  outline: 'border border-[#E2E8F0] bg-white text-[#0F172A] hover:bg-[#F1F5F9] active:scale-[0.98]'
}[props.variant]))

const sizeStyles = computed(() => ({
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-base'
}[props.size]))
</script>

<template>
  <button
    :class="[baseStyles, variantStyles, sizeStyles]"
    :disabled="disabled"
  >
    <slot />
  </button>
</template>
