<script setup lang="ts">
defineProps<{
  experiences: Array<{
    title: string
    company: string
    period: string
    logo: string
    company_desc: { id: string; en: string }
    points: { id: string[]; en: string[] }
  }>
}>()

const { lang } = useLang()
const sliderRef = ref<HTMLElement | null>(null)

const scrollNext = () => sliderRef.value?.scrollBy({ left: 400, behavior: 'smooth' })
const scrollPrev = () => sliderRef.value?.scrollBy({ left: -400, behavior: 'smooth' })
</script>

<template>
  <section id="experiences" class="py-32 bg-white relative overflow-hidden">
    <!-- Background ornament -->
    <div class="absolute top-40 right-0 opacity-[0.02] -rotate-12 translate-x-20 pointer-events-none">
      <i class="devicon-laravel-plain text-[15rem]"></i>
    </div>

    <div class="max-w-7xl mx-auto px-6">
      <div class="flex flex-col md:flex-row md:items-end justify-between mb-16 text-outfit">
        <div>
          <h2 class="text-5xl lg:text-6xl font-black text-[#1a202c] mb-6 tracking-tight">
            {{ lang === 'id' ? 'Pengalaman Kerja' : 'Work Experiences' }}
          </h2>
          <p class="text-gray-500 max-w-lg text-lg">
            {{ lang === 'id' ? 'Perjalanan profesional saya dalam membangun sistem dan memimpin tim.' : 'My professional journey in building systems and leading teams.' }}
          </p>
        </div>

        <!-- Slider Controls -->
        <div class="flex items-center space-x-4 mt-8 md:mt-0">
          <button @click="scrollPrev" class="w-14 h-14 rounded-2xl border border-gray-100 flex items-center justify-center text-[#1a202c] hover:bg-[#FF2D20] hover:text-white hover:border-[#FF2D20] transition-all duration-300">
            <i class="fa-solid fa-chevron-left"></i>
          </button>
          <button @click="scrollNext" class="w-14 h-14 rounded-2xl border border-gray-100 flex items-center justify-center text-[#1a202c] hover:bg-[#FF2D20] hover:text-white hover:border-[#FF2D20] transition-all duration-300">
            <i class="fa-solid fa-chevron-right"></i>
          </button>
        </div>
      </div>

      <!-- Horizontal Slider Container -->
      <div ref="sliderRef" class="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-12 -mx-6 px-6 gap-6 lg:gap-8">
        <div
          v-for="(exp, index) in experiences"
          :key="index"
          class="shrink-0 w-full sm:w-[480px] snap-start h-full group relative"
        >
          <div class="bg-gray-50 p-10 rounded-[40px] hover:bg-white hover:shadow-2xl hover:shadow-orange-100/50 transition-all duration-500 h-[520px] lg:h-[580px] flex flex-col relative overflow-hidden border border-transparent hover:border-gray-100">
            <!-- Straight Hover Accent -->
            <div class="absolute left-0 top-0 bottom-0 w-1.5 bg-[#FF2D20] scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top"></div>

            <!-- Number indicator -->
            <span class="absolute top-10 right-10 text-5xl font-black text-gray-200/40 group-hover:text-[#FF2D20]/10 transition-colors pointer-events-none select-none italic">{{ String(index + 1).padStart(2, '0') }}</span>

            <div class="flex items-center space-x-6 mb-10">
              <div v-if="exp.logo" class="shrink-0 w-20 h-20 bg-white rounded-3xl border border-gray-100 p-3 flex items-center justify-center shadow-sm">
                <img :src="exp.logo" :alt="exp.company" class="max-w-full max-h-full object-contain">
              </div>
              <div v-else class="shrink-0 w-20 h-20 bg-gray-100 rounded-3xl border border-gray-200 p-2 flex items-center justify-center text-gray-300">
                <i class="fa-solid fa-building text-3xl"></i>
              </div>

              <div>
                <span class="inline-block px-4 py-1.5 bg-orange-50 text-[#FF2D20] text-[10px] font-black uppercase tracking-widest rounded-full mb-3">{{ exp.period }}</span>
                <h3 class="text-3xl font-black text-[#1a202c] tracking-tight group-hover:text-[#FF2D20] transition-colors leading-tight">{{ exp.title }}</h3>
              </div>
            </div>

            <div class="mb-8">
              <p class="text-[#1a202c] font-black text-xl mb-1">{{ exp.company }}</p>
              <p class="text-[#FF2D20] font-bold text-sm">{{ lang === 'id' ? exp.company_desc.id : exp.company_desc.en }}</p>
            </div>

            <div class="overflow-y-auto pr-4 scrollbar-thin">
              <ul class="space-y-5 flex-1">
                <li
                  v-for="(point, pIdx) in (lang === 'id' ? exp.points.id : exp.points.en)"
                  :key="pIdx"
                  class="flex items-start space-x-4 text-gray-600 text-base leading-relaxed"
                >
                  <span class="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#FF2D20] shrink-0"></span>
                  <span>{{ point }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Instruction for Touch Users -->
      <div class="mt-10 lg:hidden text-center flex items-center justify-center space-x-3">
        <i class="fa-solid fa-arrow-left text-[#FF2D20]/40 text-xs animate-pulse"></i>
        <p class="text-gray-400 text-xs font-bold uppercase tracking-widest animate-pulse">{{ lang === 'id' ? 'Geser untuk melihat lainnya' : 'Swipe to see more' }}</p>
        <i class="fa-solid fa-arrow-right text-[#FF2D20]/40 text-xs animate-pulse"></i>
      </div>
    </div>
  </section>
</template>
