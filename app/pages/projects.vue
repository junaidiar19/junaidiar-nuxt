<script setup lang="ts">
import type { Project } from '~/types/portfolio'

const route = useRoute()
const { t } = useLang()
const { projects, contact } = usePortfolio()

const selectedTag = ref('ALL')
const selectedProject = ref<Project | null>(null)

watch(
  () => route.query.project,
  (title) => {
    if (typeof title === 'string' && title) {
      const match = projects.find(p => p.title === title)
      if (match) selectedProject.value = match
    }
  },
  { immediate: true },
)

const tags = computed(() => {
  const uniqueTags = Array.from(new Set(projects.map(p => p.tag)))
  return ['ALL', ...uniqueTags]
})

const filteredProjects = computed(() => {
  const list = selectedTag.value === 'ALL'
    ? [...projects]
    : projects.filter(p => p.tag === selectedTag.value)

  return list.sort((a, b) => {
    const aFeatured = a.featured ? 1 : 0
    const bFeatured = b.featured ? 1 : 0
    if (aFeatured !== bFeatured) return bFeatured - aFeatured
    if (aFeatured && bFeatured) return 0
    return (b.date ?? '').localeCompare(a.date ?? '')
  })
})

usePageSeo({
  title: () => t.value.projectsPage.seoTitle,
  description: () => t.value.projectsPage.seoDescription,
})
</script>

<template>
  <main class="bg-brand-surface">
    <!-- Editorial Split Page Hero + Filter -->
    <UiPageHero
      :badge="t.projectsPage.badge"
      :title-prefix="t.projectsPage.titlePrefix"
      :title-highlight="t.projectsPage.titleHighlight"
      :subtitle="t.projectsPage.subtitle"
      ornament-text="<projects_archive />"
      ornament-icon="fa-solid fa-code-branch"
      bottom-padding-class="pb-6 lg:pb-8"
    >
      <template #right>
        <!-- Subtle Casual Tech Stats Card -->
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
      </template>

      <template #bottom>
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
      </template>
    </UiPageHero>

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
