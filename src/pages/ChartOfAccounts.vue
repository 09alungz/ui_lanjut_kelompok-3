<script setup lang="ts">
import { ref, computed } from 'vue'
import { Plus, Search, Edit2, Trash2, CheckCircle, XCircle } from 'lucide-vue-next'
import { toast } from 'vue-sonner'
import Card from '@/components/Card.vue'
import Button from '@/components/Button.vue'
import Input from '@/components/Input.vue'
import Modal from '@/components/Modal.vue'
import { chartOfAccounts, type Account } from '@/utils/accountingData'
import { formatCurrency } from '@/utils/mockData'

const searchTerm = ref('')
const selectedCategory = ref('all')
const isAddModalOpen = ref(false)
const accounts = ref([...chartOfAccounts])

const categories = ['all', 'Aset', 'Liabilitas', 'Ekuitas', 'Pendapatan', 'Beban']

const filteredAccounts = computed(() => {
  return accounts.value.filter(account => {
    const matchesSearch = account.name.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
                         account.code.includes(searchTerm.value)
    const matchesCategory = selectedCategory.value === 'all' || account.category === selectedCategory.value
    return matchesSearch && matchesCategory
  })
})

const getCategoryColor = (category: string) => {
  const colors: Record<string, string> = {
    'Aset': '#1e3a5f',
    'Liabilitas': '#0f1f3d',
    'Ekuitas': '#D4AF37',
    'Pendapatan': '#2c5282',
    'Beban': '#B8941F'
  }
  return colors[category] || '#64748B'
}

const handleToggleStatus = (code: string) => {
  accounts.value = accounts.value.map(acc => 
    acc.code === code ? { ...acc, isActive: !acc.isActive } : acc
  )
  toast.success('Status akun berhasil diubah')
}

const getCategorySummary = (category: string) => {
  return accounts.value
    .filter(a => a.category === category && a.code.length === 4)
    .reduce((sum, a) => sum + Math.abs(a.balance), 0)
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-[#0F172A]">Bagan Akun (Chart of Accounts)</h1>
        <p class="mt-1 text-[#64748B]">Daftar akun untuk pencatatan transaksi keuangan</p>
      </div>
      <Button @click="isAddModalOpen = true">
        <Plus :size="20" />
        Tambah Akun
      </Button>
    </div>

    <!-- Summary Cards -->
    <div class="grid grid-cols-5 gap-4">
      <Card 
        v-for="category in categories.filter(c => c !== 'all')" 
        :key="category" 
        class="p-4"
      >
        <div class="flex items-center gap-3 mb-2">
          <div 
            class="w-3 h-3 rounded-full" 
            :style="{ backgroundColor: getCategoryColor(category) }"
          />
          <span class="text-sm text-[#64748B]">{{ category }}</span>
        </div>
        <h3 class="text-[#0F172A] font-bold">{{ formatCurrency(getCategorySummary(category)) }}</h3>
      </Card>
    </div>

    <!-- Filters -->
    <Card>
      <div class="flex gap-4 items-center">
        <div class="flex-1 relative">
          <Search class="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" :size="20" />
          <input
            v-model="searchTerm"
            placeholder="Cari kode atau nama akun..."
            class="w-full pl-10 px-4 py-2 border border-[#E2E8F0] rounded-xl focus:ring-2 focus:ring-[#D4AF37] focus:border-[#1e3a5f] outline-none"
          />
        </div>
        <div class="flex gap-2">
          <button
            v-for="cat in categories"
            :key="cat"
            @click="selectedCategory = cat"
            :class="[
              'px-4 py-2 rounded-lg transition-all',
              selectedCategory === cat
                ? 'bg-gradient-to-r from-[#D4AF37] to-[#F5B800] text-white'
                : 'bg-[#F8FAFC] text-[#64748B] hover:bg-[#E2E8F0]'
            ]"
          >
            {{ cat === 'all' ? 'Semua' : cat }}
          </button>
        </div>
      </div>
    </Card>

    <!-- Accounts Table -->
    <Card>
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-[#E2E8F0]">
              <th class="text-left py-4 px-4">Kode Akun</th>
              <th class="text-left py-4 px-4">Nama Akun</th>
              <th class="text-left py-4 px-4">Kategori</th>
              <th class="text-left py-4 px-4">Tipe</th>
              <th class="text-right py-4 px-4">Saldo</th>
              <th class="text-center py-4 px-4">Status</th>
              <th class="text-center py-4 px-4">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr 
              v-for="account in filteredAccounts" 
              :key="account.code"
              :class="[
                'border-b border-[#E2E8F0] hover:bg-[#F8FAFC] transition-colors',
                !account.parent ? 'bg-[#F8FAFC] font-semibold' : ''
              ]"
            >
              <td class="py-3 px-4">
                <code class="text-sm font-mono bg-[#F1F5F9] px-2 py-1 rounded">{{ account.code }}</code>
              </td>
              <td class="py-3 px-4" :style="{ paddingLeft: account.parent ? '40px' : '16px' }">
                <span :class="!account.parent ? 'font-semibold' : ''">{{ account.name }}</span>
              </td>
              <td class="py-3 px-4">
                <span 
                  class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm"
                  :style="{ 
                    backgroundColor: `${getCategoryColor(account.category)}15`,
                    color: getCategoryColor(account.category)
                  }"
                >
                  <div 
                    class="w-2 h-2 rounded-full" 
                    :style="{ backgroundColor: getCategoryColor(account.category) }"
                  />
                  {{ account.category }}
                </span>
              </td>
              <td class="py-3 px-4">
                <span :class="['text-sm', account.type === 'Debit' ? 'text-[#10B981]' : 'text-[#E11D48]']">
                  {{ account.type }}
                </span>
              </td>
              <td class="py-3 px-4 text-right font-mono">
                <span v-if="account.balance !== 0" :class="account.balance > 0 ? 'text-[#0F172A]' : 'text-[#E11D48]'">
                  {{ formatCurrency(Math.abs(account.balance)) }}
                </span>
                <span v-else class="text-[#94A3B8]">-</span>
              </td>
              <td class="py-3 px-4 text-center">
                <button @click="handleToggleStatus(account.code)" class="inline-flex items-center gap-1">
                  <CheckCircle v-if="account.isActive" :size="18" class="text-[#10B981]" />
                  <XCircle v-else :size="18" class="text-[#94A3B8]" />
                </button>
              </td>
              <td class="py-3 px-4">
                <div class="flex items-center justify-center gap-2">
                  <button 
                    class="p-2 hover:bg-[#E2E8F0] rounded-lg transition-colors"
                    @click="toast.info('Fitur edit akan segera hadir')"
                  >
                    <Edit2 :size="16" class="text-[#64748B]" />
                  </button>
                  <button 
                    v-if="account.parent"
                    class="p-2 hover:bg-red-50 rounded-lg transition-colors"
                    @click="toast.info('Fitur hapus akan segera hadir')"
                  >
                    <Trash2 :size="16" class="text-[#E11D48]" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </Card>

    <!-- Add Modal -->
    <Modal :isOpen="isAddModalOpen" title="Tambah Akun Baru" @close="isAddModalOpen = false">
      <p class="text-[#64748B]">Fitur tambah akun akan segera hadir</p>
      <template #footer>
        <Button variant="ghost" @click="isAddModalOpen = false">Tutup</Button>
      </template>
    </Modal>
  </div>
</template>
