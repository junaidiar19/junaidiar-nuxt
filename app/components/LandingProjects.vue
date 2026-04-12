<script setup lang="ts">
defineProps<{
  projects: Array<{
    title: string
    tag: string
    url: string
    image: string
    problem: { id: string; en: string }
    solution: { id: string; en: string }
    impact: { id: string[]; en: string[] }
  }>
}>()

const { lang } = useLang()

const getHostname = (url: string) => {
  try {
    return new URL(url).hostname
  } catch {
    return url
  }
}
</script>

<template>
  <section id="projects" class="py-32 bg-gray-50/30">
    <div class="max-w-7xl mx-auto px-6">
      <div class="text-center mb-24">
        <span class="inline-block px-4 py-2 bg-red-50 text-[#FF2D20] rounded-lg text-xs font-black uppercase tracking-widest mb-4">
          {{ lang === 'id' ? 'STUDI KASUS' : 'CASE STUDIES' }}
        </span>
        <h2 class="text-5xl lg:text-6xl font-black text-[#1a202c] tracking-tight">
          {{ lang === 'id' ? 'Proyek Pilihan' : 'Featured Projects' }}
        </h2>
      </div>

      <div class="space-y-32">
        <div
          v-for="(project, index) in projects"
          :key="index"
          class="flex flex-col gap-16 lg:gap-24 items-center group"
          :class="index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'"
        >
          <!-- Project Image/Visual -->
          <div class="w-full lg:w-3/5">
            <div class="relative">
              <div class="aspect-[16/10] bg-white rounded-[40px] overflow-hidden shadow-2xl relative z-10 border border-gray-100 group-hover:-translate-y-2 transition-transform duration-700">
                <img v-if="project.image" :src="project.image" :alt="project.title" class="w-full h-full object-cover">
                <div v-else class="absolute inset-0 flex items-center justify-center bg-gray-50">
                  <i class="devicon-laravel-plain text-[140px] text-[#FF2D20]/10"></i>
                </div>
              </div>
              <!-- Decorative background element -->
              <div class="absolute -inset-4 bg-gradient-to-br from-[#FF2D20]/20 to-transparent blur-2xl -z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            </div>
          </div>

          <!-- Project Content -->
          <div class="w-full lg:w-2/5 text-outfit">
            <span class="text-xs font-black text-[#FF2D20] tracking-[0.3em] uppercase mb-4 block">{{ project.tag }}</span>
            <h3 class="text-4xl lg:text-5xl font-black text-[#1a202c] mb-8 tracking-tight leading-tight">{{ project.title }}</h3>

            <div class="space-y-10">
              <!-- Challenge -->
              <div class="relative pl-8 border-l-2 border-gray-100 group-hover:border-[#FF2D20]/30 transition-colors">
                <h4 class="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">{{ lang === 'id' ? 'Tantangan Utama' : 'Core Challenge' }}</h4>
                <p class="text-gray-600 text-lg leading-relaxed">{{ lang === 'id' ? project.problem.id : project.problem.en }}</p>
              </div>

              <!-- Solution -->
              <div class="relative pl-8 border-l-2 border-gray-100 group-hover:border-[#FF2D20] transition-colors">
                <h4 class="text-[10px] font-black text-[#FF2D20] uppercase tracking-widest mb-3">{{ lang === 'id' ? 'Arsitektur & Solusi' : 'Solution & Architecture' }}</h4>
                <p class="text-[#1a202c] text-lg leading-relaxed font-bold">{{ lang === 'id' ? project.solution.id : project.solution.en }}</p>
              </div>
            </div>

            <!-- Live Link -->
            <div v-if="project.url" class="mt-12 pt-8 border-t border-gray-100">
              <a :href="project.url" target="_blank" class="inline-flex items-center space-x-4 group/link">
                <div class="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-[#1a202c] group-hover/link:bg-[#FF2D20] group-hover/link:text-white transition-all duration-300">
                  <i class="fa-solid fa-arrow-up-right-from-square text-sm transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"></i>
                </div>
                <div>
                  <span class="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-0.5">{{ lang === 'id' ? 'LIHAT PROYEK' : 'VISIT PROJECT' }}</span>
                  <span class="text-xs font-black text-[#1a202c] group-hover/link:text-[#FF2D20] transition-colors tracking-tight">{{ getHostname(project.url) }}</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
