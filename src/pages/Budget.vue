<script setup lang="ts">
import { ref } from 'vue'
import { Utensils, Car, Megaphone, ShoppingBag, Home, Smartphone, Zap, GraduationCap, AlertTriangle, Plus } from 'lucide-vue-next'
import { toast } from 'vue-sonner'
import Button from '@/components/Button.vue'
import Modal from '@/components/Modal.vue'
import Input from '@/components/Input.vue'
import Select from '@/components/Select.vue'

interface BudgetCategory {
  id: string
  name: string
  icon: string
  iconColor: string
  spent: number
  budget: number
}

const iconOptions = [
  { value: 'utensils', label: 'Makan & Minum' },
  { value: 'car', label: 'Transport' },
  { value: 'megaphone', label: 'Marketing' },
  { value: 'shopping', label: 'Belanja' },
  { value: 'home', label: 'Operasional' },
  { value: 'smartphone', label: 'Teknologi' },
  { value: 'zap', label: 'Utilitas' },
  { value: 'education', label: 'Pelatihan' }
]

const iconMap: Record<string, any> = {
  utensils: Utensils,
  car: Car,
  megaphone: Megaphone,
  shopping: ShoppingBag,
  home: Home,
  smartphone: Smartphone,
  zap: Zap,
  education: GraduationCap
}

const categories = ref<BudgetCategory[]>([
  { id: '1', name: 'Makan & Minum', icon: 'utensils', iconColor: 'bg-blue-100 text-blue-600', spent: 400000, budget: 1000000 },
  { id: '2', name: 'Transport', icon: 'car', iconColor: 'bg-blue-100 text-blue-600', spent: 850000, budget: 1000000 },
  { id: '3', name: 'Marketing & Iklan', icon: 'megaphone', iconColor: 'bg-blue-100 text-blue-600', spent: 4750000, budget: 5000000 },
  { id: '4', name: 'Belanja Operasional', icon: 'shopping', iconColor: 'bg-blue-100 text-blue-600', spent: 1200000, budget: 2000000 },
  { id: '5', name: 'Sewa Kantor', icon: 'home', iconColor: 'bg-blue-100 text-blue-600', spent: 5000000, budget: 10000000 },
  { id: '6', name: 'Utilitas & Internet', icon: 'zap', iconColor: 'bg-blue-100 text-blue-600', spent: 750000, budget: 1500000 }
])

const isModalOpen = ref(false)
const newCategory = ref({
  name: '',
  icon: 'utensils',
  budget: ''
})

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount)
}

const calculatePercentage = (spent: number, budget: number) => {
  return Math.round((spent / budget) * 100)
}

const getProgressColor = (percentage: number) => {
  if (percentage >= 90) return 'bg-red-500'
  if (percentage >= 70) return 'bg-orange-500'
  return 'bg-green-500'
}

const getWarning = (percentage: number) => {
  if (percentage >= 90) {
    return { message: 'Anggaran hampir habis!', color: 'text-red-600', bgColor: 'bg-red-50' }
  }
  if (percentage >= 70) {
    return { message: 'Perhatikan pengeluaran', color: 'text-orange-600', bgColor: 'bg-orange-50' }
  }
  return null
}

const handleAddCategory = () => {
  if (!newCategory.value.name || !newCategory.value.budget) {
    toast.error('Mohon lengkapi semua field')
    return
  }

  categories.value.push({
    id: Date.now().toString(),
    name: newCategory.value.name,
    icon: newCategory.value.icon,
    iconColor: 'bg-blue-100 text-blue-600',
    spent: 0,
    budget: parseInt(newCategory.value.budget)
  })

  isModalOpen.value = false
  newCategory.value = { name: '', icon: 'utensils', budget: '' }
  toast.success('Kategori berhasil ditambahkan')
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-[#0F172A]">Monitoring Anggaran</h1>
        <p class="mt-1 text-[#64748B]">Pantau pengeluaran berdasarkan kategori anggaran</p>
      </div>
      <Button @click="isModalOpen = true">
        <Plus :size="20" />
        Tambah Kategori
      </Button>
    </div>

    <div class="grid grid-cols-2 gap-6">
      <div 
        v-for="category in categories" 
        :key="category.id" 
        class="bg-white rounded-2xl p-6 shadow-sm border border-slate-200"
      >
        <div class="flex items-center gap-4 mb-6">
          <div :class="['w-12 h-12 rounded-xl flex items-center justify-center', category.iconColor]">
            <component :is="iconMap[category.icon] || ShoppingBag" :size="24" />
          </div>
          <h3 class="text-slate-900 font-semibold">{{ category.name }}</h3>
        </div>

        <div class="space-y-3">
          <div class="flex items-center justify-between">
            <span class="text-slate-600">Terpakai</span>
            <span class="text-slate-900 font-medium">{{ calculatePercentage(category.spent, category.budget) }}%</span>
          </div>

          <p class="text-slate-900 font-semibold">
            {{ formatCurrency(category.spent) }} / {{ formatCurrency(category.budget) }}
          </p>

          <div class="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
            <div
              :class="['h-full rounded-full transition-all duration-300', getProgressColor(calculatePercentage(category.spent, category.budget))]"
              :style="{ width: `${Math.min(calculatePercentage(category.spent, category.budget), 100)}%` }"
            />
          </div>

          <div 
            v-if="getWarning(calculatePercentage(category.spent, category.budget))"
            :class="['flex items-center gap-2 rounded-lg p-3 mt-3', getWarning(calculatePercentage(category.spent, category.budget))?.bgColor]"
          >
            <AlertTriangle :size="18" :class="getWarning(calculatePercentage(category.spent, category.budget))?.color" />
            <span :class="getWarning(calculatePercentage(category.spent, category.budget))?.color">
              {{ getWarning(calculatePercentage(category.spent, category.budget))?.message }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Add Category Modal -->
    <Modal :isOpen="isModalOpen" title="Tambah Kategori Anggaran" @close="isModalOpen = false">
      <div class="space-y-4">
        <Input
          v-model="newCategory.name"
          label="Nama Kategori"
          placeholder="Contoh: Pelatihan Karyawan"
        />

        <Select
          v-model="newCategory.icon"
          label="Icon Kategori"
          :options="iconOptions"
        />

        <Input
          v-model="newCategory.budget"
          label="Anggaran (Rp)"
          type="number"
          placeholder="5000000"
        />
      </div>

      <template #footer>
        <Button variant="ghost" @click="isModalOpen = false">Batal</Button>
        <Button @click="handleAddCategory">Simpan</Button>
      </template>
    </Modal>
  </div>
</template>
