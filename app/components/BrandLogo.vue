<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    size?: 'sm' | 'md' | 'lg'
    showText?: boolean
    inverted?: boolean
  }>(),
  {
    size: 'md',
    showText: true,
    inverted: false,
  },
)

const boxSizeClass = computed(() => {
  if (props.size === 'sm') return 'w-8 h-8 rounded-lg'
  if (props.size === 'lg') return 'w-16 h-16 rounded-2xl'
  return 'w-9 h-9 rounded-xl'
})

const textSizeClass = computed(() => {
  if (props.size === 'sm') return 'text-lg'
  if (props.size === 'lg') return 'text-2xl'
  return 'text-xl'
})
</script>

<template>
  <span class="inline-flex items-center space-x-2.5 group select-none">
    <span
      :class="boxSizeClass"
      class="relative shrink-0 overflow-hidden bg-brand-primary shadow-sm ring-1 ring-black/5 group-hover:scale-105 transition-transform duration-300 flex items-center justify-center"
    >
      <img
        src="/img/logo-face.jpg"
        alt="Junaidi A. Rahman"
        class="w-full h-full object-cover object-center scale-105"
      >
    </span>

    <span
      v-if="showText"
      :class="[
        textSizeClass,
        inverted ? 'text-white' : 'text-brand-ink',
      ]"
      class="font-bold tracking-tight transition-colors"
    >
      Junaidi<span class="text-brand-primary">.</span>
    </span>
  </span>
</template>
