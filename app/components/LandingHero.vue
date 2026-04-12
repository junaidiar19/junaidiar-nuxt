<script setup lang="ts">
defineProps<{ years: number }>()

const { lang } = useLang()

const active = ref(0)
const itemsId = [
  { title: 'Fullstack Developer', desc: 'Solusi Web ', accent: 'End-to-End' },
  { title: 'Laravel Expert', desc: 'Membangun Sistem ', accent: 'Terukur' },
  { title: 'Coding with AI', desc: 'Meningkatkan Efisiensi ', accent: 'Engineering' },
  { title: 'Engineering Leader', desc: 'Membimbing Tim ', accent: 'Berdampak' },
]
const itemsEn = [
  { title: 'Fullstack Developer', desc: 'End-to-End ', accent: 'Web Solutions' },
  { title: 'Laravel Expert', desc: 'Building ', accent: 'Scalable Systems' },
  { title: 'Coding with AI', desc: 'Boosting ', accent: 'Engineering Efficiency' },
  { title: 'Engineering Leader', desc: 'Leading ', accent: 'High-Impact Teams' },
]

const currentItems = computed(() => lang.value === 'id' ? itemsId : itemsEn)

onMounted(() => {
  setInterval(() => {
    active.value = (active.value + 1) % itemsEn.length
  }, 3000)
})
</script>

<template>
  <section class="relative pt-40 pb-16 overflow-hidden">
    <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20">
      <div class="order-2 lg:order-1">
        <div class="inline-flex items-center space-x-2 bg-red-50 text-[#FF2D20] px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase mb-8 border border-red-100 shadow-sm animate-pulse">
          <span class="relative flex h-2 w-2">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span class="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
          </span>
          <span>{{ lang === 'id' ? 'Tersedia untuk Proyek Baru' : 'Available for New Projects' }}</span>
        </div>

        <h1 class="text-5xl lg:text-7xl font-extrabold text-[#1a202c] leading-[1.1] mb-8 tracking-tight h-[200px] md:h-[320px]">
          <div class="relative overflow-hidden h-full">
            <TransitionGroup
              enter-active-class="transition ease-out duration-500"
              enter-from-class="opacity-0 translate-y-8"
              enter-to-class="opacity-100 translate-y-0"
              leave-active-class="transition ease-in duration-300"
              leave-from-class="opacity-100 translate-y-0"
              leave-to-class="opacity-0 -translate-y-8"
            >
              <div
                v-for="(item, index) in currentItems"
                :key="index"
                v-show="active === index"
                class="absolute top-0 left-0 w-full"
              >
                <span>{{ item.title }}</span> | <br />
                <span class="text-gray-400 font-medium">{{ item.desc }}</span>
                <span class="orange-text-gradient">{{ item.accent }}</span>.
              </div>
            </TransitionGroup>
          </div>
        </h1>

        <p class="text-lg text-gray-500 leading-relaxed mb-12 max-w-xl">
          <span v-if="lang === 'id'">Saya membantu bisnis merampingkan operasional, mengotomatisasi proses, dan membuat keputusan yang lebih baik melalui sistem yang terstruktur dengan baik.</span>
          <span v-else>I help businesses streamline operations, automate processes, and make better decisions through well-structured systems.</span>
        </p>

        <div class="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
          <a href="#contact" class="w-full sm:w-auto px-10 py-5 orange-gradient text-white rounded-2xl font-bold shadow-xl shadow-red-200 hover:shadow-red-300 hover:-translate-y-1 transition-all text-center">
            {{ lang === 'id' ? 'Bekerjasama' : "Let's Work Together" }}
          </a>
          <a href="#projects" class="w-full sm:w-auto px-10 py-5 bg-white text-[#1a202c] border border-gray-200 rounded-2xl font-bold hover:bg-gray-50 transition-all text-center">
            {{ lang === 'id' ? 'Lihat Portofolio' : 'View My Work' }}
          </a>
        </div>
      </div>

      <div class="order-1 lg:order-2 flex flex-col items-center">
        <div class="relative mb-12">
          <div class="photo-frame">
            <div class="w-72 h-80 sm:w-80 sm:h-96 lg:w-[450px] lg:h-[550px] bg-white rounded-[40px] shadow-2xl overflow-hidden relative group">
              <img src="/img/photo-profile.png" alt="Junaidi Abdul Rahman" class="w-full h-full object-cover group-hover:grayscale-0 transition-all duration-500 scale-105 group-hover:scale-100">
              <div class="absolute inset-0 bg-black/10 opacity-60"></div>
              <div class="absolute bottom-10 left-10 text-white">
                <p class="text-xs font-bold tracking-widest uppercase mb-1 opacity-80">{{ lang === 'id' ? 'Sedang Berada Di' : 'Currently Staying In' }}</p>
                <h3 class="text-2xl font-bold tracking-tight">Yogyakarta, Indonesia</h3>
              </div>
            </div>

            <!-- Floating Tech Icons -->
            <div class="absolute -top-10 -right-10 w-20 h-20 bg-white rounded-3xl shadow-xl flex items-center justify-center text-[#FF2D20] text-4xl animate-bounce" style="animation-duration: 3s;">
              <i class="devicon-laravel-original"></i>
            </div>
            <div class="absolute bottom-20 -left-12 w-24 h-24 bg-white rounded-[32px] shadow-xl flex items-center justify-center text-[#41B883] text-5xl animate-bounce" style="animation-duration: 4s; animation-delay: 0.5s;">
              <i class="devicon-vuejs-plain"></i>
            </div>
            <div class="absolute -bottom-6 right-10 w-16 h-16 bg-white rounded-2xl shadow-xl flex items-center justify-center text-[#38BDF8] text-3xl animate-bounce" style="animation-duration: 3.5s; animation-delay: 1s;">
              <i class="devicon-tailwindcss-original"></i>
            </div>
          </div>
        </div>

        <!-- Stats Bar -->
        <div class="px-10 py-6 rounded-[32px] shadow-xl shadow-gray-100/50 flex items-center space-x-8">
          <div class="flex items-center space-x-4">
            <span class="text-4xl font-black text-[#1a202c]">{{ years }}+</span>
            <div class="h-8 w-px bg-gray-100"></div>
            <span class="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none whitespace-pre-line">{{ lang === 'id' ? 'Tahun\nPengalaman' : 'Years Of\nExperience' }}</span>
          </div>
          <div class="flex items-center space-x-4">
            <span class="text-4xl font-black text-[#1a202c]">30+</span>
            <div class="h-8 w-px bg-gray-100"></div>
            <span class="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none whitespace-pre-line">{{ lang === 'id' ? 'Proyek\nSelesai' : 'Projects\nCompleted' }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
