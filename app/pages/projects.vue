<script setup lang="ts">
import type { Project } from '~/types/portfolio'

const { t } = useLang()
const { projects, contact } = usePortfolio()

const selectedTag = ref('ALL')
const selectedProject = ref<Project | null>(null)

const tags = computed(() => {
  const uniqueTags = Array.from(new Set(projects.map(p => p.tag)))
  return ['ALL', ...uniqueTags]
})

const filteredProjects = computed(() => {
  if (selectedTag.value === 'ALL') return projects
  return projects.filter(p => p.tag === selectedTag.value)
})

useSeoMeta({
  title: () => t.value.projectsPage.seoTitle,
  description: () => t.value.projectsPage.seoDescription,
  ogTitle: () => t.value.projectsPage.seoTitle,
  ogDescription: () => t.value.projectsPage.seoDescription,
  ogImage: '/img/og-image.jpeg',
})
</script>

<template>
  <main class="bg-brand-surface">
    <!-- Editorial Split Page Hero + Filter -->
    <section class="pt-28 pb-6 lg:pt-36 lg:pb-8 relative overflow-hidden">
      <!-- Subtle Tech Monospace Ornament -->
      <div class="hidden lg:flex items-center space-x-2 absolute top-28 right-12 font-mono text-xs text-brand-primary/25 select-none pointer-events-none">
        <i class="fa-solid fa-code-branch text-[10px]"></i>
        <span>&lt;projects_archive /&gt;</span>
      </div>

      <div class="max-w-7xl mx-auto px-6 relative z-10">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-8 lg:gap-12 mb-10">
          <!-- Left: Badge + Highlight Title + Subtitle -->
          <div class="lg:w-7/12 text-outfit">
            <UiSectionBadge :label="t.projectsPage.badge" variant="muted" class="mb-5" />
            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-black text-brand-ink tracking-tight leading-[1.08] mb-5">
              {{ t.projectsPage.titlePrefix }}<span class="editorial-highlight">{{ t.projectsPage.titleHighlight }}</span>
            </h1>
            <p class="text-base sm:text-lg text-brand-ink-muted leading-relaxed max-w-2xl">
              {{ t.projectsPage.subtitle }}
            </p>
          </div>

          <!-- Right: Subtle Casual Tech Stats Card -->
          <div class="lg:w-5/12">
            <div class="bg-white text-brand-ink rounded-[28px] p-6 sm:p-7 relative overflow-hidden shadow-[0_10px_30px_rgba(17,57,45,0.06)] rotate-1 hover:rotate-0 transition-transform duration-300">
              <div
                class="absolute -bottom-6 -right-6 w-28 h-28 opacity-15 pointer-events-none"
                style="background-image: radial-gradient(var(--color-brand-primary) 1.5px, transparent 1.5px); background-size: 10px 10px;"
              ></div>

              <!-- Subtle Terminal Top Bar -->
              <div class="flex items-center justify-between mb-5">
                <div class="flex items-center space-x-1.5">
                  <span class="w-2.5 h-2.5 rounded-full bg-brand-primary/25"></span>
                  <span class="w-2.5 h-2.5 rounded-full bg-brand-primary/15"></span>
                  <span class="w-2.5 h-2.5 rounded-full bg-brand-primary/10"></span>
                  <span class="ml-2 font-mono text-[11px] text-brand-ink-muted/70">~/projects</span>
                </div>
                <span class="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-brand-surface font-mono text-[10px] text-brand-primary">
                  <span class="w-1.5 h-1.5 rounded-full bg-brand-primary animate-pulse"></span>
                  <span>{{ t.projectsPage.terminalStatus }}</span>
                </span>
              </div>

              <!-- Calm Tilted Stat Pills -->
              <div class="flex flex-wrap items-center gap-3.5">
                <div class="flex-1 min-w-[130px] bg-brand-surface rounded-2xl px-4 py-3.5 -rotate-1">
                  <div class="text-3xl font-black font-mono text-brand-primary leading-none mb-1">
                    {{ String(projects.length).padStart(2, '0') }}+
                  </div>
                  <div class="text-xs font-bold text-brand-ink-muted tracking-tight">
                    {{ t.projectsPage.statsProjectsLabel }}
                  </div>
                </div>

                <div class="flex-1 min-w-[130px] bg-brand-surface rounded-2xl px-4 py-3.5 rotate-1">
                  <div class="text-3xl font-black font-mono text-brand-ink leading-none mb-1">
                    {{ String(tags.length - 1).padStart(2, '0') }}
                  </div>
                  <div class="text-xs font-bold text-brand-ink-muted tracking-tight">
                    {{ t.projectsPage.statsCategoriesLabel }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Category Filter Pills -->
        <div class="flex flex-wrap items-center gap-2.5">
          <button
            v-for="tag in tags"
            :key="tag"
            type="button"
            class="px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all cursor-pointer"
            :class="selectedTag === tag ? 'bg-brand-primary text-white shadow-sm' : 'bg-white text-brand-ink-muted hover:text-brand-ink'"
            @click="selectedTag = tag"
          >
            {{ tag === 'ALL' ? t.projectsPage.allFilter : tag }}
          </button>
        </div>
      </div>
    </section>

    <ProjectsGrid
      :projects="filteredProjects"
      @select="selectedProject = $event"
    />
    <LandingCta :contact="contact" />

    <ProjectDetailModal
      :project="selectedProject"
      @close="selectedProject = null"
    />
  </main>
</template>
