<script setup lang="ts">
import { ref, computed } from 'vue'
import { Plus, Trash2 } from 'lucide-vue-next'
import { toast } from 'vue-sonner'
import Input from '@/components/Input.vue'
import Button from '@/components/Button.vue'

interface InvoiceItem {
  id: string
  description: string
  quantity: number
  price: number
}

const emit = defineEmits<{
  navigate: [page: string]
}>()

const clientName = ref('')
const invoiceDate = ref(new Date().toISOString().split('T')[0])
const dueDate = ref('')
const items = ref<InvoiceItem[]>([
  { id: '1', description: '', quantity: 1, price: 0 }
])

const invoiceNumber = Math.floor(Math.random() * 10000)

const addItem = () => {
  items.value.push({
    id: Date.now().toString(),
    description: '',
    quantity: 1,
    price: 0
  })
}

const removeItem = (id: string) => {
  if (items.value.length > 1) {
    items.value = items.value.filter(item => item.id !== id)
  }
}

const calculateSubtotal = computed(() => 
  items.value.reduce((sum, item) => sum + (item.quantity * item.price), 0)
)

const calculatePPN = computed(() => calculateSubtotal.value * 0.11)
const calculateTotal = computed(() => calculateSubtotal.value + calculatePPN.value)

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount)
}

const formatDate = (dateString: string) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('id-ID', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  })
}

const handleSaveInvoice = () => {
  if (!clientName.value) {
    toast.error('Nama klien harus diisi')
    return
  }
  if (!dueDate.value) {
    toast.error('Jatuh tempo harus diisi')
    return
  }
  
  const hasEmptyItems = items.value.some(item => !item.description || item.price === 0)
  if (hasEmptyItems) {
    toast.error('Mohon lengkapi semua item')
    return
  }

  toast.success('Invoice berhasil disimpan dan ditambahkan ke riwayat transaksi')
  
  // Reset form
  clientName.value = ''
  invoiceDate.value = new Date().toISOString().split('T')[0]
  dueDate.value = ''
  items.value = [{ id: '1', description: '', quantity: 1, price: 0 }]
  
  setTimeout(() => {
    emit('navigate', 'transactions')
  }, 1500)
}
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-2xl font-bold text-[#0F172A]">Form Invoice</h1>
      <p class="mt-1 text-[#64748B]">Buat invoice untuk klien Anda</p>
    </div>

    <div class="grid grid-cols-2 gap-8">
      <!-- Form Section -->
      <div class="bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
        <div class="space-y-6">
          <!-- Nama Klien -->
          <div>
            <label class="block text-slate-700 font-medium mb-2">Nama Klien</label>
            <input
              v-model="clientName"
              placeholder="PT Contoh Klien"
              class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
            />
          </div>

          <!-- Tanggal Invoice dan Jatuh Tempo -->
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-slate-700 font-medium mb-2">Tanggal Invoice</label>
              <input
                type="date"
                v-model="invoiceDate"
                class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
              />
            </div>
            <div>
              <label class="block text-slate-700 font-medium mb-2">Jatuh Tempo</label>
              <input
                type="date"
                v-model="dueDate"
                class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
              />
            </div>
          </div>

          <!-- Item List -->
          <div>
            <div class="flex items-center justify-between mb-4">
              <label class="block text-slate-700 font-medium">Item List</label>
              <button
                @click="addItem"
                class="flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors"
              >
                <Plus :size="16" />
                <span>Tambah Item</span>
              </button>
            </div>

            <div class="space-y-4">
              <div 
                v-for="item in items" 
                :key="item.id" 
                class="space-y-3 p-4 bg-slate-50 rounded-lg border border-slate-200"
              >
                <div class="flex items-center justify-between">
                  <input
                    v-model="item.description"
                    placeholder="Jasa Konsultasi Web Development"
                    class="flex-1 px-4 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    v-if="items.length > 1"
                    @click="removeItem(item.id)"
                    class="ml-3 p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 :size="18" />
                  </button>
                </div>
                
                <div class="grid grid-cols-2 gap-3">
                  <input
                    type="number"
                    min="1"
                    v-model.number="item.quantity"
                    placeholder="Qty"
                    class="w-full px-4 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="number"
                    min="0"
                    v-model.number="item.price"
                    placeholder="Harga"
                    class="w-full px-4 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>
          </div>

          <Button @click="handleSaveInvoice" class="w-full">
            Simpan Invoice
          </Button>
        </div>
      </div>

      <!-- Preview Section -->
      <div class="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-8">
        <div class="bg-white rounded-xl shadow-lg p-12 max-w-[600px] mx-auto">
          <!-- Header -->
          <div class="flex items-start justify-between mb-12">
            <div>
              <div class="flex items-center gap-3 mb-2">
                <h2 class="text-[#1e3a5f] text-xl font-bold">FINEXA</h2>
                <h2 class="text-slate-900 text-xl font-bold">INVOICE</h2>
              </div>
              <p class="text-slate-600">Financial Management</p>
            </div>
            <div class="text-right">
              <p class="text-slate-600">#{{ invoiceNumber }}</p>
            </div>
          </div>

          <!-- Client Info -->
          <div class="mb-8">
            <p class="text-slate-600 mb-2">Invoice To:</p>
            <p class="text-slate-900 font-semibold">{{ clientName || 'PT Contoh Klien' }}</p>
          </div>

          <!-- Dates -->
          <div class="grid grid-cols-2 gap-4 mb-8">
            <div>
              <p class="text-slate-600 text-sm">Tanggal Invoice:</p>
              <p class="text-slate-900 font-medium">{{ formatDate(invoiceDate) }}</p>
            </div>
            <div>
              <p class="text-slate-600 text-sm">Jatuh Tempo:</p>
              <p class="text-slate-900 font-medium">{{ formatDate(dueDate) || '-' }}</p>
            </div>
          </div>

          <!-- Items -->
          <table class="w-full mb-8">
            <thead>
              <tr class="border-b-2 border-slate-200">
                <th class="text-left py-2 text-slate-600">Deskripsi</th>
                <th class="text-center py-2 text-slate-600">Qty</th>
                <th class="text-right py-2 text-slate-600">Harga</th>
                <th class="text-right py-2 text-slate-600">Total</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in items" :key="item.id" class="border-b border-slate-100">
                <td class="py-3 text-slate-900">{{ item.description || '-' }}</td>
                <td class="py-3 text-center text-slate-600">{{ item.quantity }}</td>
                <td class="py-3 text-right text-slate-600">{{ formatCurrency(item.price) }}</td>
                <td class="py-3 text-right text-slate-900 font-medium">{{ formatCurrency(item.quantity * item.price) }}</td>
              </tr>
            </tbody>
          </table>

          <!-- Totals -->
          <div class="space-y-2 border-t border-slate-200 pt-4">
            <div class="flex justify-between">
              <span class="text-slate-600">Subtotal</span>
              <span class="text-slate-900">{{ formatCurrency(calculateSubtotal) }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-slate-600">PPN (11%)</span>
              <span class="text-slate-900">{{ formatCurrency(calculatePPN) }}</span>
            </div>
            <div class="flex justify-between pt-2 border-t border-slate-200">
              <span class="text-slate-900 font-bold text-lg">Total</span>
              <span class="text-[#1e3a5f] font-bold text-lg">{{ formatCurrency(calculateTotal) }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
