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

const openQuickSearch = () => {
  mobileMenuOpen.value = false
  quickSearchOpen.value = true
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
    class="fixed top-0 inset-x-0 z-[60] transition-[padding,background-color,box-shadow] duration-200"
    :class="
      mobileMenuOpen
        ? 'bg-brand-surface py-3'
        : scrolled
          ? 'bg-brand-surface/95 backdrop-blur-md py-3 shadow-[0_8px_30px_rgba(22,27,24,0.06)]'
          : 'bg-transparent py-4 sm:py-5'
    "
  >
    <nav aria-label="Primary" class="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3">
      <!-- Brand Logo -->
      <NuxtLink to="/" class="relative z-[100] shrink-0" @click="mobileMenuOpen = false">
        <BrandLogo />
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

      <!-- Unified Utility Capsule, Pill CTA & Mobile Trigger -->
      <div class="flex items-center space-x-1.5 sm:space-x-2.5 relative z-[100] shrink-0">
        <div class="inline-flex items-center h-10 p-1 rounded-full bg-white/85 shadow-2xs gap-0.5">
          <button
            type="button"
            aria-label="Quick Search (Ctrl+/)"
            class="inline-flex items-center space-x-1.5 px-2.5 h-8 rounded-full hover:bg-brand-surface text-brand-ink-muted hover:text-brand-primary transition-colors cursor-pointer"
            @click="openQuickSearch"
          >
            <i class="fa-solid fa-magnifying-glass text-xs"></i>
            <span class="hidden md:inline text-[10px] font-bold text-brand-ink-muted/80 bg-brand-surface px-1.5 py-0.5 rounded">
              ⌘/
            </span>
          </button>

          <ThemeCustomizer />

          <div class="hidden sm:flex items-center h-8 bg-brand-surface-muted p-0.5 rounded-full ml-0.5">
            <button
              type="button"
              :class="lang === 'id' ? 'bg-white shadow-2xs text-brand-primary' : 'text-brand-ink-muted hover:text-brand-ink'"
              class="inline-flex items-center space-x-1.5 px-2.5 h-7 rounded-full text-[10px] font-bold transition-all uppercase tracking-wider cursor-pointer"
              @click="setLang('id')"
            >
              <svg viewBox="0 0 20 20" class="w-3.5 h-3.5 rounded-full shrink-0 ring-1 ring-black/10" aria-hidden="true">
                <rect width="20" height="10" fill="#CE1126" />
                <rect y="10" width="20" height="10" fill="#FFFFFF" />
              </svg>
              <span>ID</span>
            </button>
            <button
              type="button"
              :class="lang === 'en' ? 'bg-white shadow-2xs text-brand-primary' : 'text-brand-ink-muted hover:text-brand-ink'"
              class="inline-flex items-center space-x-1.5 px-2.5 h-7 rounded-full text-[10px] font-bold transition-all uppercase tracking-wider cursor-pointer"
              @click="setLang('en')"
            >
              <svg viewBox="0 0 20 20" class="w-3.5 h-3.5 rounded-full shrink-0 ring-1 ring-black/10" aria-hidden="true">
                <rect width="20" height="20" fill="#012169" />
                <path d="M0 0L20 20M20 0L0 20" stroke="#FFFFFF" stroke-width="3.2" />
                <path d="M0 0L20 20M20 0L0 20" stroke="#C8102E" stroke-width="1.6" />
                <path d="M10 0V20M0 10H20" stroke="#FFFFFF" stroke-width="5.2" />
                <path d="M10 0V20M0 10H20" stroke="#C8102E" stroke-width="3" />
              </svg>
              <span>EN</span>
            </button>
          </div>
        </div>

        <NuxtLink
          to="/contact"
          class="group/cta hidden lg:inline-flex items-center space-x-2.5 h-10 pl-5 pr-1.5 bg-brand-primary hover:bg-brand-primary-hover text-white rounded-full text-xs font-bold tracking-wide transition-all duration-300 shadow-sm hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(30,58,138,0.22)]"
        >
          <span>{{ t.nav.hireMe }}</span>
          <span class="w-7 h-7 rounded-full bg-brand-accent text-brand-ink flex items-center justify-center transition-transform duration-300 group-hover/cta:scale-105 group-hover/cta:-rotate-12">
            <i class="fa-solid fa-arrow-right text-[10px] transition-transform duration-300 group-hover/cta:translate-x-0.5"></i>
          </span>
        </NuxtLink>

        <!-- Mobile Menu Toggle -->
        <button
          type="button"
          :aria-label="t.nav.toggleMenu"
          :aria-expanded="mobileMenuOpen"
          aria-controls="mobile-nav-menu"
          class="lg:hidden relative w-10 h-10 rounded-full bg-white/90 shadow-sm flex items-center justify-center cursor-pointer shrink-0"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <span
            class="absolute w-5 h-0.5 bg-brand-ink rounded-full transition-all duration-300"
            :class="mobileMenuOpen ? 'rotate-45 translate-y-0' : '-translate-y-[6px]'"
          ></span>
          <span
            class="absolute w-5 h-0.5 bg-brand-ink rounded-full transition-all duration-300"
            :class="mobileMenuOpen ? 'opacity-0 scale-x-0' : 'opacity-100'"
          ></span>
          <span
            class="absolute w-5 h-0.5 bg-brand-ink rounded-full transition-all duration-300"
            :class="mobileMenuOpen ? '-rotate-45 translate-y-0' : 'translate-y-[6px]'"
          ></span>
        </button>
      </div>
    </nav>

    <!-- Mobile Menu Overlay -->
    <Transition
      enter-active-class="transition ease-out duration-300"
      enter-from-class="opacity-0 -translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition ease-in duration-200"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-4"
    >
      <div
        v-if="mobileMenuOpen"
        id="mobile-nav-menu"
        role="dialog"
        aria-modal="true"
        :aria-label="t.nav.toggleMenu"
        class="fixed inset-0 h-dvh w-full bg-brand-surface z-[80] flex flex-col pt-16 sm:pt-20 lg:hidden"
      >
        <div class="flex-1 overflow-y-auto overscroll-contain flex flex-col justify-between pt-4 pb-[max(2rem,env(safe-area-inset-bottom))] px-4 sm:px-6">
          <!-- Navigation Items -->
          <div class="flex flex-col space-y-1.5 sm:space-y-2 max-w-md w-full mx-auto">
            <NuxtLink
              v-for="(item, index) in t.nav.items"
              :key="item.to"
              :to="item.to"
              class="flex items-center justify-between px-5 py-3 sm:py-3.5 rounded-2xl transition-all"
              :class="
                isActiveRoute(item.to)
                  ? 'bg-brand-primary text-white shadow-sm'
                  : 'text-brand-ink hover:bg-white/80'
              "
              @click="mobileMenuOpen = false"
            >
              <span class="flex items-center space-x-3.5">
                <span
                  class="text-xs font-bold"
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
          <div class="max-w-md w-full mx-auto pt-6 flex flex-col gap-3">
            <div class="flex sm:hidden items-center justify-between bg-white rounded-2xl p-3 shadow-xs">
              <span class="text-[11px] font-bold uppercase tracking-widest text-brand-ink-muted pl-2">
                {{ lang === 'id' ? 'Bahasa' : 'Language' }}
              </span>
              <div class="flex items-center space-x-1 bg-brand-surface-muted p-1 rounded-full">
                <button
                  type="button"
                  :class="lang === 'id' ? 'bg-white text-brand-primary shadow-sm' : 'text-brand-ink-muted'"
                  class="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-black uppercase tracking-wider transition-all cursor-pointer"
                  @click="setLang('id')"
                >
                  <svg viewBox="0 0 20 20" class="w-3.5 h-3.5 rounded-full shrink-0 ring-1 ring-black/10" aria-hidden="true">
                    <rect width="20" height="10" fill="#CE1126" />
                    <rect y="10" width="20" height="10" fill="#FFFFFF" />
                  </svg>
                  <span>{{ t.nav.langId }}</span>
                </button>
                <button
                  type="button"
                  :class="lang === 'en' ? 'bg-white text-brand-primary shadow-sm' : 'text-brand-ink-muted'"
                  class="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-black uppercase tracking-wider transition-all cursor-pointer"
                  @click="setLang('en')"
                >
                  <svg viewBox="0 0 20 20" class="w-3.5 h-3.5 rounded-full shrink-0 ring-1 ring-black/10" aria-hidden="true">
                    <rect width="20" height="20" fill="#012169" />
                    <path d="M0 0L20 20M20 0L0 20" stroke="#FFFFFF" stroke-width="3.2" />
                    <path d="M0 0L20 20M20 0L0 20" stroke="#C8102E" stroke-width="1.6" />
                    <path d="M10 0V20M0 10H20" stroke="#FFFFFF" stroke-width="5.2" />
                    <path d="M10 0V20M0 10H20" stroke="#C8102E" stroke-width="3" />
                  </svg>
                  <span>{{ t.nav.langEn }}</span>
                </button>
              </div>
            </div>

            <NuxtLink
              to="/contact"
              class="flex items-center justify-between w-full h-12 pl-6 pr-2 bg-brand-primary hover:bg-brand-primary-hover text-white rounded-full text-sm font-bold tracking-wide transition-all shadow-sm active:scale-[0.98]"
              @click="mobileMenuOpen = false"
            >
              <span>{{ t.nav.hireMe }}</span>
              <span class="w-8 h-8 rounded-full bg-brand-accent text-brand-ink flex items-center justify-center">
                <i class="fa-solid fa-arrow-right text-xs"></i>
              </span>
            </NuxtLink>
          </div>
        </div>
      </div>
    </Transition>

    <QuickSearchModal :open="quickSearchOpen" @close="quickSearchOpen = false" />
  </header>
</template>
