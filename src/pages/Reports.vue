<script setup lang="ts">
import { ref, computed } from 'vue'
import { Download, FileText, TrendingUp, TrendingDown } from 'lucide-vue-next'
import { Bar } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'
import Card from '@/components/Card.vue'
import Button from '@/components/Button.vue'
import Tabs from '@/components/Tabs.vue'
import { formatCurrency } from '@/utils/mockData'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

const activeTab = ref('profit-loss')

const tabs = [
  { id: 'profit-loss', label: 'Laba Rugi' },
  { id: 'balance-sheet', label: 'Neraca' },
  { id: 'cash-flow', label: 'Arus Kas' },
  { id: 'ratios', label: 'Rasio Keuangan' }
]

const profitLossData = {
  period: 'November 2024',
  revenue: {
    penjualan: 245500000,
    jasaKonsultasi: 58000000,
    lainnya: 12500000
  },
  expenses: {
    gaji: 85000000,
    operasional: 45650000,
    pajak: 8750000,
    pembelian: 22000000,
    lainnya: 4500000
  }
}

const balanceSheetData = {
  assets: {
    kasBank: 425000000,
    piutang: 78500000,
    persediaan: 156000000,
    asetTetap: 680000000
  },
  liabilities: {
    utangUsaha: 95000000,
    utangPajak: 12500000,
    utangJangkaPanjang: 250000000
  },
  equity: 982000000
}

const financialRatios = {
  profitability: {
    grossProfitMargin: 36.5,
    netProfitMargin: 28.2,
    roe: 15.8
  },
  liquidity: {
    currentRatio: 2.45,
    quickRatio: 1.82
  },
  efficiency: {
    assetTurnover: 1.25,
    receivablesTurnover: 8.5
  }
}

const cashFlowChartData = {
  labels: ['Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
  datasets: [
    {
      label: 'Operasional',
      data: [65, 72, 80, 88, 95, 105],
      backgroundColor: '#10B981',
      borderRadius: 8
    },
    {
      label: 'Investasi',
      data: [-20, -15, -25, -18, -22, -30],
      backgroundColor: '#E11D48',
      borderRadius: 8
    },
    {
      label: 'Pendanaan',
      data: [15, 10, 12, 8, 15, 20],
      backgroundColor: '#3B82F6',
      borderRadius: 8
    }
  ]
}

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'top' as const
    }
  },
  scales: {
    x: { grid: { display: false } },
    y: { grid: { color: '#E2E8F0' } }
  }
}

const totalRevenue = computed(() => 
  Object.values(profitLossData.revenue).reduce((a, b) => a + b, 0)
)

const totalExpenses = computed(() => 
  Object.values(profitLossData.expenses).reduce((a, b) => a + b, 0)
)

const netProfit = computed(() => totalRevenue.value - totalExpenses.value)

const totalAssets = computed(() => 
  Object.values(balanceSheetData.assets).reduce((a, b) => a + b, 0)
)

