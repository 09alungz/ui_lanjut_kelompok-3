<script setup lang="ts">
import { ref, computed } from 'vue'
import { ChevronDown } from 'lucide-vue-next'
import NotificationCenter from './NotificationCenter.vue'
import logo from '@/assets/145dab24804e48e5e63037c6f21aecab5621c4c8.png'
import type { NotificationItem } from '@/utils/mockData'

interface Company {
  id: string
  name: string
}

interface Props {
  selectedCompany: string
  companies: Company[]
  notifications: NotificationItem[]
}

const props = defineProps<Props>()
const emit = defineEmits<{
  companyChange: [company: string]
  markNotificationAsRead: [id: string]
  markAllNotificationsAsRead: []
  clearNotification: [id: string]
}>()

const isDropdownOpen = ref(false)

const currentCompany = computed(() => 
  props.companies.find(c => c.id === props.selectedCompany)
)

const handleCompanySelect = (companyId: string) => {
  emit('companyChange', companyId)
  isDropdownOpen.value = false
}
</script>

<template>
  <header class="bg-gradient-to-r from-[#D4AF37] to-[#F5B800] border-b border-[#C9A02C] px-6 py-4 sticky top-0 z-40 shadow-md">
    <div class="flex items-center justify-between">
      <div class="relative">
        <button
          @click="isDropdownOpen = !isDropdownOpen"
          class="flex items-center gap-3 px-4 py-2 hover:bg-white/20 rounded-xl transition-all duration-200"
        >
          <img :src="logo" alt="Company" class="w-10 h-10 object-contain" />
          <div class="text-left">
            <p class="text-xs text-[#1e3a5f] font-semibold">Perusahaan</p>
            <p class="font-medium text-white">{{ currentCompany?.name }}</p>
          </div>
          <ChevronDown :size="16" class="text-white/80" />
        </button>
        
        <template v-if="isDropdownOpen">
          <div 
            class="fixed inset-0 z-10" 
            @click="isDropdownOpen = false"
          />
          <div class="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.16)] py-2 z-20 animate-slideDown">
            <button
              v-for="company in companies"
              :key="company.id"
              @click="handleCompanySelect(company.id)"
              :class="[
                'w-full px-4 py-2.5 text-left hover:bg-[#F1F5F9] transition-colors',
                company.id === selectedCompany 
                  ? 'bg-[#1e3a5f]/10 text-[#1e3a5f] font-medium' 
                  : 'text-[#0F172A]'
              ]"
            >
              {{ company.name }}
            </button>
          </div>
        </template>
      </div>
      
      <div class="flex items-center gap-4">
        <NotificationCenter
          :notifications="notifications"
          @markAsRead="emit('markNotificationAsRead', $event)"
          @markAllAsRead="emit('markAllNotificationsAsRead')"
          @clear="emit('clearNotification', $event)"
        />
      </div>
    </div>
  </header>
</template>

<style scoped>
@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-slideDown {
  animation: slideDown 180ms ease-out;
}
</style>
