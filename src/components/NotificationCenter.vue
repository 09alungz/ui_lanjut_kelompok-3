<script setup lang="ts">
import { ref, computed } from 'vue'
import { Bell, X, AlertCircle, Clock, CheckCircle } from 'lucide-vue-next'
import type { NotificationItem } from '@/utils/mockData'

interface Props {
  notifications: NotificationItem[]
}

const props = defineProps<Props>()
const emit = defineEmits<{
  markAsRead: [id: string]
  markAllAsRead: []
  clear: [id: string]
}>()

const isOpen = ref(false)

const unreadCount = computed(() => props.notifications.filter(n => !n.read).length)

const getIcon = (type: NotificationItem['type']) => {
  switch (type) {
    case 'warning':
    case 'urgent':
      return AlertCircle
    case 'success':
      return CheckCircle
    default:
      return Bell
  }
}

const getIconColor = (type: NotificationItem['type']) => {
  switch (type) {
    case 'warning':
      return 'text-amber-500'
    case 'urgent':
      return 'text-red-500'
    case 'success':
      return 'text-green-500'
    default:
      return 'text-blue-500'
  }
}

const getBgColor = (type: NotificationItem['type']) => {
  switch (type) {
    case 'warning':
      return 'bg-amber-50'
    case 'urgent':
      return 'bg-red-50'
    case 'success':
      return 'bg-green-50'
    default:
      return 'bg-blue-50'
  }
}
</script>

<template>
  <div class="relative">
    <button 
      @click="isOpen = !isOpen"
      class="relative p-2 hover:bg-white/20 rounded-xl transition-colors"
    >
      <Bell :size="20" class="text-white" />
      <span 
        v-if="unreadCount > 0"
        class="absolute top-1 right-1 min-w-[18px] h-[18px] bg-[#E11D48] text-white text-xs flex items-center justify-center rounded-full ring-2 ring-[#F5B800] font-semibold"
      >
        {{ unreadCount > 9 ? '9+' : unreadCount }}
      </span>
    </button>

    <template v-if="isOpen">
      <div 
        class="fixed inset-0 z-40" 
        @click="isOpen = false"
      />
      <div class="absolute top-full right-0 mt-2 w-96 bg-white rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.16)] z-50 animate-slideDown max-h-[600px] flex flex-col">
        <!-- Header -->
        <div class="px-4 py-3 border-b border-gray-200">
          <div class="flex items-center justify-between">
            <div>
              <h3 class="text-[#0F172A] font-semibold">Notifikasi</h3>
              <p v-if="unreadCount > 0" class="text-xs text-gray-500">{{ unreadCount }} belum dibaca</p>
            </div>
            <button
              v-if="unreadCount > 0"
              @click.stop="emit('markAllAsRead')"
              class="text-xs text-[#D4AF37] hover:text-[#C9A02C] font-medium"
            >
              Tandai Semua Dibaca
            </button>
          </div>
        </div>

        <!-- Notification List -->
        <div class="overflow-y-auto flex-1">
          <div v-if="notifications.length === 0" class="py-12 px-4 text-center">
            <Bell :size="48" class="mx-auto text-gray-300 mb-3" />
            <p class="text-gray-500">Tidak ada notifikasi</p>
          </div>
          <div v-else class="divide-y divide-gray-100">
            <div
              v-for="notification in notifications"
              :key="notification.id"
              @click="!notification.read && emit('markAsRead', notification.id)"
              :class="[
                'px-4 py-3 hover:bg-gray-50 transition-colors cursor-pointer',
                !notification.read ? 'bg-blue-50/30' : ''
              ]"
            >
              <div class="flex gap-3">
                <div :class="['flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center', getBgColor(notification.type)]">
                  <component :is="getIcon(notification.type)" :size="20" :class="getIconColor(notification.type)" />
                </div>
                <div class="flex-1 min-w-0">
                  <div class="flex items-start justify-between gap-2">
                    <h4 :class="['text-sm', !notification.read ? 'font-semibold text-[#0F172A]' : 'text-gray-900']">
                      {{ notification.title }}
                    </h4>
                    <button
                      @click.stop="emit('clear', notification.id)"
                      class="text-gray-400 hover:text-gray-600 flex-shrink-0"
                    >
                      <X :size="16" />
                    </button>
                  </div>
                  <p class="text-sm text-gray-600 mt-0.5">{{ notification.message }}</p>
                  <div class="flex items-center gap-3 mt-1.5">
                    <p class="text-xs text-gray-400 flex items-center gap-1">
                      <Clock :size="12" />
                      {{ notification.time }}
                    </p>
                    <button
                      v-if="notification.actionLabel"
                      @click.stop
                      class="text-xs text-[#D4AF37] hover:text-[#C9A02C] font-medium"
                    >
                      {{ notification.actionLabel }}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>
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
