<script setup lang="ts">
import { ref } from 'vue'
import { Mail, Lock, AlertCircle } from 'lucide-vue-next'
import Button from '@/components/Button.vue'
import Input from '@/components/Input.vue'
import logo from '@/assets/918a6d3f17890697230eea89adc2b75aeadf88de.png'

const emit = defineEmits<{
  login: []
}>()

const email = ref('')
const password = ref('')
</script>

<template>
  <div class="min-h-screen flex">
    <!-- Left Side - Branding -->
    <div class="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-[#1e3a5f] via-[#0f1f3d] to-[#1e3a5f] relative overflow-hidden">
      <!-- Gold accent overlay -->
      <div class="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/10 to-transparent"></div>
      
      <!-- Pattern overlay -->
      <div class="absolute inset-0 opacity-5 bg-pattern"></div>
      
      <div class="relative z-10 flex flex-col justify-center items-center text-white px-16 w-full">
        <div class="max-w-md">
          <div class="mb-8 bg-white rounded-2xl p-6 shadow-2xl">
            <img :src="logo" alt="FinanceFlow" class="w-full h-auto" />
          </div>
          
          <h2 class="text-white text-2xl font-bold mb-4">Kelola Keuangan Perusahaan dengan Mudah</h2>
          <p class="text-white/80 mb-8">
            Platform manajemen keuangan yang dirancang khusus untuk perusahaan dan konsultan akuntansi Indonesia. 
            Otomatisasi pencatatan transaksi, rekonsiliasi bank, dan laporan real-time dalam satu sistem terintegrasi.
          </p>
          
          <div class="space-y-4">
            <div class="flex items-start gap-3">
              <div class="bg-[#D4AF37]/20 p-2 rounded-lg mt-1">
                <div class="w-2 h-2 bg-[#D4AF37] rounded-full"></div>
              </div>
              <div>
                <h4 class="text-white font-semibold m-0 mb-1">Dashboard Real-time</h4>
                <p class="text-white/70 m-0">Monitor KPI keuangan dan arus kas secara langsung</p>
              </div>
            </div>
            
            <div class="flex items-start gap-3">
              <div class="bg-[#D4AF37]/20 p-2 rounded-lg mt-1">
                <div class="w-2 h-2 bg-[#D4AF37] rounded-full"></div>
              </div>
              <div>
                <h4 class="text-white font-semibold m-0 mb-1">Multi-Perusahaan</h4>
                <p class="text-white/70 m-0">Kelola beberapa perusahaan dalam satu akun</p>
              </div>
            </div>
            
            <div class="flex items-start gap-3">
              <div class="bg-[#D4AF37]/20 p-2 rounded-lg mt-1">
                <div class="w-2 h-2 bg-[#D4AF37] rounded-full"></div>
              </div>
              <div>
                <h4 class="text-white font-semibold m-0 mb-1">Audit Trail Lengkap</h4>
                <p class="text-white/70 m-0">Lacak setiap perubahan dengan riwayat audit menyeluruh</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Right Side - Login Form -->
    <div class="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white">
      <div class="w-full max-w-md">
        <!-- Mobile Logo -->
        <div class="flex lg:hidden mb-8 justify-center">
          <img :src="logo" alt="FinanceFlow" class="w-48 h-auto" />
        </div>

        <div class="mb-8">
          <h2 class="text-[#1e3a5f] text-2xl font-bold mb-2">Selamat Datang</h2>
          <p class="text-[#64748B] m-0">Masuk ke akun FinanceFlow Anda</p>
        </div>

        <div class="space-y-6">
          <div>
            <label for="email" class="block mb-2 text-[#0F172A] font-medium">Email</label>
            <div class="relative">
              <Mail class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748B]" />
              <input
                id="email"
                type="email"
                placeholder="nama@perusahaan.com"
                v-model="email"
                class="pl-10 w-full px-4 py-2 bg-white border border-[#E2E8F0] rounded-xl transition-all duration-200 focus:ring-2 focus:ring-[#D4AF37] focus:border-[#1e3a5f] outline-none"
              />
            </div>
          </div>

          <div>
            <div class="flex items-center justify-between mb-2">
              <label for="password" class="text-[#0F172A] font-medium">Password</label>
              <button type="button" class="text-[#D4AF37] hover:text-[#C9A02C] transition-colors text-sm">
                Lupa Password?
              </button>
            </div>
            <div class="relative">
              <Lock class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748B]" />
              <input
                id="password"
                type="password"
                placeholder="Masukkan password"
                v-model="password"
                class="pl-10 w-full px-4 py-2 bg-white border border-[#E2E8F0] rounded-xl transition-all duration-200 focus:ring-2 focus:ring-[#D4AF37] focus:border-[#1e3a5f] outline-none"
              />
            </div>
          </div>

          <div class="flex items-center gap-2">
            <input
              type="checkbox"
              id="remember"
              class="w-4 h-4 rounded border-[#E2E8F0] text-[#D4AF37] focus:ring-[#D4AF37]"
            />
            <label for="remember" class="text-[#64748B] m-0">Ingat saya</label>
          </div>

          <Button
            @click="emit('login')"
            class="w-full bg-gradient-to-r from-[#D4AF37] to-[#C9A02C] hover:from-[#C9A02C] hover:to-[#B8912A] text-white border-none"
          >
            Masuk ke Dashboard
          </Button>

          <!-- Warning Card -->
          <div class="bg-gradient-to-r from-[#1e3a5f] to-[#0f1f3d] rounded-xl p-4 flex items-start gap-3">
            <AlertCircle class="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
            <div>
              <p class="text-white m-0">Masuk dengan Akun Kantor (PT. FinAcc Solutions)</p>
            </div>
          </div>
        </div>

        <div class="mt-8 pt-6 border-t border-[#E2E8F0]">
          <p class="text-center text-xs text-[#94A3B8]">
            Dengan masuk, Anda menyetujui 
            <button class="text-[#1e3a5f] hover:underline">Syarat & Ketentuan</button>
            dan 
            <button class="text-[#1e3a5f] hover:underline">Kebijakan Privasi</button>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
