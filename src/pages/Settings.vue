<script setup lang="ts">
import { ref, computed } from 'vue'
import { 
  User, 
  Building2, 
  Bell, 
  Shield, 
  Palette, 
  Database,
  Save,
  Upload,
  Trash2,
  Plus,
  Edit2,
  Check
} from 'lucide-vue-next'
import { toast } from 'vue-sonner'
import Card from '@/components/Card.vue'
import Button from '@/components/Button.vue'
import Input from '@/components/Input.vue'
import Tabs from '@/components/Tabs.vue'

const activeTab = ref('profile')

const tabs = [
  { id: 'profile', label: 'Profil' },
  { id: 'company', label: 'Perusahaan' },
  { id: 'notifications', label: 'Notifikasi' },
  { id: 'security', label: 'Keamanan' },
  { id: 'appearance', label: 'Tampilan' },
  { id: 'data', label: 'Data & Backup' }
]

// Profile
const profile = ref({
  name: 'John Doe',
  email: 'john.doe@company.com',
  phone: '+62 812 3456 7890',
  role: 'Administrator',
  avatar: ''
})

// Company
const company = ref({
  name: 'PT FINEXA Indonesia',
  address: 'Jl. Sudirman No. 123, Jakarta Selatan',
  phone: '+62 21 1234 5678',
  email: 'info@finexa.co.id',
  npwp: '01.234.567.8-901.000',
  website: 'www.finexa.co.id'
})

// Notifications
const notifications = ref({
  email: true,
  push: true,
  transactionAlerts: true,
  budgetWarnings: true,
  weeklyReport: false,
  monthlyReport: true
})

// Security
const security = ref({
  twoFactor: false,
  sessionTimeout: '30',
  loginNotification: true
})

// Appearance
const appearance = ref({
  theme: 'light',
  language: 'id',
  dateFormat: 'DD/MM/YYYY',
  currency: 'IDR'
})

