<script setup lang="ts">
import { ref, computed } from 'vue'
import { Search, Filter, Download, ChevronDown } from 'lucide-vue-next'
import Card from '@/components/Card.vue'
import Button from '@/components/Button.vue'
import { chartOfAccounts } from '@/utils/accountingData'
import { formatCurrency } from '@/utils/mockData'

const searchTerm = ref('')
const selectedPeriod = ref('november-2024')
const isFilterOpen = ref(false)

const periods = [
  { value: 'november-2024', label: 'November 2024' },
  { value: 'oktober-2024', label: 'Oktober 2024' },
  { value: 'september-2024', label: 'September 2024' }
]

// Mock journal entries for General Ledger
const journalEntries = ref([
  {
    id: '1',
    date: '2024-11-01',
    description: 'Penjualan produk ke PT ABC',
    accountCode: '1101',
    accountName: 'Kas',
    debit: 15000000,
    credit: 0,
    balance: 425000000
  },
  {
    id: '2',
    date: '2024-11-01',
    description: 'Penjualan produk ke PT ABC',
    accountCode: '4101',
    accountName: 'Pendapatan Penjualan',
    debit: 0,
    credit: 15000000,
    balance: 245500000
  },
  {
    id: '3',
    date: '2024-11-03',
    description: 'Pembayaran gaji karyawan',
    accountCode: '1101',
    accountName: 'Kas',
    debit: 0,
    credit: 85000000,
    balance: 340000000
  },
  {
    id: '4',
    date: '2024-11-03',
    description: 'Pembayaran gaji karyawan',
    accountCode: '5101',
    accountName: 'Beban Gaji',
    debit: 85000000,
    credit: 0,
    balance: 85000000
  },
  {
    id: '5',
    date: '2024-11-05',
    description: 'Pembayaran sewa kantor',
    accountCode: '1101',
    accountName: 'Kas',
    debit: 0,
    credit: 25000000,
    balance: 315000000
  },
  {
    id: '6',
    date: '2024-11-05',
    description: 'Pembayaran sewa kantor',
    accountCode: '5102',
    accountName: 'Beban Sewa',
    debit: 25000000,
    credit: 0,
    balance: 25000000
  },
  {
    id: '7',
    date: '2024-11-08',
    description: 'Penerimaan piutang dari CV XYZ',
    accountCode: '1101',
    accountName: 'Kas',
    debit: 45000000,
    credit: 0,
    balance: 360000000
  },
  {
    id: '8',
    date: '2024-11-08',
    description: 'Penerimaan piutang dari CV XYZ',
    accountCode: '1102',
    accountName: 'Piutang Usaha',
    debit: 0,
    credit: 45000000,
    balance: 33500000
  },
  {
    id: '9',
    date: '2024-11-10',
    description: 'Pembelian peralatan kantor',
    accountCode: '1101',
    accountName: 'Kas',
    debit: 0,
    credit: 12000000,
    balance: 348000000
  },
  {
    id: '10',
    date: '2024-11-10',
    description: 'Pembelian peralatan kantor',
    accountCode: '1201',
    accountName: 'Peralatan Kantor',
    debit: 12000000,
    credit: 0,
    balance: 92000000
  }
])

const filteredEntries = computed(() => {
  if (!searchTerm.value) return journalEntries.value
  const search = searchTerm.value.toLowerCase()
  return journalEntries.value.filter(entry =>
    entry.description.toLowerCase().includes(search) ||
    entry.accountCode.includes(search) ||
    entry.accountName.toLowerCase().includes(search)
  )
})

const totalDebit = computed(() => 
  filteredEntries.value.reduce((sum, e) => sum + e.debit, 0)
)

