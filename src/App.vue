<script setup lang="ts">
import { ref, computed } from 'vue'
import { Toaster } from 'vue-sonner'
import Sidebar from './components/Sidebar.vue'
import Navbar from './components/Navbar.vue'
import Dashboard from './pages/Dashboard.vue'
import Transactions from './pages/Transactions.vue'
import Reports from './pages/Reports.vue'
import Settings from './pages/Settings.vue'
import Budget from './pages/Budget.vue'
import Login from './pages/Login.vue'
import Invoice from './pages/Invoice.vue'
import ChartOfAccounts from './pages/ChartOfAccounts.vue'
import GeneralLedger from './pages/GeneralLedger.vue'
import TrialBalance from './pages/TrialBalance.vue'
import BankReconciliation from './pages/BankReconciliation.vue'
import { companies, mockNotifications, type NotificationItem } from './utils/mockData'

const isLoggedIn = ref(false)
const currentPage = ref('dashboard')
const selectedCompany = ref('finacc')
const notifications = ref<NotificationItem[]>(mockNotifications)

const handleLogin = () => {
  isLoggedIn.value = true
}

const handleLogout = () => {
  isLoggedIn.value = false
}

const handleNavigate = (page: string) => {
  currentPage.value = page
}

const handleCompanyChange = (company: string) => {
  selectedCompany.value = company
}

const handleMarkNotificationAsRead = (id: string) => {
  notifications.value = notifications.value.map(n => 
    n.id === id ? { ...n, read: true } : n
  )
}

const handleMarkAllNotificationsAsRead = () => {
  notifications.value = notifications.value.map(n => ({ ...n, read: true }))
}

const handleClearNotification = (id: string) => {
  notifications.value = notifications.value.filter(n => n.id !== id)
}
</script>

<template>
  <Login v-if="!isLoggedIn" @login="handleLogin" />
  
  <div v-else class="flex min-h-screen bg-[#F8FAFC]">
    <Toaster position="top-right" richColors />
    
    <Sidebar 
      :currentPage="currentPage" 
      @navigate="handleNavigate"
      @logout="handleLogout"
    />
    
    <div class="flex-1 flex flex-col min-w-0">
      <Navbar 
        :selectedCompany="selectedCompany"
        :companies="companies"
        :notifications="notifications"
        @companyChange="handleCompanyChange"
        @markNotificationAsRead="handleMarkNotificationAsRead"
        @markAllNotificationsAsRead="handleMarkAllNotificationsAsRead"
        @clearNotification="handleClearNotification"
      />
      
      <main class="flex-1 p-8">
        <div class="max-w-[1400px] mx-auto">
          <Dashboard v-if="currentPage === 'dashboard'" @navigate="handleNavigate" />
          <Transactions v-else-if="currentPage === 'transactions'" :selectedCompany="selectedCompany" />
          <Invoice v-else-if="currentPage === 'invoice'" @navigate="handleNavigate" />
          <ChartOfAccounts v-else-if="currentPage === 'chart-of-accounts'" />
          <GeneralLedger v-else-if="currentPage === 'general-ledger'" />
          <TrialBalance v-else-if="currentPage === 'trial-balance'" />
          <BankReconciliation v-else-if="currentPage === 'bank-reconciliation'" />
          <Budget v-else-if="currentPage === 'budget'" />
          <Reports v-else-if="currentPage === 'reports'" />
          <Settings v-else-if="currentPage === 'settings'" />
          <Dashboard v-else @navigate="handleNavigate" />
        </div>
      </main>
    </div>
  </div>
</template>
