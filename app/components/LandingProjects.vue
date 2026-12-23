<script setup lang="ts">
import type { Project } from '~/types/portfolio'
import { getHostname } from '~/utils/url'

withDefaults(
  defineProps<{
    projects: Project[]
    showViewAll?: boolean
    showImpact?: boolean
    showHeader?: boolean
    compact?: boolean
  }>(),
  {
    showViewAll: false,
    showImpact: false,
    showHeader: true,
    compact: false,
  },
)

const emit = defineEmits<{
  select: [project: Project]
}>()

const { t, localize } = useLang()
</script>

<template>
  <section
    id="projects"
    class="bg-brand-surface relative overflow-hidden"
    :class="showHeader ? 'py-20 lg:py-24' : 'pt-8 pb-20 lg:pt-10 lg:pb-24'"
  >
    <!-- Subtle Tech Monospace Ornament -->
    <div class="hidden lg:flex items-center space-x-2 absolute top-10 right-12 text-xs text-brand-primary/25 select-none pointer-events-none">
      <i class="fa-solid fa-diagram-project text-[10px]"></i>
      <span>&lt;case_studies /&gt;</span>
    </div>

    <div data-aos="fade-up" class="max-w-7xl mx-auto px-6 relative z-10">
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

      <div class="space-y-12 lg:space-y-8">
        <template v-for="(project, index) in projects" :key="project.title">
          <div
            class="flex flex-col gap-6 lg:gap-10 items-center lg:items-stretch group"
            :class="index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'"
          >
            <!-- Project Image/Visual -->
            <div class="w-full lg:w-1/2 relative">
              <!-- Subtle Blueprint Corner Dots -->
              <div
                class="hidden sm:block absolute -top-4 -left-4 w-24 h-24 opacity-25 pointer-events-none"
                style="background-image: radial-gradient(var(--color-brand-primary) 1.5px, transparent 1.5px); background-size: 10px 10px;"
              ></div>

              <div
                class="relative aspect-[16/10] w-full bg-brand-surface-muted rounded-[28px] overflow-hidden shadow-[0_16px_45px_rgba(17,57,45,0.10)] transition-all duration-500 group-hover:rotate-0 group-hover:-translate-y-1"
                :class="index % 2 === 0 ? '-rotate-1' : 'rotate-1'"
              >
                <NuxtImg v-if="project.image || project.images?.[0]" :src="project.image || project.images?.[0]" :alt="project.title" loading="lazy" class="w-full h-full object-cover" />
                <div v-else class="absolute inset-0 flex items-center justify-center bg-brand-surface-muted">
                  <i class="devicon-laravel-plain text-[96px] text-brand-primary/15"></i>
                </div>
                <span class="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/95 text-brand-ink font-black text-xs flex items-center justify-center shadow-sm">
                  {{ String(index + 1).padStart(2, '0') }}
                </span>
                <span class="absolute bottom-3.5 left-3.5 w-8 h-8 rounded-xl bg-brand-primary/90 backdrop-blur-md text-brand-accent flex items-center justify-center shadow-sm">
                  <i class="fa-solid fa-terminal text-[11px]"></i>
                </span>
              </div>
            </div>

            <!-- Project Content (Color-Blocked Story Card) -->
            <div class="w-full lg:w-1/2 text-outfit flex">
              <div
                class="w-full lg:aspect-[16/10] rounded-[28px] p-6 sm:p-7 relative overflow-hidden transition-transform duration-300 group-hover:-translate-y-0.5 flex flex-col justify-between"
                :class="index % 2 === 0 ? 'bg-brand-primary text-white shadow-[0_16px_45px_rgba(17,57,45,0.14)]' : 'bg-white text-brand-ink shadow-[0_12px_36px_rgba(17,57,45,0.06)]'"
              >
                <div>
                  <div class="flex flex-wrap items-center gap-2.5 mb-2.5">
                    <span
                      class="inline-block px-3.5 py-1 rounded-full text-[10px] font-black tracking-widest uppercase"
                      :class="index % 2 === 0 ? 'bg-brand-accent text-brand-ink' : 'bg-brand-accent/45 text-brand-ink'"
                    >
                      {{ project.tag }}
                    </span>
                    <span
                      class="text-[11px]"
                      :class="index % 2 === 0 ? 'text-white/45' : 'text-brand-primary/45'"
                    >
                      // case_{{ String(index + 1).padStart(2, '0') }}
                    </span>
                  </div>

                  <h3 class="text-xl sm:text-2xl lg:text-[26px] font-black mb-3 tracking-tight leading-tight">
                    {{ project.title }}
                  </h3>

                  <!-- Compact Summary (for /projects) -->
                  <p
                    v-if="compact"
                    class="text-sm sm:text-[15px] leading-relaxed line-clamp-3 mb-4"
                    :class="index % 2 === 0 ? 'text-white/85' : 'text-brand-ink-muted'"
                  >
                    {{ localize(project.solution) }}
                  </p>

                  <!-- Full Challenge & Solution (for Home) -->
                  <div v-else class="space-y-3 mb-4">
                    <!-- Challenge -->
                    <div class="space-y-1">
                      <span
                        class="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest"
                        :class="index % 2 === 0 ? 'bg-white/10 text-white/80' : 'bg-brand-surface text-brand-ink-muted'"
                      >
                        <i class="fa-solid fa-bullseye text-[9px]"></i>
                        <span>{{ t.projects.challengeLabel }}</span>
                      </span>
                      <p
                        class="text-xs sm:text-sm leading-relaxed line-clamp-2"
                        :class="index % 2 === 0 ? 'text-white/80' : 'text-brand-ink-muted'"
                      >
                        {{ localize(project.problem) }}
                      </p>
                    </div>

                    <!-- Solution -->
                    <div class="space-y-1">
                      <span
                        class="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest"
                        :class="index % 2 === 0 ? 'bg-white/12 text-brand-accent' : 'bg-brand-primary/8 text-brand-primary'"
                      >
                        <i class="fa-solid fa-code-commit text-[9px]"></i>
                        <span>{{ t.projects.solutionLabel }}</span>
                      </span>
                      <p
                        class="text-xs sm:text-sm leading-relaxed font-medium line-clamp-3"
                        :class="index % 2 === 0 ? 'text-white/95' : 'text-brand-ink'"
                      >
                        {{ localize(project.solution) }}
                      </p>
                    </div>

                    <!-- Impact (when showImpact is enabled without compact) -->
                    <div
                      v-if="showImpact"
                      class="rounded-2xl p-4 sm:p-5"
                      :class="index % 2 === 0 ? 'bg-white/10 text-white' : 'bg-brand-surface text-brand-ink'"
                    >
                      <h4
                        class="text-[10px] font-black uppercase tracking-widest mb-2"
                        :class="index % 2 === 0 ? 'text-brand-accent' : 'text-brand-primary'"
                      >
                        {{ t.projects.impactLabel }}
                      </h4>
                      <ul class="space-y-1.5">
                        <li
                          v-for="(item, idx) in localize(project.impact)"
                          :key="idx"
                          class="flex items-start space-x-2 text-xs sm:text-sm leading-relaxed"
                          :class="index % 2 === 0 ? 'text-white/85' : 'text-brand-ink-muted'"
                        >
                          <i
                            class="fa-solid fa-circle-check mt-1 text-[11px] shrink-0"
                            :class="index % 2 === 0 ? 'text-brand-accent' : 'text-brand-primary'"
                          ></i>
                          <span>{{ item }}</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <!-- Card Actions -->
                <div class="flex flex-wrap items-center gap-3">
                  <button
                    v-if="compact"
                    type="button"
                    class="inline-flex items-center space-x-2.5 pl-5 pr-2.5 py-2 rounded-full transition-colors cursor-pointer"
                    :class="index % 2 === 0 ? 'bg-brand-accent hover:bg-white text-brand-ink' : 'bg-brand-primary hover:bg-brand-ink text-white'"
                    @click="emit('select', project)"
                  >
                    <span class="text-xs font-extrabold tracking-tight">{{ t.projects.viewDetails }}</span>
                    <span
                      class="w-7 h-7 rounded-full flex items-center justify-center"
                      :class="index % 2 === 0 ? 'bg-brand-primary text-white' : 'bg-brand-accent text-brand-ink'"
                    >
                      <i class="fa-solid fa-expand text-[10px]"></i>
                    </span>
                  </button>

                  <a
                    v-if="project.url"
                    :href="project.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center space-x-3 pl-5 pr-2.5 py-2 rounded-full transition-colors group/link"
                    :class="index % 2 === 0 ? 'bg-white/12 hover:bg-brand-accent text-white hover:text-brand-ink' : 'bg-brand-surface hover:bg-brand-primary text-brand-ink hover:text-white'"
                  >
                    <span class="text-xs font-extrabold tracking-tight">{{ getHostname(project.url) }}</span>
                    <span class="w-7 h-7 rounded-full bg-brand-accent text-brand-ink flex items-center justify-center">
                      <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                    </span>
                  </a>
                </div>
              </div>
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
