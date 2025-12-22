<script setup lang="ts">
import { ref, computed } from 'vue'
import { 
  Upload, 
  Link2, 
  CheckCircle2, 
  XCircle, 
  AlertCircle,
  RefreshCw,
  Download,
  Calendar,
  FileText
} from 'lucide-vue-next'
import { toast } from 'vue-sonner'
import Card from '@/components/Card.vue'
import Button from '@/components/Button.vue'
import Badge from '@/components/Badge.vue'
import Tabs from '@/components/Tabs.vue'
import { formatCurrency } from '@/utils/mockData'

const activeTab = ref('unmatched')
const selectedPeriod = ref('november-2024')

const tabs = [
  { id: 'unmatched', label: 'Belum Dicocokkan' },
  { id: 'matched', label: 'Sudah Dicocokkan' },
  { id: 'discrepancies', label: 'Selisih' }
]

interface BankTransaction {
  id: string
  date: string
  description: string
  amount: number
  type: 'credit' | 'debit'
  matched: boolean
  matchedWith?: string
}

interface BookTransaction {
  id: string
  date: string
  description: string
  amount: number
  type: 'credit' | 'debit'
  matched: boolean
  matchedWith?: string
}

const bankTransactions = ref<BankTransaction[]>([
  { id: 'BK001', date: '2024-11-01', description: 'Transfer dari PT ABC', amount: 15000000, type: 'credit', matched: true, matchedWith: 'TR001' },
  { id: 'BK002', date: '2024-11-03', description: 'Transfer gaji karyawan', amount: 85000000, type: 'debit', matched: true, matchedWith: 'TR002' },
  { id: 'BK003', date: '2024-11-05', description: 'Pembayaran sewa', amount: 25000000, type: 'debit', matched: false },
  { id: 'BK004', date: '2024-11-08', description: 'Transfer dari CV XYZ', amount: 45000000, type: 'credit', matched: true, matchedWith: 'TR004' },
  { id: 'BK005', date: '2024-11-10', description: 'Pembelian peralatan', amount: 12000000, type: 'debit', matched: false },
  { id: 'BK006', date: '2024-11-12', description: 'Biaya admin bank', amount: 50000, type: 'debit', matched: false },
  { id: 'BK007', date: '2024-11-15', description: 'Bunga deposito', amount: 250000, type: 'credit', matched: false }
])

const bookTransactions = ref<BookTransaction[]>([
  { id: 'TR001', date: '2024-11-01', description: 'Penjualan ke PT ABC', amount: 15000000, type: 'credit', matched: true, matchedWith: 'BK001' },
  { id: 'TR002', date: '2024-11-03', description: 'Pembayaran gaji', amount: 85000000, type: 'debit', matched: true, matchedWith: 'BK002' },
  { id: 'TR003', date: '2024-11-05', description: 'Bayar sewa kantor', amount: 25000000, type: 'debit', matched: false },
  { id: 'TR004', date: '2024-11-08', description: 'Terima piutang CV XYZ', amount: 45000000, type: 'credit', matched: true, matchedWith: 'BK004' },
  { id: 'TR005', date: '2024-11-10', description: 'Beli peralatan kantor', amount: 12000000, type: 'debit', matched: false }
])

const unmatchedBankTx = computed(() => bankTransactions.value.filter(tx => !tx.matched))
const unmatchedBookTx = computed(() => bookTransactions.value.filter(tx => !tx.matched))
const matchedTransactions = computed(() => bankTransactions.value.filter(tx => tx.matched))

const bankBalance = computed(() => {
  return bankTransactions.value.reduce((sum, tx) => {
    return sum + (tx.type === 'credit' ? tx.amount : -tx.amount)
  }, 425000000)
})

const bookBalance = computed(() => {
  return bookTransactions.value.reduce((sum, tx) => {
    return sum + (tx.type === 'credit' ? tx.amount : -tx.amount)
  }, 425000000)
})

const difference = computed(() => bankBalance.value - bookBalance.value)

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })
}

const handleMatch = (bankId: string, bookId: string) => {
  const bankTx = bankTransactions.value.find(tx => tx.id === bankId)
  const bookTx = bookTransactions.value.find(tx => tx.id === bookId)
  
  if (bankTx && bookTx) {
    bankTx.matched = true
    bankTx.matchedWith = bookId
    bookTx.matched = true
    bookTx.matchedWith = bankId
    toast.success('Transaksi berhasil dicocokkan')
  }
}

