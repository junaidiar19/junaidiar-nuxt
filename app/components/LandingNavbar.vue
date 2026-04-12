<script setup lang="ts">
const { lang, setLang } = useLang()

const scrolled = ref(false)
const mobileMenuOpen = ref(false)
const activeSection = ref('')

const navItems = [
  { id: 'about', label_id: 'Tentang', label_en: 'About' },
  { id: 'expertise', label_id: 'Keahlian', label_en: 'Expertise' },
  { id: 'experiences', label_id: 'Pengalaman', label_en: 'Experiences' },
  { id: 'projects', label_id: 'Proyek', label_en: 'Projects' },
  { id: 'contact', label_id: 'Kontak', label_en: 'Contact' },
]

const sections = ['about', 'expertise', 'experiences', 'projects', 'contact']

onMounted(() => {
  window.addEventListener('scroll', () => {
    scrolled.value = window.scrollY > 20
    let current = ''
    for (const section of sections) {
      const el = document.getElementById(section)
      if (el && window.scrollY >= el.offsetTop - 100) {
        current = section
      }
    }
    activeSection.value = current
  })

  watch(mobileMenuOpen, (val) => {
    document.body.classList.toggle('overflow-hidden', val)
  })
})
</script>

<template>
  <nav
    :class="{ 'py-4': !scrolled, 'py-3 bg-white/80 backdrop-blur-xl border-b border-gray-100 shadow-sm': scrolled }"
    class="fixed top-0 w-full z-50 transition-all duration-300"
  >
    <div class="max-w-7xl mx-auto px-6 flex items-center justify-between">
      <!-- Logo -->
      <a href="/" class="flex items-center space-x-2 group relative z-[100]">
        <div class="w-10 h-10 bg-red-500 rounded-xl p-1.5 shadow-lg shadow-gray-200 border border-gray-100 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300">
          <img src="/favicon.png" alt="Junaidi" class="w-full h-full rounded object-contain">
        </div>
        <span class="text-xl font-black text-[#1a202c] tracking-tight">Junaidi<span class="text-[#FF2D20]">.</span></span>
      </a>

      <!-- Desktop Navigation -->
      <div class="hidden lg:flex items-center space-x-1 uppercase">
        <a
          v-for="item in navItems"
          :key="item.id"
          :href="'#' + item.id"
          @click="activeSection = item.id"
          class="px-5 py-2 rounded-full text-[10px] font-black tracking-[0.2em] transition-all duration-300 relative group"
          :class="activeSection === item.id ? 'text-[#FF2D20]' : 'text-gray-500 hover:text-[#1a202c]'"
        >
          <span>{{ lang === 'id' ? item.label_id : item.label_en }}</span>
          <span
            class="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#FF2D20] rounded-full transition-all duration-300"
            :class="activeSection === item.id ? 'opacity-100 scale-100' : 'opacity-0 scale-0 group-hover:opacity-50 group-hover:scale-75'"
          ></span>
        </a>
      </div>

      <!-- Language & CTA -->
      <div class="flex items-center space-x-4 lg:space-x-8 relative z-[100]">
        <!-- Language Toggle -->
        <div class="hidden sm:flex bg-gray-100/50 p-1 rounded-xl border border-gray-100 items-center">
          <button
            @click="setLang('id')"
            :class="lang === 'id' ? 'bg-white shadow-sm text-[#FF2D20]' : 'text-gray-400 hover:text-gray-600'"
            class="px-3 py-1.5 rounded-lg text-[10px] font-black transition-all uppercase tracking-widest"
          >ID</button>
          <button
            @click="setLang('en')"
            :class="lang === 'en' ? 'bg-white shadow-sm text-[#FF2D20]' : 'text-gray-400 hover:text-gray-600'"
            class="px-3 py-1.5 rounded-lg text-[10px] font-black transition-all uppercase tracking-widest"
          >EN</button>
        </div>

        <!-- Hire Me Button -->
        <a
          href="#contact"
          class="hidden lg:flex px-6 py-2.5 bg-[#1a202c] text-white rounded-xl text-[10px] items-center space-x-2 font-black uppercase tracking-[0.2em] hover:bg-[#FF2D20] hover:shadow-lg hover:shadow-red-200 transition-all duration-300"
        >
          <span>{{ lang === 'id' ? 'Hubungi Saya' : 'Hire Me' }}</span>
          <i class="fa-solid fa-arrow-right text-[8px]"></i>
        </a>

        <!-- Mobile Menu Toggle -->
        <button @click="mobileMenuOpen = !mobileMenuOpen" class="lg:hidden w-10 h-10 flex flex-col items-center justify-center space-y-1.5">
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
          <a
            v-for="item in navItems"
            :key="item.id"
            :href="'#' + item.id"
            @click="mobileMenuOpen = false; activeSection = item.id"
            class="text-2xl font-black text-[#1a202c] hover:text-[#FF2D20] transition-colors tracking-tighter"
          >{{ lang === 'id' ? item.label_id : item.label_en }}</a>

          <div class="pt-8 flex space-x-6">
            <button @click="setLang('id')" :class="lang === 'id' ? 'text-[#FF2D20]' : 'text-gray-400'" class="text-[10px] font-black uppercase tracking-[0.2em]">Bahasa</button>
            <span class="text-gray-100">|</span>
            <button @click="setLang('en')" :class="lang === 'en' ? 'text-[#FF2D20]' : 'text-gray-400'" class="text-[10px] font-black uppercase tracking-[0.2em]">English</button>
          </div>
        </div>
      </div>
    </Transition>
  </nav>
</template>
