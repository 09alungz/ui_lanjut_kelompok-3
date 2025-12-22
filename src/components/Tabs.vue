<script setup lang="ts">
interface Tab {
  id: string
  label: string
}

interface Props {
  tabs: Tab[]
  activeTab: string
}

const props = defineProps<Props>()
const emit = defineEmits<{
  change: [tabId: string]
}>()
</script>

<template>
  <div class="flex gap-1 border-b border-[#E2E8F0]">
    <button
      v-for="tab in tabs"
      :key="tab.id"
      @click="emit('change', tab.id)"
      :class="[
        'px-4 py-2.5 font-medium transition-all duration-200 border-b-2 -mb-px rounded-t-lg',
        activeTab === tab.id
          ? 'border-[#D4AF37] text-[#1e3a5f]'
          : 'border-transparent text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9]'
      ]"
    >
      {{ tab.label }}
    </button>
  </div>
</template>
