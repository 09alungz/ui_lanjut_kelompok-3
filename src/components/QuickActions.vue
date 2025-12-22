<script setup lang="ts">
import { Plus, FileText, Receipt, Wallet } from 'lucide-vue-next'

const emit = defineEmits<{
  navigate: [page: string]
}>()

const actions = [
  {
    id: 'add-transaction',
    label: 'Tambah Transaksi',
    icon: Plus,
    color: '#10B981',
    bgColor: '#10B98110',
    page: 'add-transaction'
  },
  {
    id: 'invoice',
    label: 'Buat Invoice',
    icon: FileText,
    color: '#D4AF37',
    bgColor: '#D4AF3710',
    page: 'invoice'
  },
  {
    id: 'transactions',
    label: 'Lihat Transaksi',
    icon: Receipt,
    color: '#3B82F6',
    bgColor: '#3B82F610',
    page: 'transactions'
  },
  {
    id: 'budget',
    label: 'Cek Anggaran',
    icon: Wallet,
    color: '#8B5CF6',
    bgColor: '#8B5CF610',
    page: 'budget'
  }
]
</script>

<template>
  <div class="grid grid-cols-4 gap-4">
    <button
      v-for="action in actions"
      :key="action.id"
      @click="emit('navigate', action.page)"
      class="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-all duration-200 hover:-translate-y-1 group"
    >
      <div 
        class="w-12 h-12 rounded-xl flex items-center justify-center mb-3 mx-auto group-hover:scale-110 transition-transform"
        :style="{ backgroundColor: action.bgColor }"
      >
        <component :is="action.icon" :size="24" :style="{ color: action.color }" />
      </div>
      <p class="text-sm font-medium text-[#0F172A] text-center">{{ action.label }}</p>
    </button>
  </div>
</template>
