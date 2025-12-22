<script setup lang="ts">
import { 
  LayoutDashboard, 
  Receipt, 
  FileText, 
  Settings, 
  Wallet, 
  LogOut, 
  BookOpen, 
  BookMarked, 
  Scale, 
  Landmark 
} from 'lucide-vue-next'
import logo from '@/assets/918a6d3f17890697230eea89adc2b75aeadf88de.png'

interface Props {
  currentPage: string
}

const props = defineProps<Props>()
const emit = defineEmits<{
  navigate: [page: string]
  logout: []
}>()

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Riwayat Transaksi', icon: Receipt },
  { id: 'invoice', label: 'Buat Invoice', icon: FileText },
  { id: 'chart-of-accounts', label: 'Bagan Akun', icon: BookOpen },
  { id: 'general-ledger', label: 'Buku Besar', icon: BookMarked },
  { id: 'trial-balance', label: 'Neraca Saldo', icon: Scale },
  { id: 'bank-reconciliation', label: 'Rekonsiliasi Bank', icon: Landmark },
  { id: 'budget', label: 'Monitoring Anggaran', icon: Wallet },
  { id: 'reports', label: 'Laporan Keuangan', icon: FileText },
  { id: 'settings', label: 'Pengaturan', icon: Settings }
]
</script>

<template>
  <aside class="w-64 bg-gradient-to-b from-[#1e3a5f] to-[#0f1f3d] h-screen sticky top-0 flex flex-col shadow-xl">
    <div class="p-6 bg-white">
      <img :src="logo" alt="Finexa" class="w-full h-auto" />
    </div>
    
    <nav class="flex-1 p-4 space-y-1 overflow-y-auto">
      <button
        v-for="item in menuItems"
        :key="item.id"
        @click="emit('navigate', item.id)"
        :class="[
          'w-full flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200',
          currentPage === item.id
            ? 'bg-gradient-to-r from-[#D4AF37] to-[#F5B800] text-white shadow-lg font-semibold'
            : 'text-white/90 hover:bg-white/10 hover:text-white'
        ]"
      >
        <component :is="item.icon" :size="20" />
        <span class="font-medium text-sm">{{ item.label }}</span>
      </button>
    </nav>
    
    <div class="p-4 border-t border-white/10">
      <button
        @click="emit('logout')"
        class="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 bg-red-500/90 hover:bg-red-600 text-white font-semibold shadow-lg hover:shadow-xl group"
      >
        <LogOut :size="20" class="group-hover:rotate-12 transition-transform" />
        <span>Keluar dari Akun</span>
      </button>
    </div>
  </aside>
</template>
