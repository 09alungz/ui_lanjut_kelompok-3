<script setup lang="ts">
import { TrendingUp, DollarSign, CreditCard, Wallet } from 'lucide-vue-next'
import { Line, Bar } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js'
import Card from '@/components/Card.vue'
import QuickActions from '@/components/QuickActions.vue'
import RecentActivity from '@/components/RecentActivity.vue'
import { formatCurrency } from '@/utils/mockData'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

const emit = defineEmits<{
  navigate: [page: string]
}>()

const kpiData = [
  {
    label: 'Pendapatan Bulanan',
    value: 245500000,
    change: '+12.5%',
    trend: 'up' as const,
    icon: TrendingUp,
    color: '#10B981'
  },
  {
    label: 'Laba Bersih',
    value: 89350000,
    change: '+8.2%',
    trend: 'up' as const,
    icon: DollarSign,
    color: '#D4AF37'
  },
  {
    label: 'Beban Operasional',
    value: 156150000,
    change: '-3.1%',
    trend: 'down' as const,
    icon: CreditCard,
    color: '#F59E0B'
  },
  {
    label: 'Saldo Bank',
    value: 425000000,
    change: '+5.7%',
    trend: 'up' as const,
    icon: Wallet,
    color: '#10B981'
  }
]

const cashFlowData = {
  labels: ['Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
  datasets: [
    {
      label: 'Pendapatan',
      data: [180, 195, 210, 225, 245, 265],
      borderColor: '#10B981',
      backgroundColor: 'rgba(16, 185, 129, 0.1)',
      borderWidth: 3,
      tension: 0.4,
      pointRadius: 4,
      pointBackgroundColor: '#10B981',
      fill: true
    },
    {
      label: 'Pengeluaran',
      data: [120, 135, 145, 150, 156, 165],
      borderColor: '#E11D48',
      backgroundColor: 'rgba(225, 29, 72, 0.1)',
      borderWidth: 3,
      tension: 0.4,
      pointRadius: 4,
      pointBackgroundColor: '#E11D48',
      fill: true
    }
  ]
}

const barChartData = {
  labels: ['Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
  datasets: [
    {
      label: 'Pendapatan',
      data: [180, 195, 210, 225, 245, 265],
      backgroundColor: '#10B981',
      borderRadius: 8
    },
    {
      label: 'Pengeluaran',
      data: [120, 135, 145, 150, 156, 165],
      backgroundColor: '#E11D48',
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
    },
    tooltip: {
      backgroundColor: 'white',
      titleColor: '#0F172A',
      bodyColor: '#64748B',
      borderColor: '#E2E8F0',
      borderWidth: 1,
      padding: 12,
      cornerRadius: 12,
      callbacks: {
        label: (context: any) => `Rp ${context.parsed.y}jt`
      }
    }
  },
  scales: {
    x: {
      grid: {
        display: false
      }
    },
    y: {
      grid: {
        color: '#E2E8F0',
        drawBorder: false
      }
    }
  }
}

const recentActivities = [
  { 
    id: 'TRX-F001', 
    date: '09/12/2024', 
    time: '14:32',
    description: 'Jasa Konsultasi Akuntansi',
    amount: 35000000,
    type: 'income' as const,
    category: 'Penjualan',
    user: 'Rina Hartono'
  },
  { 
    id: 'TRX-002', 
    date: '08/12/2024', 
    time: '11:20',
    description: 'Pembelian Software Akuntansi',
    amount: 25000000,
    type: 'expense' as const,
    category: 'Operasional',
    user: 'Ahmad Sudrajat'
  },
  { 
    id: 'TRX-F003', 
    date: '07/12/2024', 
    time: '09:15',
    description: 'Pendapatan Audit Keuangan',
    amount: 48000000,
    type: 'income' as const,
    category: 'Penjualan',
    user: 'Rina Hartono'
  },
  { 
    id: 'TRX-F004', 
    date: '06/12/2024', 
    time: '16:45',
    description: 'Gaji Konsultan Senior',
    amount: 45000000,
    type: 'expense' as const,
    category: 'Gaji',
    user: 'Lisa Permata'
  },
  { 
    id: 'TRX-F005', 
    date: '05/12/2024', 
    time: '13:30',
    description: 'Pelatihan Sertifikasi',
    amount: 18000000,
    type: 'expense' as const,
    category: 'Operasional',
    user: 'Lisa Permata'
  }
]
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-2xl font-bold text-[#0F172A]">Dashboard</h1>
      <p class="mt-1 text-[#64748B]">Ringkasan keuangan perusahaan Anda</p>
    </div>

    <!-- Quick Actions -->
    <QuickActions @navigate="emit('navigate', $event)" />

    <!-- KPI Cards -->
    <div class="grid grid-cols-4 gap-6">
      <div 
        v-for="(kpi, index) in kpiData"
        :key="index"
        class="bg-gradient-to-br from-[#1e3a5f] to-[#0f1f3d] rounded-xl p-6 shadow-[0_4px_16px_rgba(0,0,0,0.12)]"
      >
        <div class="flex items-start justify-between mb-3">
          <div 
            class="w-12 h-12 rounded-xl flex items-center justify-center" 
            :style="{ backgroundColor: `${kpi.color}20` }"
          >
            <component :is="kpi.icon" :size="24" :style="{ color: kpi.color }" />
          </div>
          <span :class="['text-sm font-medium', kpi.trend === 'up' ? 'text-[#10B981]' : 'text-[#E11D48]']">
            {{ kpi.change }}
          </span>
        </div>
        <p class="text-sm text-white/70 mb-1">{{ kpi.label }}</p>
        <h2 class="text-white text-xl font-bold">{{ formatCurrency(kpi.value) }}</h2>
      </div>
    </div>

    <!-- Cash Flow Trend -->
    <Card>
      <div class="mb-6">
        <h3 class="text-[#0F172A] font-semibold mb-1">Tren Arus Kas</h3>
        <p class="text-[#64748B]">6 bulan terakhir (dalam juta Rupiah)</p>
      </div>
      <div style="height: 300px;">
        <Line :data="cashFlowData" :options="chartOptions" />
      </div>
    </Card>

    <!-- Recent Activity -->
    <RecentActivity 
      :activities="recentActivities" 
      @viewAll="emit('navigate', 'transactions')"
    />

    <!-- Income vs Expense Chart -->
    <Card>
      <div class="mb-6">
        <h3 class="text-[#0F172A] font-semibold mb-1">Pendapatan vs Pengeluaran</h3>
        <p class="text-[#64748B]">Perbandingan bulanan (dalam juta Rupiah)</p>
      </div>
      <div style="height: 300px;">
        <Bar :data="barChartData" :options="chartOptions" />
      </div>
    </Card>
  </div>
</template>
