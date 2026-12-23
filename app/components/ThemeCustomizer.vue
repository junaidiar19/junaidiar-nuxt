<script setup lang="ts">
const {
  themes,
  typographies,
  activeThemeId,
  activeTypoId,
  applyTheme,
  applyTypography,
  initFromStorage,
  resetAll,
} = useThemeCustomizer()

const route = useRoute()
const isOpen = ref(false)
const containerRef = ref<HTMLElement | null>(null)

watch(() => route.fullPath, () => {
  isOpen.value = false
})

const handleClickOutside = (e: MouseEvent) => {
  if (isOpen.value && containerRef.value && !containerRef.value.contains(e.target as Node)) {
    isOpen.value = false
  }
}

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && isOpen.value) {
    isOpen.value = false
  }
}

onMounted(() => {
  initFromStorage()
  window.addEventListener('click', handleClickOutside)
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('click', handleClickOutside)
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div ref="containerRef" class="relative text-outfit">
    <!-- Navbar Trigger Button -->
    <button
      type="button"
      aria-label="Toggle Style Switcher"
      title="Style Switcher"
      class="inline-flex items-center space-x-1.5 px-2.5 h-8 rounded-full hover:bg-brand-surface text-brand-ink-muted hover:text-brand-primary transition-colors cursor-pointer"
      @click.stop="isOpen = !isOpen"
    >
      <span class="w-4 h-4 rounded-full bg-brand-accent text-brand-ink flex items-center justify-center">
        <i class="fa-solid fa-palette text-[9px]"></i>
      </span>
      <span class="hidden xl:inline text-[11px] font-bold">Style</span>
    </button>

    <!-- Dropdown Popover -->
    <Transition
      enter-active-class="transition duration-150 ease-out"
      enter-from-class="opacity-0 -translate-y-2 scale-95"
      enter-to-class="opacity-100 translate-y-0 scale-100"
      leave-active-class="transition duration-100 ease-in"
      leave-from-class="opacity-100 translate-y-0 scale-100"
      leave-to-class="opacity-0 -translate-y-2 scale-95"
    >
      <div
        v-if="isOpen"
        class="fixed sm:absolute right-4 sm:right-0 top-[4.75rem] sm:top-full sm:mt-3 w-[calc(100vw-2rem)] sm:w-80 max-w-sm max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain bg-white rounded-[24px] p-5 shadow-[0_20px_50px_rgba(17,57,45,0.18)] border border-black/5 space-y-5 z-[120]"
      >
        <!-- Header -->
        <div class="flex items-center justify-between">
          <div class="flex items-center space-x-2">
            <i class="fa-solid fa-palette text-xs text-brand-primary"></i>
            <span class="text-xs font-black uppercase tracking-widest text-brand-ink">
              Style Switcher
            </span>
          </div>
          <div class="flex items-center space-x-2">
            <button
              type="button"
              class="text-[11px] font-bold text-brand-ink-muted hover:text-brand-primary transition-colors cursor-pointer"
              @click="resetAll"
            >
              Reset
            </button>
            <button
              type="button"
              aria-label="Close style switcher"
              class="w-6 h-6 rounded-full bg-brand-surface hover:bg-brand-primary text-brand-ink hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              @click="isOpen = false"
            >
              <i class="fa-solid fa-xmark text-[10px]"></i>
            </button>
          </div>
        </div>

        <!-- Color Themes -->
        <div>
          <div class="text-[10px] font-black uppercase tracking-widest text-brand-ink-muted mb-2.5">
            Color Theme ({{ themes.length }})
          </div>
          <div class="grid grid-cols-2 gap-2">
            <button
              v-for="theme in themes"
              :key="theme.id"
              type="button"
              class="flex items-center space-x-2 px-2.5 py-2 rounded-xl text-left text-[11px] font-bold transition-all cursor-pointer"
              :class="
                activeThemeId === theme.id
                  ? 'bg-brand-primary text-white shadow-xs'
                  : 'bg-brand-surface hover:bg-brand-surface-muted text-brand-ink'
              "
              @click="applyTheme(theme.id)"
            >
              <span class="flex items-center -space-x-1 shrink-0">
                <span
                  class="w-3.5 h-3.5 rounded-full border border-white/60"
                  :style="{ backgroundColor: theme.primary }"
                ></span>
                <span
                  class="w-3.5 h-3.5 rounded-full border border-white/60"
                  :style="{ backgroundColor: theme.accent }"
                ></span>
              </span>
              <span class="truncate">{{ theme.name }}</span>
            </button>
          </div>
        </div>

        <!-- Typography Presets -->
        <div>
          <div class="text-[10px] font-black uppercase tracking-widest text-brand-ink-muted mb-2.5">
            Typography ({{ typographies.length }})
          </div>
          <div class="space-y-1.5">
            <button
              v-for="typo in typographies"
              :key="typo.id"
              type="button"
              class="w-full px-3 py-2 rounded-xl text-left transition-all cursor-pointer"
              :class="
                activeTypoId === typo.id
                  ? 'bg-brand-primary text-white shadow-xs'
                  : 'bg-brand-surface hover:bg-brand-surface-muted text-brand-ink'
              "
              @click="applyTypography(typo.id)"
            >
              <div class="text-xs font-black leading-tight" :style="{ fontFamily: typo.heading }">
                {{ typo.name }}
              </div>
              <div
                class="text-[10px] truncate mt-0.5"
                :class="activeTypoId === typo.id ? 'text-white/75' : 'text-brand-ink-muted'"
              >
                {{ typo.desc }}
              </div>
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>
