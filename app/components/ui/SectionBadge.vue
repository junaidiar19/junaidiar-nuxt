<script setup lang="ts">
withDefaults(
  defineProps<{
    label: string
    variant?: 'primary' | 'accent' | 'muted' | 'dark' | 'red' | 'gray' | 'compact-red'
  }>(),
  {
    variant: 'primary',
  },
)
</script>

<template>
  <span
    class="inline-block rounded-full font-black uppercase tracking-widest"
    :class="{
      'px-4 py-2 bg-brand-primary/10 text-brand-primary text-xs': variant === 'primary' || variant === 'red',
      'px-4 py-2 bg-brand-accent text-brand-ink text-xs': variant === 'accent',
      'px-4 py-2 bg-brand-surface-muted text-brand-ink-muted text-xs': variant === 'muted' || variant === 'gray',
      'px-4 py-2 bg-white/10 text-brand-accent text-xs': variant === 'dark',
      'px-3 py-1 bg-brand-primary/10 text-brand-primary text-[10px]': variant === 'compact-red',
    }"
  >
    {{ label }}
  </span>
</template>
