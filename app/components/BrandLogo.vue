<script setup lang="ts">
import type { LogoVariantId } from '~/composables/useLogo'

const props = withDefaults(
  defineProps<{
    size?: 'sm' | 'md' | 'lg'
    showText?: boolean
    inverted?: boolean
    variant?: LogoVariantId
  }>(),
  {
    size: 'md',
    showText: true,
    inverted: false,
    variant: undefined,
  },
)

const { activeLogoId, initLogoFromStorage } = useLogo()

onMounted(() => {
  initLogoFromStorage()
})

const currentVariant = computed<LogoVariantId>(() => props.variant ?? activeLogoId.value)

const boxSizeClass = computed(() => {
  if (props.size === 'sm') return 'w-8 h-8 rounded-lg'
  if (props.size === 'lg') return 'w-16 h-16 rounded-2xl'
  return 'w-9 h-9 rounded-xl'
})

const monogramTextClass = computed(() => {
  if (props.size === 'sm') return 'text-base'
  if (props.size === 'lg') return 'text-3xl'
  return 'text-lg'
})

const iconSvgClass = computed(() => {
  if (props.size === 'sm') return 'w-4 h-4'
  if (props.size === 'lg') return 'w-8 h-8'
  return 'w-5 h-5'
})

const textSizeClass = computed(() => {
  if (props.size === 'sm') return 'text-lg'
  if (props.size === 'lg') return 'text-2xl'
  return 'text-xl'
})
</script>

<template>
  <span class="inline-flex items-center space-x-2.5 group select-none">
    <!-- Option 1: Vector Face Replica -->
    <span
      v-if="currentVariant === 'face-replica'"
      :class="boxSizeClass"
      class="relative shrink-0 overflow-hidden bg-brand-primary shadow-sm ring-1 ring-black/5 group-hover:scale-105 transition-transform duration-300 flex items-center justify-center"
    >
      <img
        src="/img/logo-face.jpg"
        alt="Junaidi A. Rahman"
        class="w-full h-full object-cover object-center scale-105"
      >
    </span>

    <!-- Option 2: Monogram J. -->
    <span
      v-else-if="currentVariant === 'monogram-j'"
      :class="[
        boxSizeClass,
        inverted ? 'bg-white text-brand-primary' : 'bg-brand-primary text-white',
      ]"
      class="relative shrink-0 shadow-sm group-hover:scale-105 transition-transform duration-300 flex items-center justify-center font-black leading-none"
    >
      <span :class="monogramTextClass">J</span>
      <span
        class="absolute bottom-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-brand-accent"
        aria-hidden="true"
      ></span>
    </span>

    <!-- Option 3: Geometric Code Mark -->
    <span
      v-else-if="currentVariant === 'code-mark'"
      :class="[
        boxSizeClass,
        inverted ? 'bg-white text-brand-primary' : 'bg-brand-primary text-white',
      ]"
      class="relative shrink-0 shadow-sm group-hover:scale-105 transition-transform duration-300 flex items-center justify-center"
    >
      <svg :class="iconSvgClass" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M8 7L3 12l5 5" />
        <path d="M16 7l5 5-5 5" />
        <path d="M13.5 5.5l-3 13" class="stroke-brand-accent" />
      </svg>
    </span>

    <!-- Wordmark -->
    <span
      v-if="showText"
      class="relative inline-flex flex-col"
    >
      <span
        :class="[
          textSizeClass,
          inverted ? 'text-white' : 'text-brand-ink',
        ]"
        class="font-bold tracking-tight transition-colors leading-none"
      >
        Junaidi<span :class="currentVariant === 'minimal-signature' ? 'text-brand-accent' : 'text-brand-primary'">.</span>
      </span>
      <span
        v-if="currentVariant === 'minimal-signature'"
        class="block h-[2.5px] w-full mt-1 rounded-full bg-brand-accent/90 origin-left transition-transform duration-300 group-hover:scale-x-105"
        aria-hidden="true"
      ></span>
    </span>
  </span>
</template>
