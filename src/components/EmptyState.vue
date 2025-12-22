<script setup lang="ts">
import { FileX, Search, AlertCircle } from 'lucide-vue-next'

interface Props {
  type?: 'no-data' | 'search' | 'error'
  title: string
  description?: string
}

const props = withDefaults(defineProps<Props>(), {
  type: 'no-data'
})

const icons = {
  'no-data': FileX,
  'search': Search,
  'error': AlertCircle
}
</script>

<template>
  <div class="flex flex-col items-center justify-center py-16 px-4">
    <div class="w-16 h-16 rounded-full bg-[#F1F5F9] flex items-center justify-center mb-4">
      <component :is="icons[type]" :size="32" class="text-[#94A3B8]" />
    </div>
    <h3 class="text-[#0F172A] font-semibold text-lg mb-2">{{ title }}</h3>
    <p v-if="description" class="text-[#64748B] text-center max-w-md mb-6">{{ description }}</p>
    <slot name="action" />
  </div>
</template>
