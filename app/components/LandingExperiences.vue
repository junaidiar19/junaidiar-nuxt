<script setup lang="ts">
import type { Experience } from '~/types/portfolio'

defineProps<{
  experiences: Experience[]
}>()

const { t, localize } = useLang()
const sliderRef = ref<HTMLElement | null>(null)

const scrollNext = () => sliderRef.value?.scrollBy({ left: 400, behavior: 'smooth' })
const scrollPrev = () => sliderRef.value?.scrollBy({ left: -400, behavior: 'smooth' })
</script>

<template>
  <section id="experiences" class="py-28 bg-white relative overflow-hidden">
    <div class="max-w-7xl mx-auto px-6">
      <div class="flex flex-col md:flex-row md:items-end justify-between mb-16 text-outfit">
        <div>
          <h2 class="text-4xl lg:text-6xl font-black text-brand-ink mb-4 tracking-tight">
            {{ t.experiences.title }}
          </h2>
          <p class="text-brand-ink-muted max-w-lg text-lg">
            {{ t.experiences.subtitle }}
          </p>
        </div>

        <!-- Slider Controls -->
        <div class="flex items-center space-x-3 mt-8 md:mt-0">
          <button
            type="button"
            :aria-label="t.experiences.prevAria"
            class="w-12 h-12 rounded-full border border-brand-ink/15 flex items-center justify-center text-brand-ink hover:bg-brand-primary hover:text-white hover:border-brand-primary transition-all duration-300"
            @click="scrollPrev"
          >
            <i class="fa-solid fa-chevron-left"></i>
          </button>
          <button
            type="button"
            :aria-label="t.experiences.nextAria"
            class="w-12 h-12 rounded-full border border-brand-ink/15 flex items-center justify-center text-brand-ink hover:bg-brand-primary hover:text-white hover:border-brand-primary transition-all duration-300"
            @click="scrollNext"
          >
            <i class="fa-solid fa-chevron-right"></i>
          </button>
        </div>
      </div>

      <!-- Horizontal Slider Container -->
      <div ref="sliderRef" class="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-8 -mx-6 px-6 gap-6 lg:gap-8">
        <div
          v-for="(exp, index) in experiences"
          :key="`${exp.company}-${exp.period}`"
          class="shrink-0 w-full sm:w-[460px] snap-start h-full group relative"
        >
          <div class="bg-brand-surface p-8 sm:p-10 rounded-[36px] hover:bg-white hover:shadow-xl transition-all duration-300 h-[500px] lg:h-[540px] flex flex-col relative overflow-hidden border border-brand-ink/5 hover:border-brand-primary/25">
            <!-- Straight Hover Accent -->
            <div class="absolute left-0 top-0 bottom-0 w-1.5 bg-brand-primary scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top"></div>

            <!-- Number indicator -->
            <span class="absolute top-8 right-8 text-4xl font-black text-brand-ink/10 group-hover:text-brand-primary/20 transition-colors pointer-events-none select-none italic">{{ String(index + 1).padStart(2, '0') }}</span>

            <div class="flex items-center space-x-5 mb-8">
              <div v-if="exp.logo" class="shrink-0 w-16 h-16 bg-white rounded-2xl border border-brand-ink/5 p-2.5 flex items-center justify-center shadow-sm">
                <NuxtImg :src="exp.logo" :alt="exp.company" loading="lazy" class="max-w-full max-h-full object-contain" />
              </div>
              <div v-else class="shrink-0 w-16 h-16 bg-brand-surface-muted rounded-2xl p-2 flex items-center justify-center text-brand-ink-muted">
                <i class="fa-solid fa-building text-2xl"></i>
              </div>

              <div>
                <span class="inline-block px-3.5 py-1 bg-brand-accent/40 text-brand-ink text-[10px] font-black uppercase tracking-widest rounded-full mb-2">{{ exp.period }}</span>
                <h3 class="text-2xl font-black text-brand-ink tracking-tight group-hover:text-brand-primary transition-colors leading-tight">{{ exp.title }}</h3>
              </div>
            </div>

            <div class="mb-6">
              <p class="text-brand-ink font-black text-lg mb-0.5">{{ exp.company }}</p>
              <p class="text-brand-primary font-bold text-sm">{{ localize(exp.companyDesc) }}</p>
            </div>

            <div class="overflow-y-auto pr-3 scrollbar-thin">
              <ul class="space-y-4 flex-1">
                <li
                  v-for="(point, pIdx) in localize(exp.points)"
                  :key="pIdx"
                  class="flex items-start space-x-3 text-brand-ink-muted text-sm leading-relaxed"
                >
                  <span class="mt-2 w-1.5 h-1.5 rounded-full bg-brand-primary shrink-0"></span>
                  <span>{{ point }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Instruction for Touch Users -->
      <div class="mt-8 lg:hidden text-center flex items-center justify-center space-x-3">
        <i class="fa-solid fa-arrow-left text-brand-primary/50 text-xs animate-pulse"></i>
        <p class="text-brand-ink-muted text-xs font-bold uppercase tracking-widest animate-pulse">{{ t.experiences.swipeHint }}</p>
        <i class="fa-solid fa-arrow-right text-brand-primary/50 text-xs animate-pulse"></i>
      </div>
    </div>
  </section>
</template>
