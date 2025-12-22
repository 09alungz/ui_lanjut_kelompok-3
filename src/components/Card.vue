<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  hover?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  hover: false
})

const cardClasses = computed(() => [
  'bg-white rounded-xl p-6 transition-all duration-200 shadow-[0_4px_16px_rgba(0,0,0,0.12)]',
  props.hover ? 'hover:shadow-[0_8px_24px_rgba(0,0,0,0.16)] cursor-pointer' : ''
])
</script>

<template>
  <div :class="cardClasses">
    <slot />
  </div>
</template>