const handleAutoMatch = () => {
  let matchCount = 0
  
  for (const bankTx of unmatchedBankTx.value) {
    const matchingBook = unmatchedBookTx.value.find(bookTx => 
      !bookTx.matched && 
      bookTx.amount === bankTx.amount && 
      bookTx.type === bankTx.type
    )
    
    if (matchingBook) {
      bankTx.matched = true
      bankTx.matchedWith = matchingBook.id
      matchingBook.matched = true
      matchingBook.matchedWith = bankTx.id
      matchCount++
    }
  }
  
  if (matchCount > 0) {
    toast.success(`${matchCount} transaksi berhasil dicocokkan otomatis`)
  } else {
    toast.info('Tidak ada transaksi yang cocok secara otomatis')
  }
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-[#0F172A]">Rekonsiliasi Bank</h1>
        <p class="mt-1 text-[#64748B]">Cocokkan transaksi bank dengan catatan pembukuan</p>
      </div>
      <div class="flex gap-3">
        <Button variant="secondary">
          <Upload :size="18" />
          Import Statement
        </Button>
        <Button @click="handleAutoMatch">
          <Link2 :size="18" />
          Auto Match
        </Button>
      </div>
    </div>

    <!-- Summary Cards -->
    <div class="grid grid-cols-4 gap-4">
      <Card class="p-4">
        <div class="text-sm text-[#64748B] mb-1">Saldo Bank</div>
        <div class="text-xl font-bold text-[#1e3a5f]">{{ formatCurrency(bankBalance) }}</div>
      </Card>
      <Card class="p-4">
        <div class="text-sm text-[#64748B] mb-1">Saldo Buku</div>
        <div class="text-xl font-bold text-[#1e3a5f]">{{ formatCurrency(bookBalance) }}</div>
      </Card>
      <Card class="p-4">
        <div class="text-sm text-[#64748B] mb-1">Selisih</div>
        <div :class="['text-xl font-bold', difference === 0 ? 'text-[#10B981]' : 'text-[#F59E0B]']">
          {{ formatCurrency(Math.abs(difference)) }}
        </div>
      </Card>
      <Card class="p-4">
        <div class="text-sm text-[#64748B] mb-1">Belum Dicocokkan</div>
        <div class="text-xl font-bold text-[#E11D48]">
          {{ unmatchedBankTx.length + unmatchedBookTx.length }} transaksi
        </div>
      </Card>
    </div>

    <!-- Status -->
    <Card :class="difference === 0 ? 'border-[#10B981] bg-[#10B981]/5' : 'border-[#F59E0B] bg-[#F59E0B]/5'">
      <div class="flex items-center gap-4">
        <div :class="['p-3 rounded-xl', difference === 0 ? 'bg-[#10B981]/20' : 'bg-[#F59E0B]/20']">
          <CheckCircle2 v-if="difference === 0" :size="28" class="text-[#10B981]" />
          <AlertCircle v-else :size="28" class="text-[#F59E0B]" />
        </div>
        <div>
          <h3 :class="['font-semibold', difference === 0 ? 'text-[#10B981]' : 'text-[#F59E0B]']">
            {{ difference === 0 ? 'Rekonsiliasi Selesai' : 'Rekonsiliasi Belum Selesai' }}
          </h3>
          <p class="text-[#64748B]">
            {{ difference === 0 
              ? 'Saldo bank dan buku sudah seimbang' 
              : `Masih ada ${unmatchedBankTx.length + unmatchedBookTx.length} transaksi yang belum dicocokkan` 
            }}
          </p>
        </div>
      </div>
    </Card>

    <!-- Tabs -->
    <Card>
      <Tabs :tabs="tabs" :activeTab="activeTab" @change="activeTab = $event" />
      
      <div class="mt-6">
        <!-- Unmatched Transactions -->
        <div v-if="activeTab === 'unmatched'" class="grid grid-cols-2 gap-6">
          <!-- Bank Transactions -->
          <div>
            <h3 class="font-semibold text-[#0F172A] mb-4 flex items-center gap-2">
              <FileText :size="18" class="text-[#3A57E8]" />
              Transaksi Bank ({{ unmatchedBankTx.length }})
            </h3>
            <div class="space-y-3">
              <div 
                v-for="tx in unmatchedBankTx" 
                :key="tx.id"
                class="p-4 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0] hover:border-[#D4AF37] transition-colors cursor-pointer"
              >
                <div class="flex items-center justify-between mb-2">
                  <code class="text-sm font-mono bg-white px-2 py-1 rounded">{{ tx.id }}</code>
                  <Badge :variant="tx.type === 'credit' ? 'success' : 'destructive'">
                    {{ tx.type === 'credit' ? 'Masuk' : 'Keluar' }}
                  </Badge>
                </div>
                <p class="text-[#0F172A] font-medium">{{ tx.description }}</p>
                <div class="flex items-center justify-between mt-2">
                  <span class="text-sm text-[#64748B]">{{ formatDate(tx.date) }}</span>
                  <span :class="['font-semibold', tx.type === 'credit' ? 'text-[#10B981]' : 'text-[#E11D48]']">
                    {{ tx.type === 'credit' ? '+' : '-' }}{{ formatCurrency(tx.amount) }}
                  </span>
                </div>
              </div>
              <p v-if="unmatchedBankTx.length === 0" class="text-center text-[#64748B] py-8">
                Semua transaksi bank sudah dicocokkan
              </p>
            </div>
          </div>

          <!-- Book Transactions -->
          <div>
            <h3 class="font-semibold text-[#0F172A] mb-4 flex items-center gap-2">
              <FileText :size="18" class="text-[#D4AF37]" />
              Transaksi Buku ({{ unmatchedBookTx.length }})
            </h3>
            <div class="space-y-3">
              <div 
                v-for="tx in unmatchedBookTx" 
                :key="tx.id"
                class="p-4 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0] hover:border-[#3A57E8] transition-colors cursor-pointer"
              >
                <div class="flex items-center justify-between mb-2">
                  <code class="text-sm font-mono bg-white px-2 py-1 rounded">{{ tx.id }}</code>
                  <Badge :variant="tx.type === 'credit' ? 'success' : 'destructive'">
                    {{ tx.type === 'credit' ? 'Masuk' : 'Keluar' }}
                  </Badge>
                </div>
                <p class="text-[#0F172A] font-medium">{{ tx.description }}</p>
                <div class="flex items-center justify-between mt-2">
                  <span class="text-sm text-[#64748B]">{{ formatDate(tx.date) }}</span>
                  <span :class="['font-semibold', tx.type === 'credit' ? 'text-[#10B981]' : 'text-[#E11D48]']">
                    {{ tx.type === 'credit' ? '+' : '-' }}{{ formatCurrency(tx.amount) }}
                  </span>
                </div>
              </div>
              <p v-if="unmatchedBookTx.length === 0" class="text-center text-[#64748B] py-8">
                Semua transaksi buku sudah dicocokkan
              </p>
            </div>
          </div>
        </div>

        <!-- Matched Transactions -->
        <div v-if="activeTab === 'matched'">
          <div class="overflow-x-auto">
            <table class="w-full">
              <thead>
                <tr class="border-b border-[#E2E8F0]">
                  <th class="text-left py-3 px-4 text-[#64748B] font-medium">ID Bank</th>
                  <th class="text-left py-3 px-4 text-[#64748B] font-medium">ID Buku</th>
                  <th class="text-left py-3 px-4 text-[#64748B] font-medium">Tanggal</th>
                  <th class="text-left py-3 px-4 text-[#64748B] font-medium">Keterangan</th>
                  <th class="text-right py-3 px-4 text-[#64748B] font-medium">Jumlah</th>
                  <th class="text-center py-3 px-4 text-[#64748B] font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr 
                  v-for="tx in matchedTransactions" 
                  :key="tx.id"
                  class="border-b border-[#E2E8F0] hover:bg-[#F8FAFC]"
                >
                  <td class="py-3 px-4">
                    <code class="text-sm font-mono bg-[#F1F5F9] px-2 py-1 rounded">{{ tx.id }}</code>
                  </td>
                  <td class="py-3 px-4">
                    <code class="text-sm font-mono bg-[#F1F5F9] px-2 py-1 rounded">{{ tx.matchedWith }}</code>
                  </td>
                  <td class="py-3 px-4 text-[#64748B]">{{ formatDate(tx.date) }}</td>
                  <td class="py-3 px-4 text-[#0F172A]">{{ tx.description }}</td>
                  <td class="py-3 px-4 text-right font-mono">
                    <span :class="tx.type === 'credit' ? 'text-[#10B981]' : 'text-[#E11D48]'">
                      {{ tx.type === 'credit' ? '+' : '-' }}{{ formatCurrency(tx.amount) }}
                    </span>
                  </td>
                  <td class="py-3 px-4 text-center">
                    <CheckCircle2 :size="20" class="text-[#10B981] inline" />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Discrepancies -->
        <div v-if="activeTab === 'discrepancies'" class="text-center py-12">
          <AlertCircle :size="48" class="text-[#F59E0B] mx-auto mb-4" />
          <h3 class="text-[#0F172A] font-semibold mb-2">Analisis Selisih</h3>
          <p class="text-[#64748B] mb-6">
            Terdapat {{ unmatchedBankTx.length }} transaksi bank dan {{ unmatchedBookTx.length }} transaksi buku yang belum dicocokkan.
          </p>
          <Button @click="handleAutoMatch">
            <RefreshCw :size="18" />
            Jalankan Auto Match
          </Button>
        </div>
      </div>
    </Card>
  </div>
</template>
