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
  <section id="projects" class="py-28">
    <div class="max-w-7xl mx-auto px-6">
      <div v-if="showHeader" class="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div class="text-outfit">
          <UiSectionBadge :label="t.projects.badge" variant="primary" class="mb-4" />
          <h2 class="text-4xl lg:text-6xl font-black text-brand-ink tracking-tight">
            {{ t.projects.title }}
          </h2>
        </div>

        <NuxtLink
          v-if="showViewAll"
          to="/projects"
          class="inline-flex items-center space-x-2.5 pl-5 pr-2 py-2 bg-white hover:bg-brand-primary hover:text-white text-brand-ink rounded-full text-xs font-bold shadow-sm transition-colors shrink-0"
        >
          <span>{{ t.projects.viewAll }}</span>
          <span class="w-6 h-6 rounded-full bg-brand-accent text-brand-ink flex items-center justify-center">
            <i class="fa-solid fa-arrow-right text-[9px]"></i>
          </span>
        </NuxtLink>
      </div>

      <div class="space-y-24">
        <div
          v-for="(project, index) in projects"
          :key="project.title"
          class="flex flex-col gap-12 lg:gap-16 items-center group"
          :class="index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'"
        >
          <!-- Project Image/Visual -->
          <div class="w-full lg:w-3/5">
            <div class="relative">
              <div class="aspect-[16/10] bg-white rounded-[36px] overflow-hidden shadow-xl relative z-10 border-4 border-white group-hover:-translate-y-1.5 transition-transform duration-500">
                <NuxtImg v-if="project.image" :src="project.image" :alt="project.title" loading="lazy" class="w-full h-full object-cover" />
                <div v-else class="absolute inset-0 flex items-center justify-center bg-brand-surface-muted">
                  <i class="devicon-laravel-plain text-[120px] text-brand-primary/15"></i>
                </div>
                <span class="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/95 text-brand-ink font-black text-xs flex items-center justify-center shadow-sm">
                  {{ String(index + 1).padStart(2, '0') }}
                </span>
              </div>
            </div>
          </div>

          <!-- Project Content -->
          <div class="w-full lg:w-2/5 text-outfit">
            <span class="inline-block px-3.5 py-1 rounded-full bg-brand-accent/40 text-brand-ink text-[11px] font-black tracking-widest uppercase mb-4">
              {{ project.tag }}
            </span>
            <h3 class="text-3xl lg:text-4xl font-black text-brand-ink mb-6 tracking-tight leading-tight">{{ project.title }}</h3>

            <div class="space-y-7">
              <!-- Challenge -->
              <div class="relative pl-6 border-l-2 border-brand-ink/15 group-hover:border-brand-primary/40 transition-colors">
                <h4 class="text-[10px] font-black text-brand-ink-muted uppercase tracking-widest mb-2">{{ t.projects.challengeLabel }}</h4>
                <p class="text-brand-ink-muted text-base leading-relaxed">{{ localize(project.problem) }}</p>
              </div>

              <!-- Solution -->
              <div class="relative pl-6 border-l-2 border-brand-ink/15 group-hover:border-brand-primary transition-colors">
                <h4 class="text-[10px] font-black text-brand-primary uppercase tracking-widest mb-2">{{ t.projects.solutionLabel }}</h4>
                <p class="text-brand-ink text-base leading-relaxed font-bold">{{ localize(project.solution) }}</p>
              </div>

              <!-- Impact -->
              <div v-if="showImpact" class="relative pl-6 border-l-2 border-brand-ink/15 group-hover:border-brand-accent transition-colors">
                <h4 class="text-[10px] font-black text-brand-primary uppercase tracking-widest mb-2">{{ t.projects.impactLabel }}</h4>
                <ul class="space-y-2">
                  <li
                    v-for="(item, idx) in localize(project.impact)"
                    :key="idx"
                    class="flex items-start space-x-2.5 text-brand-ink-muted text-sm leading-relaxed"
                  >
                    <i class="fa-solid fa-circle-check text-brand-primary mt-1 text-xs shrink-0"></i>
                    <span>{{ item }}</span>
                  </li>
                </ul>
              </div>
            </div>

            <!-- Live Link -->
            <div v-if="project.url" class="mt-8 pt-6 border-t border-brand-ink/10">
              <a
                :href="project.url"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center space-x-3 group/link"
              >
                <div class="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-brand-ink group-hover/link:bg-brand-primary group-hover/link:text-white transition-all duration-300">
                  <i class="fa-solid fa-arrow-up-right-from-square text-xs"></i>
                </div>
                <div>
                  <span class="text-[10px] font-black text-brand-ink-muted uppercase tracking-widest block">{{ t.projects.visitLabel }}</span>
                  <span class="text-xs font-black text-brand-ink group-hover/link:text-brand-primary transition-colors">{{ getHostname(project.url) }}</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
