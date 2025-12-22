<script setup lang="ts">
import { ArrowUpRight, ArrowDownRight, Clock } from 'lucide-vue-next'
import { formatCurrency } from '@/utils/mockData'

interface Activity {
  id: string
  date: string
  time: string
  description: string
  amount: number
  type: 'income' | 'expense'
  category: string
  user: string
}

interface Props {
  activities: Activity[]
}

const props = defineProps<Props>()
const emit = defineEmits<{
  viewAll: []
}>()
</script>

<template>
  <div class="bg-white rounded-xl border border-gray-200 shadow-sm">
    <div class="p-6 border-b border-gray-200">
      <div class="flex items-center justify-between">
        <div>
          <h3 class="text-[#0F172A] font-semibold">Aktivitas Terbaru</h3>
          <p class="text-sm text-[#64748B] mt-1">Transaksi dan aktivitas terakhir</p>
        </div>
        <button
          @click="emit('viewAll')"
          class="text-sm text-[#D4AF37] hover:text-[#C9A02C] font-medium"
        >
          Lihat Semua
        </button>
      </div>
    </div>
    
    <div class="divide-y divide-gray-100">
      <div v-if="activities.length === 0" class="p-12 text-center">
        <Clock :size="48" class="mx-auto text-gray-300 mb-3" />
        <p class="text-gray-500">Belum ada aktivitas</p>
      </div>
      <div 
        v-else
        v-for="activity in activities" 
        :key="activity.id" 
        class="p-4 hover:bg-gray-50 transition-colors"
      >
        <div class="flex items-start gap-4">
          <div :class="[
            'flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center',
            activity.type === 'income' ? 'bg-green-50' : 'bg-red-50'
          ]">
            <ArrowUpRight v-if="activity.type === 'income'" :size="20" class="text-green-600" />
            <ArrowDownRight v-else :size="20" class="text-red-600" />
          </div>
          
          <div class="flex-1 min-w-0">
            <div class="flex items-start justify-between gap-4">
              <div class="flex-1">
                <p class="font-medium text-[#0F172A] text-sm">{{ activity.description }}</p>
                <div class="flex items-center gap-2 mt-1">
                  <p class="text-xs text-[#64748B]">{{ activity.id }}</p>
                  <span class="text-xs text-gray-300">•</span>
                  <p class="text-xs text-[#64748B]">{{ activity.user }}</p>
                </div>
                <p class="text-xs text-[#94A3B8] mt-1">{{ activity.date }} {{ activity.time }}</p>
              </div>
              <div class="text-right">
                <p :class="[
                  'font-semibold',
                  activity.type === 'income' ? 'text-green-600' : 'text-red-600'
                ]">
                  {{ activity.type === 'income' ? '+' : '-' }} {{ formatCurrency(activity.amount) }}
                </p>
                <p class="text-xs text-[#64748B] mt-1">{{ activity.category }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