const totalLiabilities = computed(() => 
  Object.values(balanceSheetData.liabilities).reduce((a, b) => a + b, 0)
)
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-[#0F172A]">Laporan Keuangan</h1>
        <p class="mt-1 text-[#64748B]">Analisis komprehensif kinerja keuangan perusahaan</p>
      </div>
      <Button>
        <Download :size="18" />
        Ekspor ke PDF
      </Button>
    </div>

    <Card>
      <Tabs :tabs="tabs" :activeTab="activeTab" @change="activeTab = $event" />
      
      <div class="mt-6">
        <!-- Profit & Loss -->
        <div v-if="activeTab === 'profit-loss'" class="space-y-6">
          <div class="flex items-center justify-between pb-4 border-b border-[#E2E8F0]">
            <div>
              <h3 class="text-[#0F172A] font-semibold">Laporan Laba Rugi</h3>
              <p class="text-[#64748B] mt-1">Periode: {{ profitLossData.period }}</p>
            </div>
            <Button variant="secondary" size="sm">
              <FileText :size="16" />
              Ekspor ke Excel
            </Button>
          </div>

          <div class="space-y-4">
            <!-- Revenue -->
            <div>
              <div class="flex items-center justify-between mb-3">
                <h4 class="text-[#0F172A] font-semibold flex items-center gap-2">
                  <TrendingUp :size="18" class="text-[#10B981]" />
                  Pendapatan
                </h4>
                <span class="font-semibold text-[#10B981]">{{ formatCurrency(totalRevenue) }}</span>
              </div>
              <div class="space-y-2 pl-7">
                <div class="flex justify-between py-2 px-4 bg-[#F8FAFC] rounded-lg">
                  <span class="text-[#64748B]">Penjualan Produk & Layanan</span>
                  <span class="font-medium text-[#0F172A]">{{ formatCurrency(profitLossData.revenue.penjualan) }}</span>
                </div>
                <div class="flex justify-between py-2 px-4 bg-[#F8FAFC] rounded-lg">
                  <span class="text-[#64748B]">Jasa Konsultasi</span>
                  <span class="font-medium text-[#0F172A]">{{ formatCurrency(profitLossData.revenue.jasaKonsultasi) }}</span>
                </div>
                <div class="flex justify-between py-2 px-4 bg-[#F8FAFC] rounded-lg">
                  <span class="text-[#64748B]">Pendapatan Lainnya</span>
                  <span class="font-medium text-[#0F172A]">{{ formatCurrency(profitLossData.revenue.lainnya) }}</span>
                </div>
              </div>
            </div>

            <!-- Expenses -->
            <div class="pt-4 border-t border-[#E2E8F0]">
              <div class="flex items-center justify-between mb-3">
                <h4 class="text-[#0F172A] font-semibold flex items-center gap-2">
                  <TrendingDown :size="18" class="text-[#E11D48]" />
                  Beban
                </h4>
                <span class="font-semibold text-[#E11D48]">{{ formatCurrency(totalExpenses) }}</span>
              </div>
              <div class="space-y-2 pl-7">
                <div class="flex justify-between py-2 px-4 bg-[#F8FAFC] rounded-lg">
                  <span class="text-[#64748B]">Gaji & Tunjangan</span>
                  <span class="font-medium text-[#0F172A]">{{ formatCurrency(profitLossData.expenses.gaji) }}</span>
                </div>
                <div class="flex justify-between py-2 px-4 bg-[#F8FAFC] rounded-lg">
                  <span class="text-[#64748B]">Beban Operasional</span>
                  <span class="font-medium text-[#0F172A]">{{ formatCurrency(profitLossData.expenses.operasional) }}</span>
                </div>
                <div class="flex justify-between py-2 px-4 bg-[#F8FAFC] rounded-lg">
                  <span class="text-[#64748B]">Pajak</span>
                  <span class="font-medium text-[#0F172A]">{{ formatCurrency(profitLossData.expenses.pajak) }}</span>
                </div>
                <div class="flex justify-between py-2 px-4 bg-[#F8FAFC] rounded-lg">
                  <span class="text-[#64748B]">Pembelian Barang & Jasa</span>
                  <span class="font-medium text-[#0F172A]">{{ formatCurrency(profitLossData.expenses.pembelian) }}</span>
                </div>
                <div class="flex justify-between py-2 px-4 bg-[#F8FAFC] rounded-lg">
                  <span class="text-[#64748B]">Beban Lainnya</span>
                  <span class="font-medium text-[#0F172A]">{{ formatCurrency(profitLossData.expenses.lainnya) }}</span>
                </div>
              </div>
            </div>

            <!-- Net Profit -->
            <div class="pt-4 border-t-2 border-[#0F172A]">
              <div class="flex justify-between py-4 px-6 bg-[#3A57E8]/5 rounded-xl">
                <h3 class="text-[#0F172A] font-semibold">Laba Bersih</h3>
                <h2 class="text-[#10B981] text-xl font-bold">{{ formatCurrency(netProfit) }}</h2>
              </div>
            </div>
          </div>
        </div>

        <!-- Balance Sheet -->
        <div v-if="activeTab === 'balance-sheet'" class="space-y-6">
          <div class="flex items-center justify-between pb-4 border-b border-[#E2E8F0]">
            <div>
              <h3 class="text-[#0F172A] font-semibold">Laporan Neraca</h3>
              <p class="text-[#64748B] mt-1">Per 30 November 2024</p>
            </div>
            <Button variant="secondary" size="sm">
              <FileText :size="16" />
              Ekspor ke Excel
            </Button>
          </div>

          <div class="grid grid-cols-2 gap-6">
            <!-- Assets -->
            <div class="space-y-4">
              <div class="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
                <h4 class="text-[#0F172A] font-semibold">Aset</h4>
                <span class="font-semibold text-[#3A57E8]">{{ formatCurrency(totalAssets) }}</span>
              </div>
              <div class="space-y-2">
                <div class="flex justify-between py-2 px-4 bg-[#F8FAFC] rounded-lg">
                  <span class="text-[#64748B]">Kas & Bank</span>
                  <span class="font-medium text-[#0F172A]">{{ formatCurrency(balanceSheetData.assets.kasBank) }}</span>
                </div>
                <div class="flex justify-between py-2 px-4 bg-[#F8FAFC] rounded-lg">
                  <span class="text-[#64748B]">Piutang Usaha</span>
                  <span class="font-medium text-[#0F172A]">{{ formatCurrency(balanceSheetData.assets.piutang) }}</span>
                </div>
                <div class="flex justify-between py-2 px-4 bg-[#F8FAFC] rounded-lg">
                  <span class="text-[#64748B]">Persediaan</span>
                  <span class="font-medium text-[#0F172A]">{{ formatCurrency(balanceSheetData.assets.persediaan) }}</span>
                </div>
                <div class="flex justify-between py-2 px-4 bg-[#F8FAFC] rounded-lg">
                  <span class="text-[#64748B]">Aset Tetap</span>
                  <span class="font-medium text-[#0F172A]">{{ formatCurrency(balanceSheetData.assets.asetTetap) }}</span>
                </div>
              </div>
            </div>

            <!-- Liabilities & Equity -->
            <div class="space-y-4">
              <div class="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
                <h4 class="text-[#0F172A] font-semibold">Kewajiban & Ekuitas</h4>
                <span class="font-semibold text-[#3A57E8]">{{ formatCurrency(totalLiabilities + balanceSheetData.equity) }}</span>
              </div>
              <div class="space-y-2">
                <p class="text-sm font-medium text-[#64748B] px-2">Kewajiban</p>
                <div class="flex justify-between py-2 px-4 bg-[#F8FAFC] rounded-lg">
                  <span class="text-[#64748B]">Utang Usaha</span>
                  <span class="font-medium text-[#0F172A]">{{ formatCurrency(balanceSheetData.liabilities.utangUsaha) }}</span>
                </div>
                <div class="flex justify-between py-2 px-4 bg-[#F8FAFC] rounded-lg">
                  <span class="text-[#64748B]">Utang Pajak</span>
                  <span class="font-medium text-[#0F172A]">{{ formatCurrency(balanceSheetData.liabilities.utangPajak) }}</span>
                </div>
                <div class="flex justify-between py-2 px-4 bg-[#F8FAFC] rounded-lg">
                  <span class="text-[#64748B]">Utang Jangka Panjang</span>
                  <span class="font-medium text-[#0F172A]">{{ formatCurrency(balanceSheetData.liabilities.utangJangkaPanjang) }}</span>
                </div>
                <p class="text-sm font-medium text-[#64748B] px-2 pt-2">Ekuitas</p>
                <div class="flex justify-between py-2 px-4 bg-[#3A57E8]/5 rounded-lg">
                  <span class="text-[#0F172A] font-medium">Modal Pemilik</span>
                  <span class="font-semibold text-[#0F172A]">{{ formatCurrency(balanceSheetData.equity) }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Cash Flow -->
        <div v-if="activeTab === 'cash-flow'" class="space-y-6">
          <div class="flex items-center justify-between pb-4 border-b border-[#E2E8F0]">
            <div>
              <h3 class="text-[#0F172A] font-semibold">Laporan Arus Kas</h3>
              <p class="text-[#64748B] mt-1">6 bulan terakhir (dalam juta Rupiah)</p>
            </div>
            <Button variant="secondary" size="sm">
              <FileText :size="16" />
              Ekspor ke Excel
            </Button>
          </div>
          
          <div style="height: 300px;">
            <Bar :data="cashFlowChartData" :options="chartOptions" />
          </div>
        </div>

        <!-- Ratios -->
        <div v-if="activeTab === 'ratios'" class="space-y-6">
          <div class="flex items-center justify-between pb-4 border-b border-[#E2E8F0]">
            <div>
              <h3 class="text-[#0F172A] font-semibold">Rasio Keuangan</h3>
              <p class="text-[#64748B] mt-1">Analisis performa keuangan</p>
            </div>
          </div>

          <div class="grid grid-cols-3 gap-6">
            <div class="bg-[#F8FAFC] rounded-xl p-6">
              <h4 class="text-[#0F172A] font-semibold mb-4">Profitabilitas</h4>
              <div class="space-y-3">
                <div class="flex justify-between">
                  <span class="text-[#64748B]">Gross Profit Margin</span>
                  <span class="font-semibold text-[#10B981]">{{ financialRatios.profitability.grossProfitMargin }}%</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-[#64748B]">Net Profit Margin</span>
                  <span class="font-semibold text-[#10B981]">{{ financialRatios.profitability.netProfitMargin }}%</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-[#64748B]">ROE</span>
                  <span class="font-semibold text-[#10B981]">{{ financialRatios.profitability.roe }}%</span>
                </div>
              </div>
            </div>

            <div class="bg-[#F8FAFC] rounded-xl p-6">
              <h4 class="text-[#0F172A] font-semibold mb-4">Likuiditas</h4>
              <div class="space-y-3">
                <div class="flex justify-between">
                  <span class="text-[#64748B]">Current Ratio</span>
                  <span class="font-semibold text-[#3B82F6]">{{ financialRatios.liquidity.currentRatio }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-[#64748B]">Quick Ratio</span>
                  <span class="font-semibold text-[#3B82F6]">{{ financialRatios.liquidity.quickRatio }}</span>
                </div>
              </div>
            </div>

            <div class="bg-[#F8FAFC] rounded-xl p-6">
              <h4 class="text-[#0F172A] font-semibold mb-4">Efisiensi</h4>
              <div class="space-y-3">
                <div class="flex justify-between">
                  <span class="text-[#64748B]">Asset Turnover</span>
                  <span class="font-semibold text-[#8B5CF6]">{{ financialRatios.efficiency.assetTurnover }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-[#64748B]">Receivables Turnover</span>
                  <span class="font-semibold text-[#8B5CF6]">{{ financialRatios.efficiency.receivablesTurnover }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  </div>
</template>
