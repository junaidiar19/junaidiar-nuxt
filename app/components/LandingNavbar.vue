<script setup lang="ts">
const route = useRoute()
const { lang, setLang, t } = useLang()
const mobileMenuOpen = ref(false)
const quickSearchOpen = ref(false)
const scrolled = ref(false)

const isActiveRoute = (to: string) => {
  if (to === '/') return route.path === '/'
  return route.path === to || route.path.startsWith(`${to}/`)
}

const handleScroll = () => {
  scrolled.value = window.scrollY > 24
}

const handleKeydown = (event: KeyboardEvent) => {
  if ((event.metaKey || event.ctrlKey) && event.key === '/') {
    event.preventDefault()
    mobileMenuOpen.value = false
    quickSearchOpen.value = !quickSearchOpen.value
    return
  }
  if (event.key === 'Escape' && mobileMenuOpen.value) {
    mobileMenuOpen.value = false
  }
}

watch(mobileMenuOpen, (val) => {
  if (import.meta.client) {
    document.body.classList.toggle('overflow-hidden', val)
  }
})

watch(() => route.fullPath, () => {
  mobileMenuOpen.value = false
})

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('keydown', handleKeydown)
  document.body.classList.remove('overflow-hidden')
})
</script>

<template>
  <header
    class="fixed top-0 inset-x-0 z-50 transition-all duration-300"
    :class="scrolled ? 'bg-brand-surface/90 backdrop-blur-xl py-3 shadow-[0_8px_30px_rgba(22,27,24,0.06)]' : 'bg-transparent py-5'"
  >
    <nav aria-label="Primary" class="max-w-7xl mx-auto px-6 flex items-center justify-between">
      <!-- Brand Logo -->
      <NuxtLink to="/" class="flex items-center space-x-2.5 group relative z-[100]">
        <div class="w-9 h-9 bg-brand-primary rounded-xl p-1.5 shadow-sm group-hover:scale-105 transition-transform duration-300">
          <img src="/favicon.png" alt="Junaidi" class="w-full h-full rounded object-contain">
        </div>
        <span class="text-xl font-black text-brand-ink tracking-tight">
          Junaidi<span class="text-brand-primary">.</span>
        </span>
      </NuxtLink>

      <!-- Clean Desktop Text Navigation -->
      <div class="hidden lg:flex items-center space-x-8">
        <NuxtLink
          v-for="item in t.nav.items"
          :key="item.to"
          :to="item.to"
          class="text-sm font-semibold transition-colors duration-200 relative py-1"
          :class="
            isActiveRoute(item.to)
              ? 'text-brand-primary font-extrabold'
              : 'text-brand-ink-muted hover:text-brand-ink'
          "
        >
          <span>{{ item.label }}</span>
          <span
            v-if="isActiveRoute(item.to)"
            class="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-brand-accent"
          ></span>
        </NuxtLink>
      </div>

      <!-- Language Switcher, Quick Search, Pill CTA & Mobile Trigger -->
      <div class="flex items-center space-x-2.5 sm:space-x-3 relative z-[100]">
        <button
          type="button"
          aria-label="Quick Search (Ctrl+/)"
          class="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-white/85 hover:bg-white text-brand-ink-muted hover:text-brand-primary shadow-2xs transition-colors cursor-pointer"
          @click="quickSearchOpen = true"
        >
          <i class="fa-solid fa-magnifying-glass text-xs"></i>
          <span class="hidden md:inline font-mono text-[10px] font-bold text-brand-ink-muted/80 bg-brand-surface px-1.5 py-0.5 rounded">
            ⌘/
          </span>
        </button>

        <div class="hidden sm:flex bg-brand-surface-muted p-1 rounded-full items-center">
          <button
            type="button"
            :class="lang === 'id' ? 'bg-white shadow-sm text-brand-primary' : 'text-brand-ink-muted hover:text-brand-ink'"
            class="px-3 py-1 rounded-full text-[11px] font-bold transition-all uppercase tracking-wider"
            @click="setLang('id')"
          >
            ID
          </button>
          <button
            type="button"
            :class="lang === 'en' ? 'bg-white shadow-sm text-brand-primary' : 'text-brand-ink-muted hover:text-brand-ink'"
            class="px-3 py-1 rounded-full text-[11px] font-bold transition-all uppercase tracking-wider"
            @click="setLang('en')"
          >
            EN
          </button>
        </div>

        <NuxtLink
          to="/contact"
          class="hidden lg:inline-flex items-center space-x-2.5 pl-5 pr-2 py-2 bg-brand-primary hover:bg-brand-primary-hover text-white rounded-full text-xs font-bold tracking-wide transition-all duration-300 shadow-sm"
        >
          <span>{{ t.nav.hireMe }}</span>
          <span class="w-7 h-7 rounded-full bg-brand-accent text-brand-ink flex items-center justify-center">
            <i class="fa-solid fa-arrow-right text-[10px]"></i>
          </span>
        </NuxtLink>

        <!-- Mobile Menu Toggle -->
        <button
          type="button"
          :aria-label="t.nav.toggleMenu"
          :aria-expanded="mobileMenuOpen"
          class="lg:hidden w-10 h-10 rounded-full bg-white/90 shadow-sm flex flex-col items-center justify-center space-y-1.5"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <span class="w-5 h-0.5 bg-brand-ink rounded-full transition-all duration-300" :class="mobileMenuOpen ? 'rotate-45 translate-y-2' : ''"></span>
          <span class="w-5 h-0.5 bg-brand-ink rounded-full transition-all duration-300" :class="mobileMenuOpen ? 'opacity-0' : ''"></span>
          <span class="w-5 h-0.5 bg-brand-ink rounded-full transition-all duration-300" :class="mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''"></span>
        </button>
      </div>
    </nav>

    <!-- Mobile Menu Overlay -->
    <Transition
      enter-active-class="transition ease-out duration-300"
      enter-from-class="opacity-0 -translate-y-6"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition ease-in duration-200"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-6"
    >
      <div
        v-if="mobileMenuOpen"
        class="fixed inset-0 min-h-screen w-full bg-brand-surface z-[80] flex flex-col justify-between pt-24 pb-10 px-6 lg:hidden overflow-y-auto"
      >
        <!-- Navigation Items -->
        <div class="flex flex-col space-y-2 max-w-md w-full mx-auto">
          <NuxtLink
            v-for="(item, index) in t.nav.items"
            :key="item.to"
            :to="item.to"
            class="flex items-center justify-between px-5 py-3.5 rounded-2xl transition-all"
            :class="
              isActiveRoute(item.to)
                ? 'bg-brand-primary text-white shadow-sm'
                : 'text-brand-ink hover:bg-white/80'
            "
            @click="mobileMenuOpen = false"
          >
            <span class="flex items-center space-x-3.5">
              <span
                class="font-mono text-xs font-bold"
                :class="isActiveRoute(item.to) ? 'text-brand-accent' : 'text-brand-ink-muted'"
              >
                {{ String(index + 1).padStart(2, '0') }}
              </span>
              <span class="text-lg font-black tracking-tight">{{ item.label }}</span>
            </span>
            <i
              class="fa-solid fa-arrow-right text-xs"
              :class="isActiveRoute(item.to) ? 'text-brand-accent' : 'text-brand-ink-muted/40'"
            ></i>
          </NuxtLink>
        </div>

        <!-- Bottom Bar: Language Switcher + CTA -->
        <div class="max-w-md w-full mx-auto pt-8 flex flex-col gap-4">
          <div class="flex items-center justify-between bg-white rounded-2xl p-3 shadow-xs">
            <span class="font-mono text-[11px] font-bold uppercase tracking-widest text-brand-ink-muted pl-2">
              Language
            </span>
            <div class="flex items-center space-x-1 bg-brand-surface-muted p-1 rounded-full">
              <button
                type="button"
                :class="lang === 'id' ? 'bg-white text-brand-primary shadow-sm' : 'text-brand-ink-muted'"
                class="px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-wider transition-all"
                @click="setLang('id')"
              >
                {{ t.nav.langId }}
              </button>
              <button
                type="button"
                :class="lang === 'en' ? 'bg-white text-brand-primary shadow-sm' : 'text-brand-ink-muted'"
                class="px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-wider transition-all"
                @click="setLang('en')"
              >
                {{ t.nav.langEn }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>

    <QuickSearchModal :open="quickSearchOpen" @close="quickSearchOpen = false" />
  </header>
</template>
