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
  scrolled.value = window.scrollY > 20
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
  <nav
    :class="{ 'py-4': !scrolled, 'py-3 bg-white/80 backdrop-blur-xl border-b border-gray-100 shadow-sm': scrolled }"
    class="fixed top-0 w-full z-50 transition-all duration-300"
  >
    <div class="max-w-7xl mx-auto px-6 flex items-center justify-between">
      <!-- Logo -->
      <NuxtLink to="/" class="flex items-center space-x-2 group relative z-[100]">
        <div class="w-10 h-10 bg-red-500 rounded-xl p-1.5 shadow-lg shadow-gray-200 border border-gray-100 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300">
          <img src="/favicon.png" alt="Junaidi" class="w-full h-full rounded object-contain">
        </div>
        <span class="text-xl font-black text-[#1a202c] tracking-tight">Junaidi<span class="text-[#FF2D20]">.</span></span>
      </NuxtLink>

      <!-- Desktop Navigation -->
      <div class="hidden lg:flex items-center space-x-1 uppercase">
        <NuxtLink
          v-for="item in t.nav.items"
          :key="item.to"
          :to="item.to"
          class="px-5 py-2 rounded-full text-[10px] font-black tracking-[0.2em] transition-all duration-300 relative group"
          :class="isActiveRoute(item.to) ? 'text-[#FF2D20]' : 'text-gray-500 hover:text-[#1a202c]'"
        >
          <span>{{ item.label }}</span>
          <span
            class="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#FF2D20] rounded-full transition-all duration-300"
            :class="isActiveRoute(item.to) ? 'opacity-100 scale-100' : 'opacity-0 scale-0 group-hover:opacity-50 group-hover:scale-75'"
          ></span>
        </NuxtLink>
      </div>

      <!-- Language & CTA -->
      <div class="flex items-center space-x-4 lg:space-x-8 relative z-[100]">
        <!-- Language Toggle -->
        <div class="hidden sm:flex bg-gray-100/50 p-1 rounded-xl border border-gray-100 items-center">
          <button
            type="button"
            :class="lang === 'id' ? 'bg-white shadow-sm text-[#FF2D20]' : 'text-gray-400 hover:text-gray-600'"
            class="px-3 py-1.5 rounded-lg text-[10px] font-black transition-all uppercase tracking-widest"
            @click="setLang('id')"
          >ID</button>
          <button
            type="button"
            :class="lang === 'en' ? 'bg-white shadow-sm text-[#FF2D20]' : 'text-gray-400 hover:text-gray-600'"
            class="px-3 py-1.5 rounded-lg text-[10px] font-black transition-all uppercase tracking-widest"
            @click="setLang('en')"
          >EN</button>
        </div>

        <!-- Hire Me Button -->
        <NuxtLink
          to="/contact"
          class="hidden lg:flex px-6 py-2.5 bg-[#1a202c] text-white rounded-xl text-[10px] items-center space-x-2 font-black uppercase tracking-[0.2em] hover:bg-[#FF2D20] hover:shadow-lg hover:shadow-red-200 transition-all duration-300"
        >
          <span>{{ t.nav.hireMe }}</span>
          <i class="fa-solid fa-arrow-right text-[8px]"></i>
        </NuxtLink>

        <!-- Mobile Menu Toggle -->
        <button
          type="button"
          :aria-label="t.nav.toggleMenu"
          :aria-expanded="mobileMenuOpen"
          class="lg:hidden w-10 h-10 flex flex-col items-center justify-center space-y-1.5"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <span class="w-6 h-0.5 bg-[#1a202c] rounded-full transition-all duration-300" :class="mobileMenuOpen ? 'rotate-45 translate-y-2' : ''"></span>
          <span class="w-6 h-0.5 bg-[#1a202c] rounded-full transition-all duration-300" :class="mobileMenuOpen ? 'opacity-0' : ''"></span>
          <span class="w-6 h-0.5 bg-[#1a202c] rounded-full transition-all duration-300" :class="mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''"></span>
        </button>
      </div>
    </div>

    <!-- Mobile Menu Overlay -->
    <Transition
      enter-active-class="transition ease-out duration-300"
      enter-from-class="opacity-0 -translate-y-full"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition ease-in duration-200"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-full"
    >
      <div
        v-if="mobileMenuOpen"
        class="fixed inset-0 min-h-screen w-full bg-white z-[80] flex flex-col justify-center items-center lg:hidden"
      >
        <div class="flex flex-col items-center space-y-8 uppercase">
          <NuxtLink
            v-for="item in t.nav.items"
            :key="item.to"
            :to="item.to"
            class="text-2xl font-black transition-colors tracking-tighter"
            :class="isActiveRoute(item.to) ? 'text-[#FF2D20]' : 'text-[#1a202c] hover:text-[#FF2D20]'"
            @click="mobileMenuOpen = false"
          >{{ item.label }}</NuxtLink>

          <div class="pt-8 flex space-x-6">
            <button type="button" :class="lang === 'id' ? 'text-[#FF2D20]' : 'text-gray-400'" class="text-[10px] font-black uppercase tracking-[0.2em]" @click="setLang('id')">{{ t.nav.langId }}</button>
            <span class="text-gray-100">|</span>
            <button type="button" :class="lang === 'en' ? 'text-[#FF2D20]' : 'text-gray-400'" class="text-[10px] font-black uppercase tracking-[0.2em]" @click="setLang('en')">{{ t.nav.langEn }}</button>
          </div>
        </div>
      </div>
    </Transition>
  </nav>
</template>
