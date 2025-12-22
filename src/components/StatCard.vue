<script setup lang="ts">
import { Component as LucideIcon } from 'lucide-vue-next'
import Card from './Card.vue'

interface Props {
  label: string
  value: string | number
  change?: string
  trend?: 'up' | 'down'
  icon: LucideIcon
  iconColor: string
}

const props = defineProps<Props>()
</script>

<template>
  <Card>
    <div class="flex items-start justify-between mb-3">
      <div 
        class="w-12 h-12 rounded-xl flex items-center justify-center"
        :style="{ backgroundColor: `${iconColor}15` }"
      >
        <component :is="icon" :size="24" :style="{ color: iconColor }" />
      </div>
      <span 
        v-if="change"
        :class="['text-sm font-medium', trend === 'up' ? 'text-[#10B981]' : 'text-[#E11D48]']"
      >
        {{ change }}
      </span>
    </div>
    <p class="text-sm text-[#64748B] mb-1">{{ label }}</p>
    <h2 class="text-[#0F172A] font-bold text-xl">{{ value }}</h2>
  </Card>
</template>
