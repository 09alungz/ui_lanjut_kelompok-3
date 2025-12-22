<script setup lang="ts">
import { ref, computed } from 'vue'
import { Search, Filter, Download, MoreVertical, Edit, Trash2, Eye, ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { toast } from 'vue-sonner'
import Card from '@/components/Card.vue'
import Button from '@/components/Button.vue'
import Badge from '@/components/Badge.vue'
import EmptyState from '@/components/EmptyState.vue'
import { mockTransactions, formatCurrency, getCategoryLabel, getDepartmentLabel, type Transaction } from '@/utils/mockData'
import { exportToExcel, formatTransactionsForExport } from '@/utils/exportUtils'

interface Props {
  selectedCompany: string
}

const props = defineProps<Props>()

const ITEMS_PER_PAGE = 10

const searchQuery = ref('')
const categoryFilter = ref('all')
const statusFilter = ref('all')
const currentPage = ref(1)
const sortField = ref<keyof Transaction>('date')
const sortDirection = ref<'asc' | 'desc'>('desc')
const contextMenu = ref<string | null>(null)

// Filter transactions
const filteredTransactions = computed(() => {
  let result = mockTransactions.filter(t => t.company === props.selectedCompany)
  
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(t => 
      t.description.toLowerCase().includes(query) ||
      t.id.toLowerCase().includes(query)
    )
  }
  
  if (categoryFilter.value !== 'all') {
    result = result.filter(t => t.category === categoryFilter.value)
  }
  
  if (statusFilter.value !== 'all') {
    result = result.filter(t => t.status === statusFilter.value)
  }

  // Sort
  result.sort((a, b) => {
    const aVal = a[sortField.value]
    const bVal = b[sortField.value]
    if (sortDirection.value === 'asc') {
      return aVal > bVal ? 1 : -1
    }
    return aVal < bVal ? 1 : -1
  })

  return result
})

const totalPages = computed(() => Math.ceil(filteredTransactions.value.length / ITEMS_PER_PAGE))
const startIndex = computed(() => (currentPage.value - 1) * ITEMS_PER_PAGE)
const paginatedTransactions = computed(() => 
  filteredTransactions.value.slice(startIndex.value, startIndex.value + ITEMS_PER_PAGE)
)

const handleSort = (field: keyof Transaction) => {
  if (sortField.value === field) {
    sortDirection.value = sortDirection.value === 'asc' ? 'desc' : 'asc'
  } else {
    sortField.value = field
    sortDirection.value = 'desc'
  }
}

const getStatusVariant = (status: string): 'success' | 'warning' | 'danger' => {
  const variants: Record<string, 'success' | 'warning' | 'danger'> = {
    approved: 'success',
    pending: 'warning',
    rejected: 'danger'
  }
  return variants[status] || 'neutral'
}

const getStatusLabel = (status: string): string => {
  const labels: Record<string, string> = {
    approved: 'Disetujui',
    pending: 'Tertunda',
    rejected: 'Ditolak'
  }
  return labels[status] || status
}

const handleExport = () => {
  const dataToExport = formatTransactionsForExport(filteredTransactions.value)
  exportToExcel(dataToExport, `Transaksi_${props.selectedCompany}_${new Date().toLocaleDateString('id-ID')}`, 'Transaksi')
  toast.success('Data berhasil diekspor ke Excel')
}

const clearFilters = () => {
  categoryFilter.value = 'all'
  statusFilter.value = 'all'
  searchQuery.value = ''
}

