<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  variant?: 'success' | 'warning' | 'danger' | 'neutral' | 'primary'
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'neutral'
})

const variantClasses = computed(() => ({
  success: 'bg-[#10B981]/10 text-[#10B981] border-[#10B981]/20',
  warning: 'bg-[#F59E0B]/10 text-[#F59E0B] border-[#F59E0B]/20',
  danger: 'bg-[#E11D48]/10 text-[#E11D48] border-[#E11D48]/20',
  neutral: 'bg-[#E2E8F0] text-[#334155] border-[#E2E8F0]',
  primary: 'bg-[#1e3a5f]/10 text-[#1e3a5f] border-[#1e3a5f]/20'
}[props.variant]))
</script>

<template>
  <span :class="['inline-flex items-center px-2.5 py-1 rounded-lg border text-xs font-medium', variantClasses]">
    <slot />
  </span>
</template>
