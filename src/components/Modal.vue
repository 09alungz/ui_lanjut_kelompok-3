<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { X } from 'lucide-vue-next'
import Button from './Button.vue'

interface Props {
  isOpen: boolean
  title: string
  size?: 'sm' | 'md' | 'lg'
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md'
})

const emit = defineEmits<{
  close: []
}>()

const sizes = {
  sm: 'max-w-md',
  md: 'max-w-2xl',
  lg: 'max-w-4xl'
}

onMounted(() => {
  if (props.isOpen) {
    document.body.style.overflow = 'hidden'
  }
})

onUnmounted(() => {
  document.body.style.overflow = 'unset'
})
</script>

<template>
  <Teleport to="body">
    <div 
      v-if="isOpen"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fadeIn"
      @click="emit('close')"
    >
      <div 
        :class="['bg-white rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.16)] w-full animate-slideIn', sizes[size]]"
        @click.stop
      >
        <div class="flex items-center justify-between p-6 border-b border-[#E2E8F0]">
          <h3 class="text-[#0F172A] font-semibold text-lg">{{ title }}</h3>
          <button
            @click="emit('close')"
            class="text-[#64748B] hover:text-[#0F172A] transition-colors p-1 hover:bg-[#F1F5F9] rounded-lg"
          >
            <X :size="20" />
          </button>
        </div>
        <div class="p-6">
          <slot />
        </div>
        <div v-if="$slots.footer" class="flex items-center justify-end gap-3 p-6 border-t border-[#E2E8F0]">
          <slot name="footer" />
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: scale(0.95) translateY(-10px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.animate-fadeIn {
  animation: fadeIn 200ms ease-out;
}

.animate-slideIn {
  animation: slideIn 200ms ease-out;
}
</style>