const hasActiveFilters = computed(() => 
  categoryFilter.value !== 'all' || statusFilter.value !== 'all' || searchQuery.value
)
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-[#0F172A]">Riwayat Transaksi</h1>
        <p class="mt-1 text-[#64748B]">Kelola dan tinjau semua transaksi keuangan</p>
      </div>
      <Button @click="handleExport">
        <Download :size="18" />
        Ekspor ke Excel
      </Button>
    </div>

    <!-- Filters -->
    <div class="bg-gradient-to-br from-[#1e3a5f] to-[#0f1f3d] rounded-xl p-6 shadow-[0_4px_16px_rgba(0,0,0,0.12)]">
      <div class="flex items-center gap-4">
        <div class="flex-1">
          <div class="relative">
            <Search class="absolute left-3 top-1/2 -translate-y-1/2 text-white/50" :size="18" />
            <input
              type="text"
              placeholder="Cari transaksi berdasarkan ID atau deskripsi..."
              v-model="searchQuery"
              class="w-full pl-10 px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/50 outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent"
            />
          </div>
        </div>
        
        <select
          v-model="categoryFilter"
          class="px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl outline-none focus:ring-2 focus:ring-[#D4AF37] text-white"
        >
          <option value="all">Semua Kategori</option>
          <option value="penjualan">Penjualan</option>
          <option value="operasional">Operasional</option>
          <option value="gaji">Gaji</option>
          <option value="pajak">Pajak</option>
          <option value="pembelian">Pembelian</option>
        </select>
        
        <select
          v-model="statusFilter"
          class="px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl outline-none focus:ring-2 focus:ring-[#D4AF37] text-white"
        >
          <option value="all">Semua Status</option>
          <option value="approved">Disetujui</option>
          <option value="pending">Tertunda</option>
          <option value="rejected">Ditolak</option>
        </select>
      </div>

      <!-- Active Filters -->
      <div v-if="hasActiveFilters" class="flex items-center gap-2 mt-4 pt-4 border-t border-white/20">
        <Filter :size="16" class="text-white/70" />
        <span class="text-sm text-white/70">Filter aktif:</span>
        <Badge v-if="categoryFilter !== 'all'" variant="primary">{{ getCategoryLabel(categoryFilter) }}</Badge>
        <Badge v-if="statusFilter !== 'all'" variant="primary">{{ getStatusLabel(statusFilter) }}</Badge>
        <Badge v-if="searchQuery" variant="primary">"{{ searchQuery }}"</Badge>
        <button
          @click="clearFilters"
          class="ml-2 text-sm text-[#D4AF37] hover:underline"
        >
          Hapus semua filter
        </button>
      </div>
    </div>

    <!-- Table -->
    <Card>
      <EmptyState
        v-if="paginatedTransactions.length === 0"
        type="search"
        title="Tidak ada transaksi ditemukan"
        description="Coba ubah kriteria pencarian atau filter Anda"
      />
      
      <template v-else>
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="border-b border-[#E2E8F0]">
                <th 
                  class="text-left py-3 px-4 text-sm font-semibold text-[#0F172A] cursor-pointer hover:bg-[#F8FAFC]" 
                  @click="handleSort('id')"
                >
                  ID Transaksi {{ sortField === 'id' ? (sortDirection === 'asc' ? '↑' : '↓') : '' }}
                </th>
                <th 
                  class="text-left py-3 px-4 text-sm font-semibold text-[#0F172A] cursor-pointer hover:bg-[#F8FAFC]" 
                  @click="handleSort('date')"
                >
                  Tanggal {{ sortField === 'date' ? (sortDirection === 'asc' ? '↑' : '↓') : '' }}
                </th>
                <th class="text-left py-3 px-4 text-sm font-semibold text-[#0F172A]">Deskripsi</th>
                <th class="text-left py-3 px-4 text-sm font-semibold text-[#0F172A]">Kategori</th>
                <th class="text-left py-3 px-4 text-sm font-semibold text-[#0F172A]">Departemen</th>
                <th 
                  class="text-right py-3 px-4 text-sm font-semibold text-[#0F172A] cursor-pointer hover:bg-[#F8FAFC]" 
                  @click="handleSort('amount')"
                >
                  Nominal {{ sortField === 'amount' ? (sortDirection === 'asc' ? '↑' : '↓') : '' }}
                </th>
                <th class="text-center py-3 px-4 text-sm font-semibold text-[#0F172A]">Status</th>
                <th class="text-center py-3 px-4 text-sm font-semibold text-[#0F172A]">Aksi</th>
              </tr>
            </thead>
            <tbody>
              <tr 
                v-for="trx in paginatedTransactions" 
                :key="trx.id" 
                class="border-b border-[#E2E8F0] hover:bg-[#F8FAFC] transition-colors"
              >
                <td class="py-4 px-4">
                  <span class="font-medium text-[#3A57E8]">{{ trx.id }}</span>
                </td>
                <td class="py-4 px-4 text-[#64748B]">{{ trx.date }}</td>
                <td class="py-4 px-4">
                  <p class="font-medium text-[#0F172A]">{{ trx.description }}</p>
                  <p class="text-sm text-[#64748B]">Oleh: {{ trx.createdBy }}</p>
                </td>
                <td class="py-4 px-4">
                  <Badge variant="neutral">{{ getCategoryLabel(trx.category) }}</Badge>
                </td>
                <td class="py-4 px-4 text-[#64748B]">{{ getDepartmentLabel(trx.department) }}</td>
                <td class="py-4 px-4 text-right">
                  <span :class="['font-semibold', trx.type === 'income' ? 'text-[#10B981]' : 'text-[#E11D48]']">
                    {{ trx.type === 'income' ? '+' : '-' }}{{ formatCurrency(trx.amount) }}
                  </span>
                </td>
                <td class="py-4 px-4 text-center">
                  <Badge :variant="getStatusVariant(trx.status)">{{ getStatusLabel(trx.status) }}</Badge>
                </td>
                <td class="py-4 px-4 text-center relative">
                  <button
                    @click="contextMenu = contextMenu === trx.id ? null : trx.id"
                    class="p-2 hover:bg-[#E2E8F0] rounded-lg transition-colors"
                  >
                    <MoreVertical :size="18" class="text-[#64748B]" />
                  </button>
                  
                  <template v-if="contextMenu === trx.id">
                    <div class="fixed inset-0 z-10" @click="contextMenu = null" />
                    <div class="absolute right-0 top-full mt-1 bg-white rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.16)] py-2 z-20 min-w-[160px]">
                      <button class="w-full px-4 py-2 text-left hover:bg-[#F1F5F9] flex items-center gap-2 text-[#0F172A]">
                        <Eye :size="16" />
                        Lihat Detail
                      </button>
                      <button class="w-full px-4 py-2 text-left hover:bg-[#F1F5F9] flex items-center gap-2 text-[#0F172A]">
                        <Edit :size="16" />
                        Edit
                      </button>
                      <button class="w-full px-4 py-2 text-left hover:bg-[#F1F5F9] flex items-center gap-2 text-[#E11D48]">
                        <Trash2 :size="16" />
                        Hapus
                      </button>
                    </div>
                  </template>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Pagination -->
        <div class="flex items-center justify-between mt-6 pt-6 border-t border-[#E2E8F0]">
          <p class="text-sm text-[#64748B]">
            Menampilkan {{ startIndex + 1 }}-{{ Math.min(startIndex + ITEMS_PER_PAGE, filteredTransactions.length) }} dari {{ filteredTransactions.length }} transaksi
          </p>
          <div class="flex items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              :disabled="currentPage === 1"
              @click="currentPage = Math.max(1, currentPage - 1)"
            >
              <ChevronLeft :size="16" />
              Sebelumnya
            </Button>
            
            <div class="flex gap-1">
              <button
                v-for="page in Math.min(5, totalPages)"
                :key="page"
                @click="currentPage = page"
                :class="[
                  'w-8 h-8 rounded-lg transition-colors',
                  currentPage === page
                    ? 'bg-[#3A57E8] text-white'
                    : 'hover:bg-[#F1F5F9] text-[#64748B]'
                ]"
              >
                {{ page }}
              </button>
            </div>
            
            <Button
              variant="secondary"
              size="sm"
              :disabled="currentPage === totalPages"
              @click="currentPage = Math.min(totalPages, currentPage + 1)"
            >
              Selanjutnya
              <ChevronRight :size="16" />
            </Button>
          </div>
        </div>
      </template>
    </Card>
  </div>
</template>
