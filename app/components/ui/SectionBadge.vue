<script setup lang="ts">
withDefaults(
  defineProps<{
    label: string
    variant?: 'red' | 'gray' | 'compact-red'
  }>(),
  {
    variant: 'red',
  },
)
</script>

<template>
  <span
    class="inline-block rounded-lg font-black uppercase tracking-widest"
    :class="{
      'px-4 py-2 bg-red-50 text-[#FF2D20] text-xs': variant === 'red',
      'px-4 py-2 bg-gray-100 text-gray-400 text-xs': variant === 'gray',
      'px-3 py-1 bg-red-50 text-[#FF2D20] text-[10px]': variant === 'compact-red',
    }"
  >
    {{ label }}
  </span>
</template>
