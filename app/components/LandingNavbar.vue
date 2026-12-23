<script setup lang="ts">
const route = useRoute()
const { lang, setLang, t } = useLang()
const mobileMenuOpen = ref(false)
const scrolled = ref(false)

const isActiveRoute = (to: string) => {
  if (to === '/') return route.path === '/'
  return route.path === to || route.path.startsWith(`${to}/`)
}

const handleScroll = () => {
  scrolled.value = window.scrollY > 24
}

const handleKeydown = (event: KeyboardEvent) => {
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

      <!-- Language Switcher, Pill CTA & Mobile Trigger -->
      <div class="flex items-center space-x-3 relative z-[100]">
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
        class="fixed inset-0 min-h-screen w-full bg-brand-surface/98 backdrop-blur-xl z-[80] flex flex-col justify-center items-center lg:hidden"
      >
        <div class="flex flex-col items-center space-y-5">
          <NuxtLink
            v-for="item in t.nav.items"
            :key="item.to"
            :to="item.to"
            class="px-6 py-2 rounded-full text-xl font-black transition-all tracking-tight"
            :class="isActiveRoute(item.to) ? 'bg-brand-primary text-white' : 'text-brand-ink hover:text-brand-primary'"
            @click="mobileMenuOpen = false"
          >
            {{ item.label }}
          </NuxtLink>

          <NuxtLink
            to="/contact"
            class="mt-2 inline-flex items-center space-x-2.5 pl-6 pr-2.5 py-2.5 bg-brand-primary text-white rounded-full text-xs font-bold uppercase tracking-widest"
            @click="mobileMenuOpen = false"
          >
            <span>{{ t.nav.hireMe }}</span>
            <span class="w-7 h-7 rounded-full bg-brand-accent text-brand-ink flex items-center justify-center">
              <i class="fa-solid fa-arrow-right text-[10px]"></i>
            </span>
          </NuxtLink>

          <div class="pt-6 flex items-center space-x-2 bg-brand-surface-muted p-1.5 rounded-full">
            <button
              type="button"
              :class="lang === 'id' ? 'bg-white text-brand-primary shadow-sm' : 'text-brand-ink-muted'"
              class="px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] transition-all"
              @click="setLang('id')"
            >
              {{ t.nav.langId }}
            </button>
            <button
              type="button"
              :class="lang === 'en' ? 'bg-white text-brand-primary shadow-sm' : 'text-brand-ink-muted'"
              class="px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] transition-all"
              @click="setLang('en')"
            >
              {{ t.nav.langEn }}
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </header>
</template>