const handleSave = (section: string) => {
  toast.success(`Pengaturan ${section} berhasil disimpan`)
}
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-2xl font-bold text-[#0F172A]">Pengaturan</h1>
      <p class="mt-1 text-[#64748B]">Kelola preferensi akun dan aplikasi Anda</p>
    </div>

    <div class="flex gap-6">
      <!-- Sidebar Navigation -->
      <div class="w-64 shrink-0">
        <Card class="p-2">
          <nav class="space-y-1">
            <button
              v-for="tab in tabs"
              :key="tab.id"
              @click="activeTab = tab.id"
              :class="[
                'w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all',
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-[#D4AF37] to-[#F5B800] text-white'
                  : 'text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
              ]"
            >
              <User v-if="tab.id === 'profile'" :size="20" />
              <Building2 v-else-if="tab.id === 'company'" :size="20" />
              <Bell v-else-if="tab.id === 'notifications'" :size="20" />
              <Shield v-else-if="tab.id === 'security'" :size="20" />
              <Palette v-else-if="tab.id === 'appearance'" :size="20" />
              <Database v-else-if="tab.id === 'data'" :size="20" />
              {{ tab.label }}
            </button>
          </nav>
        </Card>
      </div>

      <!-- Content -->
      <div class="flex-1">
        <!-- Profile -->
        <Card v-if="activeTab === 'profile'" class="p-6">
          <h2 class="text-lg font-semibold text-[#0F172A] mb-6">Profil Pengguna</h2>
          
          <div class="flex items-start gap-6 mb-6">
            <div class="w-24 h-24 bg-gradient-to-br from-[#D4AF37] to-[#F5B800] rounded-2xl flex items-center justify-center text-white text-2xl font-bold">
              {{ profile.name.split(' ').map(n => n[0]).join('') }}
            </div>
            <div>
              <h3 class="font-semibold text-[#0F172A]">{{ profile.name }}</h3>
              <p class="text-[#64748B]">{{ profile.role }}</p>
              <Button variant="secondary" size="sm" class="mt-3">
                <Upload :size="16" />
                Ubah Foto
              </Button>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <Input v-model="profile.name" label="Nama Lengkap" />
            <Input v-model="profile.email" label="Email" type="email" />
            <Input v-model="profile.phone" label="Nomor Telepon" />
            <Input v-model="profile.role" label="Jabatan" disabled />
          </div>

          <div class="flex justify-end mt-6">
            <Button @click="handleSave('profil')">
              <Save :size="18" />
              Simpan Perubahan
            </Button>
          </div>
        </Card>

        <!-- Company -->
        <Card v-if="activeTab === 'company'" class="p-6">
          <h2 class="text-lg font-semibold text-[#0F172A] mb-6">Informasi Perusahaan</h2>
          
          <div class="grid grid-cols-2 gap-4">
            <Input v-model="company.name" label="Nama Perusahaan" />
            <Input v-model="company.npwp" label="NPWP" />
            <div class="col-span-2">
              <Input v-model="company.address" label="Alamat" />
            </div>
            <Input v-model="company.phone" label="Telepon" />
            <Input v-model="company.email" label="Email" type="email" />
            <Input v-model="company.website" label="Website" />
          </div>

          <div class="flex justify-end mt-6">
            <Button @click="handleSave('perusahaan')">
              <Save :size="18" />
              Simpan Perubahan
            </Button>
          </div>
        </Card>

        <!-- Notifications -->
        <Card v-if="activeTab === 'notifications'" class="p-6">
          <h2 class="text-lg font-semibold text-[#0F172A] mb-6">Pengaturan Notifikasi</h2>
          
          <div class="space-y-4">
            <div 
              v-for="(value, key) in notifications" 
              :key="key"
              class="flex items-center justify-between py-3 border-b border-[#E2E8F0] last:border-0"
            >
              <div>
                <p class="font-medium text-[#0F172A]">
                  {{ key === 'email' ? 'Notifikasi Email' : 
                     key === 'push' ? 'Notifikasi Push' :
                     key === 'transactionAlerts' ? 'Peringatan Transaksi' :
                     key === 'budgetWarnings' ? 'Peringatan Anggaran' :
                     key === 'weeklyReport' ? 'Laporan Mingguan' :
                     'Laporan Bulanan' }}
                </p>
                <p class="text-sm text-[#64748B]">
                  {{ key === 'email' ? 'Terima notifikasi melalui email' :
                     key === 'push' ? 'Terima notifikasi push di browser' :
                     key === 'transactionAlerts' ? 'Peringatan untuk transaksi besar' :
                     key === 'budgetWarnings' ? 'Peringatan saat anggaran hampir habis' :
                     key === 'weeklyReport' ? 'Ringkasan laporan setiap minggu' :
                     'Ringkasan laporan setiap bulan' }}
                </p>
              </div>
              <label class="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  v-model="notifications[key as keyof typeof notifications]" 
                  class="sr-only peer"
                >
                <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#D4AF37]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#D4AF37]"></div>
              </label>
            </div>
          </div>

          <div class="flex justify-end mt-6">
            <Button @click="handleSave('notifikasi')">
              <Save :size="18" />
              Simpan Perubahan
            </Button>
          </div>
        </Card>

        <!-- Security -->
        <Card v-if="activeTab === 'security'" class="p-6">
          <h2 class="text-lg font-semibold text-[#0F172A] mb-6">Keamanan Akun</h2>
          
          <div class="space-y-6">
            <div class="flex items-center justify-between py-4 px-6 bg-[#F8FAFC] rounded-xl">
              <div>
                <p class="font-medium text-[#0F172A]">Autentikasi Dua Faktor</p>
                <p class="text-sm text-[#64748B]">Tambahkan lapisan keamanan ekstra</p>
              </div>
              <label class="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" v-model="security.twoFactor" class="sr-only peer">
                <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#D4AF37]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#D4AF37]"></div>
              </label>
            </div>

            <div>
              <label class="block text-sm font-medium text-[#0F172A] mb-2">Timeout Sesi (menit)</label>
              <select 
                v-model="security.sessionTimeout"
                class="w-full px-4 py-2 border border-[#E2E8F0] rounded-xl focus:ring-2 focus:ring-[#D4AF37] focus:border-[#1e3a5f] outline-none"
              >
                <option value="15">15 menit</option>
                <option value="30">30 menit</option>
                <option value="60">1 jam</option>
                <option value="120">2 jam</option>
              </select>
            </div>

            <div class="pt-4 border-t border-[#E2E8F0]">
              <Button variant="secondary">Ubah Password</Button>
            </div>
          </div>

          <div class="flex justify-end mt-6">
            <Button @click="handleSave('keamanan')">
              <Save :size="18" />
              Simpan Perubahan
            </Button>
          </div>
        </Card>

        <!-- Appearance -->
        <Card v-if="activeTab === 'appearance'" class="p-6">
          <h2 class="text-lg font-semibold text-[#0F172A] mb-6">Pengaturan Tampilan</h2>
          
          <div class="space-y-6">
            <div>
              <label class="block text-sm font-medium text-[#0F172A] mb-3">Tema</label>
              <div class="flex gap-4">
                <button
                  @click="appearance.theme = 'light'"
                  :class="[
                    'flex-1 p-4 rounded-xl border-2 transition-all',
                    appearance.theme === 'light' 
                      ? 'border-[#D4AF37] bg-[#D4AF37]/5' 
                      : 'border-[#E2E8F0] hover:border-[#D4AF37]/50'
                  ]"
                >
                  <div class="w-full h-20 bg-white rounded-lg border border-[#E2E8F0] mb-2"></div>
                  <p class="text-sm font-medium text-[#0F172A]">Light Mode</p>
                </button>
                <button
                  @click="appearance.theme = 'dark'"
                  :class="[
                    'flex-1 p-4 rounded-xl border-2 transition-all',
                    appearance.theme === 'dark' 
                      ? 'border-[#D4AF37] bg-[#D4AF37]/5' 
                      : 'border-[#E2E8F0] hover:border-[#D4AF37]/50'
                  ]"
                >
                  <div class="w-full h-20 bg-[#1e293b] rounded-lg mb-2"></div>
                  <p class="text-sm font-medium text-[#0F172A]">Dark Mode</p>
                </button>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-[#0F172A] mb-2">Bahasa</label>
                <select 
                  v-model="appearance.language"
                  class="w-full px-4 py-2 border border-[#E2E8F0] rounded-xl focus:ring-2 focus:ring-[#D4AF37] focus:border-[#1e3a5f] outline-none"
                >
                  <option value="id">Bahasa Indonesia</option>
                  <option value="en">English</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-[#0F172A] mb-2">Format Tanggal</label>
                <select 
                  v-model="appearance.dateFormat"
                  class="w-full px-4 py-2 border border-[#E2E8F0] rounded-xl focus:ring-2 focus:ring-[#D4AF37] focus:border-[#1e3a5f] outline-none"
                >
                  <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                  <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                  <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                </select>
              </div>
            </div>
          </div>

          <div class="flex justify-end mt-6">
            <Button @click="handleSave('tampilan')">
              <Save :size="18" />
              Simpan Perubahan
            </Button>
          </div>
        </Card>

        <!-- Data & Backup -->
        <Card v-if="activeTab === 'data'" class="p-6">
          <h2 class="text-lg font-semibold text-[#0F172A] mb-6">Data & Backup</h2>
          
          <div class="space-y-6">
            <div class="p-6 bg-[#F8FAFC] rounded-xl">
              <h3 class="font-medium text-[#0F172A] mb-2">Backup Data</h3>
              <p class="text-sm text-[#64748B] mb-4">Backup terakhir: 25 November 2024, 14:30 WIB</p>
              <Button variant="secondary">
                <Database :size="18" />
                Buat Backup Sekarang
              </Button>
            </div>

            <div class="p-6 bg-[#F8FAFC] rounded-xl">
              <h3 class="font-medium text-[#0F172A] mb-2">Ekspor Data</h3>
              <p class="text-sm text-[#64748B] mb-4">Ekspor semua data dalam format Excel atau CSV</p>
              <div class="flex gap-3">
                <Button variant="secondary" size="sm">Ekspor Excel</Button>
                <Button variant="secondary" size="sm">Ekspor CSV</Button>
              </div>
            </div>

            <div class="p-6 bg-red-50 rounded-xl border border-red-200">
              <h3 class="font-medium text-red-800 mb-2">Zona Bahaya</h3>
              <p class="text-sm text-red-600 mb-4">Hapus semua data transaksi. Tindakan ini tidak dapat dibatalkan.</p>
              <Button variant="destructive" size="sm">
                <Trash2 :size="18" />
                Hapus Semua Data
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  </div>
</template>