const totalCredit = computed(() => 
  filteredEntries.value.reduce((sum, e) => sum + e.credit, 0)
)

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-[#0F172A]">Buku Besar (General Ledger)</h1>
        <p class="mt-1 text-[#64748B]">Catatan detail transaksi per akun</p>
      </div>
      <Button>
        <Download :size="18" />
        Ekspor
      </Button>
    </div>

    <!-- Summary Cards -->
    <div class="grid grid-cols-3 gap-4">
      <Card class="p-4">
        <div class="text-sm text-[#64748B] mb-1">Total Debit</div>
        <div class="text-xl font-bold text-[#10B981]">{{ formatCurrency(totalDebit) }}</div>
      </Card>
      <Card class="p-4">
        <div class="text-sm text-[#64748B] mb-1">Total Kredit</div>
        <div class="text-xl font-bold text-[#E11D48]">{{ formatCurrency(totalCredit) }}</div>
      </Card>
      <Card class="p-4">
        <div class="text-sm text-[#64748B] mb-1">Selisih</div>
        <div :class="['text-xl font-bold', totalDebit === totalCredit ? 'text-[#3A57E8]' : 'text-[#F59E0B]']">
          {{ formatCurrency(Math.abs(totalDebit - totalCredit)) }}
          <span v-if="totalDebit === totalCredit" class="text-sm font-normal ml-2">(Seimbang)</span>
        </div>
      </Card>
    </div>

    <!-- Filters -->
    <Card>
      <div class="flex gap-4 items-center">
        <div class="flex-1 relative">
          <Search class="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" :size="20" />
          <input
            v-model="searchTerm"
            placeholder="Cari transaksi, kode akun, atau nama akun..."
            class="w-full pl-10 pr-4 py-2 border border-[#E2E8F0] rounded-xl focus:ring-2 focus:ring-[#D4AF37] focus:border-[#1e3a5f] outline-none"
          />
        </div>
        
        <div class="relative">
          <button
            @click="isFilterOpen = !isFilterOpen"
            class="flex items-center gap-2 px-4 py-2 border border-[#E2E8F0] rounded-xl hover:bg-[#F8FAFC] transition-colors"
          >
            <Filter :size="18" class="text-[#64748B]" />
            <span>{{ periods.find(p => p.value === selectedPeriod)?.label }}</span>
            <ChevronDown :size="16" class="text-[#64748B]" />
          </button>
          
          <div
            v-if="isFilterOpen"
            class="absolute right-0 top-full mt-2 bg-white rounded-xl shadow-lg border border-[#E2E8F0] py-2 z-10 min-w-[180px]"
          >
            <button
              v-for="period in periods"
              :key="period.value"
              @click="selectedPeriod = period.value; isFilterOpen = false"
              :class="[
                'w-full px-4 py-2 text-left hover:bg-[#F8FAFC] transition-colors',
                selectedPeriod === period.value ? 'bg-[#F8FAFC] text-[#D4AF37]' : 'text-[#0F172A]'
              ]"
            >
              {{ period.label }}
            </button>
          </div>
        </div>
      </div>
    </Card>

    <!-- Ledger Table -->
    <Card>
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b-2 border-[#E2E8F0]">
              <th class="text-left py-4 px-4 text-[#64748B] font-medium">Tanggal</th>
              <th class="text-left py-4 px-4 text-[#64748B] font-medium">Kode</th>
              <th class="text-left py-4 px-4 text-[#64748B] font-medium">Akun</th>
              <th class="text-left py-4 px-4 text-[#64748B] font-medium">Keterangan</th>
              <th class="text-right py-4 px-4 text-[#64748B] font-medium">Debit</th>
              <th class="text-right py-4 px-4 text-[#64748B] font-medium">Kredit</th>
              <th class="text-right py-4 px-4 text-[#64748B] font-medium">Saldo</th>
            </tr>
          </thead>
          <tbody>
            <tr 
              v-for="entry in filteredEntries" 
              :key="entry.id"
              class="border-b border-[#E2E8F0] hover:bg-[#F8FAFC] transition-colors"
            >
              <td class="py-3 px-4 text-[#64748B]">{{ formatDate(entry.date) }}</td>
              <td class="py-3 px-4">
                <code class="text-sm font-mono bg-[#F1F5F9] px-2 py-1 rounded">{{ entry.accountCode }}</code>
              </td>
              <td class="py-3 px-4 text-[#0F172A] font-medium">{{ entry.accountName }}</td>
              <td class="py-3 px-4 text-[#64748B]">{{ entry.description }}</td>
              <td class="py-3 px-4 text-right font-mono">
                <span v-if="entry.debit > 0" class="text-[#10B981]">{{ formatCurrency(entry.debit) }}</span>
                <span v-else class="text-[#94A3B8]">-</span>
              </td>
              <td class="py-3 px-4 text-right font-mono">
                <span v-if="entry.credit > 0" class="text-[#E11D48]">{{ formatCurrency(entry.credit) }}</span>
                <span v-else class="text-[#94A3B8]">-</span>
              </td>
              <td class="py-3 px-4 text-right font-mono font-medium text-[#0F172A]">
                {{ formatCurrency(entry.balance) }}
              </td>
            </tr>
          </tbody>
          <tfoot>
            <tr class="bg-[#F8FAFC] font-semibold">
              <td colspan="4" class="py-4 px-4 text-[#0F172A]">Total</td>
              <td class="py-4 px-4 text-right font-mono text-[#10B981]">{{ formatCurrency(totalDebit) }}</td>
              <td class="py-4 px-4 text-right font-mono text-[#E11D48]">{{ formatCurrency(totalCredit) }}</td>
              <td class="py-4 px-4"></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </Card>
  </div>
</template>
