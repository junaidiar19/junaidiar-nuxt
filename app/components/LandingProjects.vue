<script setup lang="ts">
import type { Project } from '~/types/portfolio'
import { getHostname } from '~/utils/url'

withDefaults(
  defineProps<{
    projects: Project[]
    showViewAll?: boolean
    showImpact?: boolean
    showHeader?: boolean
  }>(),
  {
    showViewAll: false,
    showImpact: false,
    showHeader: true,
  },
)

const { t, localize } = useLang()
</script>

<template>
  <section id="projects" class="py-32 bg-gray-50/30">
    <div class="max-w-7xl mx-auto px-6">
      <div v-if="showHeader" class="text-center mb-24">
        <UiSectionBadge :label="t.projects.badge" variant="red" class="mb-4" />
        <h2 class="text-5xl lg:text-6xl font-black text-[#1a202c] tracking-tight">
          {{ t.projects.title }}
        </h2>
      </div>

      <div class="space-y-32">
        <div
          v-for="(project, index) in projects"
          :key="project.title"
          class="flex flex-col gap-16 lg:gap-24 items-center group"
          :class="index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'"
        >
          <!-- Project Image/Visual -->
          <div class="w-full lg:w-3/5">
            <div class="relative">
              <div class="aspect-[16/10] bg-white rounded-[40px] overflow-hidden shadow-2xl relative z-10 border border-gray-100 group-hover:-translate-y-2 transition-transform duration-700">
                <NuxtImg v-if="project.image" :src="project.image" :alt="project.title" loading="lazy" class="w-full h-full object-cover" />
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
                <h4 class="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">{{ t.projects.challengeLabel }}</h4>
                <p class="text-gray-600 text-lg leading-relaxed">{{ localize(project.problem) }}</p>
              </div>

              <!-- Solution -->
              <div class="relative pl-8 border-l-2 border-gray-100 group-hover:border-[#FF2D20] transition-colors">
                <h4 class="text-[10px] font-black text-[#FF2D20] uppercase tracking-widest mb-3">{{ t.projects.solutionLabel }}</h4>
                <p class="text-[#1a202c] text-lg leading-relaxed font-bold">{{ localize(project.solution) }}</p>
              </div>

              <!-- Impact (Full Case Study View) -->
              <div v-if="showImpact" class="relative pl-8 border-l-2 border-gray-100 group-hover:border-emerald-500 transition-colors">
                <h4 class="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-3">{{ t.projects.impactLabel }}</h4>
                <ul class="space-y-2.5">
                  <li
                    v-for="(item, idx) in localize(project.impact)"
                    :key="idx"
                    class="flex items-start space-x-3 text-gray-600 text-sm leading-relaxed"
                  >
                    <i class="fa-solid fa-circle-check text-emerald-500 mt-1 text-xs shrink-0"></i>
                    <span>{{ item }}</span>
                  </li>
                </ul>
              </div>
            </div>

            <!-- Live Link -->
            <div v-if="project.url" class="mt-12 pt-8 border-t border-gray-100">
              <a
                :href="project.url"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center space-x-4 group/link"
              >
                <div class="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-[#1a202c] group-hover/link:bg-[#FF2D20] group-hover/link:text-white transition-all duration-300">
                  <i class="fa-solid fa-arrow-up-right-from-square text-sm transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"></i>
                </div>
                <div>
                  <span class="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-0.5">{{ t.projects.visitLabel }}</span>
                  <span class="text-xs font-black text-[#1a202c] group-hover/link:text-[#FF2D20] transition-colors tracking-tight">{{ getHostname(project.url) }}</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div v-if="showViewAll" class="mt-20 text-center">
        <NuxtLink
          to="/projects"
          class="inline-flex items-center space-x-3 px-10 py-5 bg-[#1a202c] text-white rounded-2xl font-bold hover:bg-[#FF2D20] transition-all shadow-lg hover:-translate-y-0.5"
        >
          <span>{{ t.projects.viewAll }}</span>
          <i class="fa-solid fa-arrow-right text-sm"></i>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
