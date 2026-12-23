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
  <section id="projects" class="py-20 lg:py-24 bg-brand-surface relative overflow-hidden">
    <!-- Subtle Tech Monospace Ornament -->
    <div class="hidden lg:flex items-center space-x-2 absolute top-10 right-12 font-mono text-xs text-brand-primary/25 select-none pointer-events-none">
      <i class="fa-solid fa-diagram-project text-[10px]"></i>
      <span>&lt;case_studies /&gt;</span>
    </div>

    <div class="max-w-7xl mx-auto px-6 relative z-10">
      <div v-if="showHeader" class="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
        <div class="text-outfit">
          <UiSectionBadge :label="t.projects.badge" variant="primary" class="mb-4" />
          <h2 class="text-4xl lg:text-5xl font-black text-brand-ink tracking-tight">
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

      <div class="space-y-12 lg:space-y-4">
        <template v-for="(project, index) in projects" :key="project.title">
          <div
            class="flex flex-col gap-8 lg:gap-12 items-center group"
            :class="index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'"
          >
            <!-- Project Image/Visual -->
            <div class="w-full lg:w-5/12">
              <div class="relative max-w-lg mx-auto">
                <!-- Subtle Blueprint Corner Dots -->
                <div
                  class="hidden sm:block absolute -top-4 -left-4 w-24 h-24 opacity-25 pointer-events-none"
                  style="background-image: radial-gradient(var(--color-brand-primary) 1.5px, transparent 1.5px); background-size: 10px 10px;"
                ></div>

                <div class="relative aspect-[16/10] bg-white rounded-[28px] overflow-hidden shadow-[0_16px_45px_rgba(17,57,45,0.10)] group-hover:-translate-y-1 transition-transform duration-500">
                  <NuxtImg v-if="project.image" :src="project.image" :alt="project.title" loading="lazy" class="w-full h-full object-cover" />
                  <div v-else class="absolute inset-0 flex items-center justify-center bg-brand-surface-muted">
                    <i class="devicon-laravel-plain text-[96px] text-brand-primary/15"></i>
                  </div>
                  <span class="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/95 text-brand-ink font-mono font-black text-xs flex items-center justify-center shadow-sm">
                    {{ String(index + 1).padStart(2, '0') }}
                  </span>
                  <span class="absolute bottom-3.5 left-3.5 w-8 h-8 rounded-xl bg-brand-primary/90 backdrop-blur-md text-brand-accent flex items-center justify-center shadow-sm">
                    <i class="fa-solid fa-terminal text-[11px]"></i>
                  </span>
                </div>
              </div>
            </div>

            <!-- Project Content -->
            <div class="w-full lg:w-7/12 text-outfit">
              <span class="inline-block px-3.5 py-1 rounded-full bg-brand-accent/45 text-brand-ink text-[10px] font-black tracking-widest uppercase mb-3">
                {{ project.tag }}
              </span>
              <h3 class="text-2xl sm:text-3xl lg:text-4xl font-black text-brand-ink mb-5 tracking-tight leading-tight">
                {{ project.title }}
              </h3>

              <div class="space-y-3 mb-6">
                <!-- Challenge -->
                <div class="bg-white/80 rounded-2xl p-4 sm:p-5">
                  <h4 class="font-mono text-[10px] font-black text-brand-ink-muted uppercase tracking-widest mb-1.5">
                    {{ t.projects.challengeLabel }}
                  </h4>
                  <p class="text-brand-ink-muted text-sm sm:text-[15px] leading-relaxed">
                    {{ localize(project.problem) }}
                  </p>
                </div>

                <!-- Solution -->
                <div class="bg-white rounded-2xl p-4 sm:p-5 shadow-xs">
                  <h4 class="font-mono text-[10px] font-black text-brand-primary uppercase tracking-widest mb-1.5">
                    {{ t.projects.solutionLabel }}
                  </h4>
                  <p class="text-brand-ink text-sm sm:text-[15px] leading-relaxed font-semibold">
                    {{ localize(project.solution) }}
                  </p>
                </div>

                <!-- Impact (shown on /projects) -->
                <div v-if="showImpact" class="bg-brand-primary text-white rounded-2xl p-4 sm:p-5">
                  <h4 class="font-mono text-[10px] font-black text-brand-accent uppercase tracking-widest mb-2">
                    {{ t.projects.impactLabel }}
                  </h4>
                  <ul class="space-y-1.5">
                    <li
                      v-for="(item, idx) in localize(project.impact)"
                      :key="idx"
                      class="flex items-start space-x-2 text-white/85 text-xs sm:text-sm leading-relaxed"
                    >
                      <i class="fa-solid fa-circle-check text-brand-accent mt-1 text-[11px] shrink-0"></i>
                      <span>{{ item }}</span>
                    </li>
                  </ul>
                </div>
              </div>

              <!-- Live Link -->
              <a
                v-if="project.url"
                :href="project.url"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center space-x-3 pl-5 pr-2.5 py-2 rounded-full bg-white hover:bg-brand-primary text-brand-ink hover:text-white shadow-xs transition-colors group/link"
              >
                <span class="text-xs font-extrabold tracking-tight">{{ getHostname(project.url) }}</span>
                <span class="w-7 h-7 rounded-full bg-brand-accent text-brand-ink flex items-center justify-center">
                  <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                </span>
              </a>
            </div>
          </div>

          <!-- Dashed L-Shaped Connector between Zig-Zag Projects -->
          <div
            v-if="index < projects.length - 1"
            class="hidden lg:flex items-center justify-center py-2 relative"
            aria-hidden="true"
          >
            <svg class="w-full max-w-4xl h-20 overflow-visible" viewBox="0 0 800 80" fill="none">
              <path
                v-if="index % 2 === 0"
                d="M 180 0 L 180 30 Q 180 40 190 40 L 610 40 Q 620 40 620 50 L 620 80"
                stroke="var(--color-brand-primary)"
                stroke-opacity="0.28"
                stroke-width="2"
                stroke-dasharray="6 6"
                stroke-linecap="round"
              />
              <path
                v-else
                d="M 620 0 L 620 30 Q 620 40 610 40 L 190 40 Q 180 40 180 50 L 180 80"
                stroke="var(--color-brand-primary)"
                stroke-opacity="0.28"
                stroke-width="2"
                stroke-dasharray="6 6"
                stroke-linecap="round"
              />
            </svg>
            <span class="absolute w-7 h-7 rounded-full bg-brand-accent text-brand-ink shadow-sm flex items-center justify-center">
              <i class="fa-solid fa-code-branch text-[10px]"></i>
            </span>
          </div>
        </template>
      </div>
    </div>
  </section>
</template>
