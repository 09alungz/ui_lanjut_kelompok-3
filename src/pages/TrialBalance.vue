<script setup lang="ts">
import { ref, computed } from 'vue'
import { Download, CheckCircle, AlertCircle, RefreshCw } from 'lucide-vue-next'
import Card from '@/components/Card.vue'
import Button from '@/components/Button.vue'
import { chartOfAccounts } from '@/utils/accountingData'
import { formatCurrency } from '@/utils/mockData'

const selectedPeriod = ref('november-2024')

interface TrialBalanceItem {
  code: string
  name: string
  category: string
  debit: number
  credit: number
}

// Generate trial balance from chart of accounts
const trialBalanceData = computed<TrialBalanceItem[]>(() => {
  return chartOfAccounts
    .filter(account => account.balance !== 0 && account.code.length === 4)
    .map(account => ({
      code: account.code,
      name: account.name,
      category: account.category,
      debit: account.type === 'Debit' ? Math.abs(account.balance) : 0,
      credit: account.type === 'Kredit' ? Math.abs(account.balance) : 0
    }))
})

const totalDebit = computed(() => 
  trialBalanceData.value.reduce((sum, item) => sum + item.debit, 0)
)

const totalCredit = computed(() => 
  trialBalanceData.value.reduce((sum, item) => sum + item.credit, 0)
)

const isBalanced = computed(() => Math.abs(totalDebit.value - totalCredit.value) < 1)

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

const groupedByCategory = computed(() => {
  const groups: Record<string, TrialBalanceItem[]> = {}
  for (const item of trialBalanceData.value) {
    if (!groups[item.category]) {
      groups[item.category] = []
    }
    groups[item.category].push(item)
  }
  return groups
})
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-[#0F172A]">Neraca Saldo (Trial Balance)</h1>
        <p class="mt-1 text-[#64748B]">Periode: November 2024</p>
      </div>
      <div class="flex gap-3">
        <Button variant="secondary">
          <RefreshCw :size="18" />
          Refresh
        </Button>
        <Button>
          <Download :size="18" />
          Ekspor
        </Button>
      </div>
    </div>

    <!-- Status Card -->
    <Card :class="isBalanced ? 'border-[#10B981] bg-[#10B981]/5' : 'border-[#F59E0B] bg-[#F59E0B]/5'">
      <div class="flex items-center gap-4">
        <div :class="['p-3 rounded-xl', isBalanced ? 'bg-[#10B981]/20' : 'bg-[#F59E0B]/20']">
          <CheckCircle v-if="isBalanced" :size="28" class="text-[#10B981]" />
          <AlertCircle v-else :size="28" class="text-[#F59E0B]" />
        </div>
        <div>
          <h3 :class="['font-semibold', isBalanced ? 'text-[#10B981]' : 'text-[#F59E0B]']">
            {{ isBalanced ? 'Neraca Saldo Seimbang' : 'Neraca Saldo Tidak Seimbang' }}
          </h3>
          <p class="text-[#64748B]">
            {{ isBalanced 
              ? 'Total debit dan kredit sudah sama' 
              : `Selisih: ${formatCurrency(Math.abs(totalDebit - totalCredit))}` 
            }}
          </p>
        </div>
      </div>
    </Card>

    <!-- Summary -->
    <div class="grid grid-cols-2 gap-6">
      <Card class="p-6 bg-gradient-to-br from-[#10B981]/10 to-[#10B981]/5">
        <div class="text-sm text-[#64748B] mb-2">Total Debit</div>
        <div class="text-2xl font-bold text-[#10B981]">{{ formatCurrency(totalDebit) }}</div>
      </Card>
      <Card class="p-6 bg-gradient-to-br from-[#E11D48]/10 to-[#E11D48]/5">
        <div class="text-sm text-[#64748B] mb-2">Total Kredit</div>
        <div class="text-2xl font-bold text-[#E11D48]">{{ formatCurrency(totalCredit) }}</div>
      </Card>
    </div>

    <!-- Trial Balance Table -->
    <Card>
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b-2 border-[#E2E8F0]">
              <th class="text-left py-4 px-4 text-[#64748B] font-medium">Kode</th>
              <th class="text-left py-4 px-4 text-[#64748B] font-medium">Nama Akun</th>
              <th class="text-left py-4 px-4 text-[#64748B] font-medium">Kategori</th>
              <th class="text-right py-4 px-4 text-[#64748B] font-medium">Debit</th>
              <th class="text-right py-4 px-4 text-[#64748B] font-medium">Kredit</th>
            </tr>
          </thead>
          <tbody>
            <template v-for="(items, category) in groupedByCategory" :key="category">
              <!-- Category Header -->
              <tr class="bg-[#F8FAFC]">
                <td colspan="5" class="py-3 px-4 font-semibold text-[#0F172A]">
                  <div class="flex items-center gap-2">
                    <div 
                      class="w-3 h-3 rounded-full" 
                      :style="{ backgroundColor: getCategoryColor(category as string) }"
                    />
                    {{ category }}
                  </div>
                </td>
              </tr>
              <!-- Category Items -->
              <tr 
                v-for="item in items" 
                :key="item.code"
                class="border-b border-[#E2E8F0] hover:bg-[#F8FAFC] transition-colors"
              >
                <td class="py-3 px-4">
                  <code class="text-sm font-mono bg-[#F1F5F9] px-2 py-1 rounded">{{ item.code }}</code>
                </td>
                <td class="py-3 px-4 text-[#0F172A]">{{ item.name }}</td>
                <td class="py-3 px-4">
                  <span 
                    class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm"
                    :style="{ 
                      backgroundColor: `${getCategoryColor(item.category)}15`,
                      color: getCategoryColor(item.category)
                    }"
                  >
                    {{ item.category }}
                  </span>
                </td>
                <td class="py-3 px-4 text-right font-mono">
                  <span v-if="item.debit > 0" class="text-[#10B981]">{{ formatCurrency(item.debit) }}</span>
                  <span v-else class="text-[#94A3B8]">-</span>
                </td>
                <td class="py-3 px-4 text-right font-mono">
                  <span v-if="item.credit > 0" class="text-[#E11D48]">{{ formatCurrency(item.credit) }}</span>
                  <span v-else class="text-[#94A3B8]">-</span>
                </td>
              </tr>
            </template>
          </tbody>
          <tfoot>
            <tr class="border-t-2 border-[#0F172A] bg-[#F8FAFC] font-bold">
              <td colspan="3" class="py-4 px-4 text-[#0F172A]">Total</td>
              <td class="py-4 px-4 text-right font-mono text-[#10B981]">{{ formatCurrency(totalDebit) }}</td>
              <td class="py-4 px-4 text-right font-mono text-[#E11D48]">{{ formatCurrency(totalCredit) }}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </Card>
  </div>
</template>
