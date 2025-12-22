<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { CheckCircle2, XCircle, AlertCircle, X } from 'lucide-vue-next'

interface Props {
  type: 'success' | 'error' | 'warning'
  message: string
}

const props = defineProps<Props>()
const emit = defineEmits<{
  close: []
}>()

const config = {
  success: {
    icon: CheckCircle2,
    bgColor: 'bg-[#10B981]'
  },
  error: {
    icon: XCircle,
    bgColor: 'bg-[#E11D48]'
  },
  warning: {
    icon: AlertCircle,
    bgColor: 'bg-[#F59E0B]'
  }
}

let timer: number

onMounted(() => {
  timer = window.setTimeout(() => {
    emit('close')
  }, 4000)
})

onUnmounted(() => {
  if (timer) clearTimeout(timer)
})
</script>

<template>
  <div :class="['fixed top-6 right-6 z-50 flex items-center gap-3 text-white px-4 py-3 rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.16)] min-w-[300px] animate-scaleIn', config[type].bgColor]">
    <component :is="config[type].icon" :size="20" />
    <p class="flex-1 font-medium">{{ message }}</p>
    <button @click="emit('close')" class="hover:opacity-80 transition-opacity">
      <X :size="18" />
    </button>
  </div>
</template>

<style scoped>
@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.animate-scaleIn {
  animation: scaleIn 140ms ease-out;
}
</style>
