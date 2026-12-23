<script setup lang="ts">
const route = useRoute()
const { lang, setLang, t } = useLang()
const mobileMenuOpen = ref(false)
const scrolled = ref(false)

const isDarkHeroTop = computed(() => route.path === '/' && !scrolled.value)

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
  <header class="fixed top-0 inset-x-0 z-50 transition-all duration-500 pointer-events-none" :class="scrolled ? 'pt-3 px-4 sm:px-6' : 'pt-4 px-4 sm:px-6'">
    <nav
      aria-label="Primary"
      class="mx-auto transition-all duration-500 pointer-events-auto flex items-center justify-between"
      :class="
        scrolled
          ? 'max-w-5xl rounded-full bg-white/85 backdrop-blur-xl px-4 sm:px-5 py-2 shadow-[0_10px_35px_rgba(15,23,42,0.08)]'
          : 'max-w-7xl rounded-full bg-transparent px-2 py-1.5'
      "
    >
      <!-- Brand Logo -->
      <NuxtLink to="/" class="flex items-center space-x-2.5 group relative z-[100] pl-1">
        <div class="w-9 h-9 bg-[#FF2D20] rounded-xl p-1.5 shadow-md shadow-red-500/20 group-hover:scale-105 group-hover:rotate-6 transition-all duration-300">
          <img src="/favicon.png" alt="Junaidi" class="w-full h-full rounded object-contain">
        </div>
        <span
          class="text-lg font-black tracking-tight transition-colors duration-300"
          :class="isDarkHeroTop && !mobileMenuOpen ? 'text-white' : 'text-[#1a202c]'"
        >
          Junaidi<span class="text-[#FF2D20]">.</span>
        </span>
      </NuxtLink>

      <!-- Desktop Floating Pill Navigation -->
      <div
        class="hidden lg:flex items-center gap-1 rounded-full p-1 transition-all duration-300"
        :class="
          scrolled
            ? 'bg-gray-100/70'
            : isDarkHeroTop
              ? 'bg-white/[0.08] backdrop-blur-xl'
              : 'bg-white/80 backdrop-blur-xl shadow-[0_8px_28px_rgba(15,23,42,0.05)]'
        "
      >
        <NuxtLink
          v-for="item in t.nav.items"
          :key="item.to"
          :to="item.to"
          class="px-4 py-2 rounded-full text-[11px] font-bold tracking-[0.14em] uppercase transition-all duration-300"
          :class="
            isActiveRoute(item.to)
              ? isDarkHeroTop
                ? 'bg-white text-[#0B0F19] shadow-sm'
                : 'bg-[#1a202c] text-white shadow-sm'
              : isDarkHeroTop
                ? 'text-gray-300 hover:text-white hover:bg-white/10'
                : 'text-gray-500 hover:text-[#1a202c] hover:bg-white/70'
          "
        >
          {{ item.label }}
        </NuxtLink>
      </div>

      <!-- Language Switcher, CTA & Mobile Trigger -->
      <div class="flex items-center space-x-3 relative z-[100]">
        <!-- Language Toggle -->
        <div
          class="hidden sm:flex p-1 rounded-full items-center transition-colors duration-300"
          :class="isDarkHeroTop ? 'bg-white/[0.08]' : 'bg-gray-100/80'"
        >
          <button
            type="button"
            :class="
              lang === 'id'
                ? 'bg-white shadow-sm text-[#FF2D20]'
                : isDarkHeroTop
                  ? 'text-gray-300 hover:text-white'
                  : 'text-gray-400 hover:text-gray-700'
            "
            class="px-3 py-1.5 rounded-full text-[10px] font-black transition-all uppercase tracking-widest"
            @click="setLang('id')"
          >
            ID
          </button>
          <button
            type="button"
            :class="
              lang === 'en'
                ? 'bg-white shadow-sm text-[#FF2D20]'
                : isDarkHeroTop
                  ? 'text-gray-300 hover:text-white'
                  : 'text-gray-400 hover:text-gray-700'
            "
            class="px-3 py-1.5 rounded-full text-[10px] font-black transition-all uppercase tracking-widest"
            @click="setLang('en')"
          >
            EN
          </button>
        </div>

        <!-- Hire Me CTA -->
        <NuxtLink
          to="/contact"
          class="hidden lg:inline-flex px-5 py-2.5 bg-[#FF2D20] text-white rounded-full text-[11px] items-center space-x-2 font-black uppercase tracking-[0.14em] shadow-md shadow-red-500/25 hover:bg-white hover:text-[#1a202c] transition-all duration-300"
        >
          <span>{{ t.nav.hireMe }}</span>
          <i class="fa-solid fa-arrow-right text-[9px]"></i>
        </NuxtLink>

        <!-- Mobile Menu Toggle -->
        <button
          type="button"
          :aria-label="t.nav.toggleMenu"
          :aria-expanded="mobileMenuOpen"
          class="lg:hidden w-10 h-10 rounded-full backdrop-blur-md shadow-sm flex flex-col items-center justify-center space-y-1.5 transition-colors"
          :class="isDarkHeroTop && !mobileMenuOpen ? 'bg-white/10' : 'bg-white/90'"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <span
            class="w-5 h-0.5 rounded-full transition-all duration-300"
            :class="[
              isDarkHeroTop && !mobileMenuOpen ? 'bg-white' : 'bg-[#1a202c]',
              mobileMenuOpen ? 'rotate-45 translate-y-2' : '',
            ]"
          ></span>
          <span
            class="w-5 h-0.5 rounded-full transition-all duration-300"
            :class="[
              isDarkHeroTop && !mobileMenuOpen ? 'bg-white' : 'bg-[#1a202c]',
              mobileMenuOpen ? 'opacity-0' : '',
            ]"
          ></span>
          <span
            class="w-5 h-0.5 rounded-full transition-all duration-300"
            :class="[
              isDarkHeroTop && !mobileMenuOpen ? 'bg-white' : 'bg-[#1a202c]',
              mobileMenuOpen ? '-rotate-45 -translate-y-2' : '',
            ]"
          ></span>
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
        class="fixed inset-0 min-h-screen w-full bg-white/95 backdrop-blur-xl z-[80] flex flex-col justify-center items-center lg:hidden pointer-events-auto"
      >
        <div class="flex flex-col items-center space-y-5 uppercase">
          <NuxtLink
            v-for="item in t.nav.items"
            :key="item.to"
            :to="item.to"
            class="px-6 py-2.5 rounded-full text-xl font-black transition-all tracking-tight"
            :class="isActiveRoute(item.to) ? 'bg-[#1a202c] text-white' : 'text-[#1a202c] hover:text-[#FF2D20]'"
            @click="mobileMenuOpen = false"
          >
            {{ item.label }}
          </NuxtLink>

          <NuxtLink
            to="/contact"
            class="mt-2 px-8 py-3.5 bg-[#FF2D20] text-white rounded-full text-xs font-black uppercase tracking-[0.2em] shadow-lg shadow-red-500/20"
            @click="mobileMenuOpen = false"
          >
            {{ t.nav.hireMe }}
          </NuxtLink>

          <div class="pt-6 flex items-center space-x-3 bg-gray-100 p-1.5 rounded-full">
            <button
              type="button"
              :class="lang === 'id' ? 'bg-white text-[#FF2D20] shadow-sm' : 'text-gray-500'"
              class="px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] transition-all"
              @click="setLang('id')"
            >
              {{ t.nav.langId }}
            </button>
            <button
              type="button"
              :class="lang === 'en' ? 'bg-white text-[#FF2D20] shadow-sm' : 'text-gray-500'"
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
