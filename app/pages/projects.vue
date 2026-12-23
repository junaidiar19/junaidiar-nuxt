<script setup lang="ts">
import type { Project } from '~/types/portfolio'

type YearFilter = 'ALL' | '2026' | '2025' | '2023-2024' | '2018-2022'
type SortOrder = 'newest' | 'oldest'

const PAGE_SIZE = 12

const route = useRoute()
const { t, localize } = useLang()
const { projects, contact } = usePortfolio()

const selectedTag = ref('ALL')
const selectedYear = ref<YearFilter>('ALL')
const searchQuery = ref('')
const sortOrder = ref<SortOrder>('newest')
const visibleCount = ref(PAGE_SIZE)
const selectedProject = ref<Project | null>(null)
const showBackToTop = ref(false)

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

watch([selectedTag, selectedYear, searchQuery, sortOrder], () => {
  visibleCount.value = PAGE_SIZE
})

const handleScroll = () => {
  showBackToTop.value = window.scrollY > 520
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const isDefaultView = computed(() =>
  selectedTag.value === 'ALL'
  && selectedYear.value === 'ALL'
  && !searchQuery.value.trim()
  && sortOrder.value === 'newest',
)

const featuredProjects = computed(() =>
  projects.filter(p => p.featured).slice(0, 3),
)

const tagCounts = computed(() => {
  const counts: Record<string, number> = { ALL: projects.length }
  for (const p of projects) {
    counts[p.tag] = (counts[p.tag] ?? 0) + 1
  }
  return counts
})

const tags = computed(() => {
  const uniqueTags = Array.from(new Set(projects.map(p => p.tag)))
  return ['ALL', ...uniqueTags]
})

const yearOptions = computed<{ id: YearFilter, label: string }[]>(() => [
  { id: 'ALL', label: t.value.projectsPage.allYears },
  { id: '2026', label: '2026' },
  { id: '2025', label: '2025' },
  { id: '2023-2024', label: '2023–2024' },
  { id: '2018-2022', label: '2018–2022' },
])

const matchesYear = (project: Project, filter: YearFilter) => {
  if (filter === 'ALL') return true
  const yr = Number.parseInt(project.year || (project.date ?? '').slice(0, 4), 10)
  if (Number.isNaN(yr)) return false
  if (filter === '2026') return yr === 2026
  if (filter === '2025') return yr === 2025
  if (filter === '2023-2024') return yr >= 2023 && yr <= 2024
  return yr >= 2018 && yr <= 2022
}

const filteredArchive = computed(() => {
  const featuredSet = new Set(featuredProjects.value.map(p => p.title))
  const q = searchQuery.value.trim().toLowerCase()

  const list = projects.filter((p) => {
    if (isDefaultView.value && featuredSet.has(p.title)) return false
    if (selectedTag.value !== 'ALL' && p.tag !== selectedTag.value) return false
    if (!matchesYear(p, selectedYear.value)) return false
    if (q) {
      const hay = [
        p.title,
        p.tag,
        ...(p.stack ?? []),
        localize(p.problem),
        localize(p.solution),
      ].join(' ').toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })

  return list.sort((a, b) => {
    const cmp = (b.date ?? '').localeCompare(a.date ?? '')
    return sortOrder.value === 'newest' ? cmp : -cmp
  })
})

const visibleArchive = computed(() =>
  filteredArchive.value.slice(0, visibleCount.value),
)

const remainingCount = computed(() =>
  Math.max(0, filteredArchive.value.length - visibleArchive.value.length),
)

const modalList = computed(() => {
  if (isDefaultView.value) {
    return [...featuredProjects.value, ...filteredArchive.value]
  }
  return filteredArchive.value
})

const selectedModalIndex = computed(() => {
  if (!selectedProject.value) return -1
  return modalList.value.findIndex(p => p.title === selectedProject.value?.title)
})

const openPrevProject = () => {
  if (selectedModalIndex.value > 0) {
    selectedProject.value = modalList.value[selectedModalIndex.value - 1] ?? null
  }
}

const openNextProject = () => {
  if (selectedModalIndex.value >= 0 && selectedModalIndex.value < modalList.value.length - 1) {
    selectedProject.value = modalList.value[selectedModalIndex.value + 1] ?? null
  }
}

const resetFilters = () => {
  selectedTag.value = 'ALL'
  selectedYear.value = 'ALL'
  searchQuery.value = ''
  sortOrder.value = 'newest'
}

usePageSeo({
  title: () => t.value.projectsPage.seoTitle,
  description: () => t.value.projectsPage.seoDescription,
})
</script>

<template>
  <main class="bg-brand-surface">
    <!-- Editorial Split Page Hero -->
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

            <div class="flex items-center justify-between mb-5">
              <div class="flex items-center space-x-1.5">
                <span class="w-2.5 h-2.5 rounded-full bg-brand-primary/25"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-brand-primary/15"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-brand-primary/10"></span>
                <span class="ml-2 text-[11px] text-brand-ink-muted/70">~/projects</span>
              </div>
              <span class="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-brand-surface text-[10px] text-brand-primary">
                <span class="w-1.5 h-1.5 rounded-full bg-brand-primary animate-pulse"></span>
                <span>{{ t.projectsPage.terminalStatus }}</span>
              </span>
            </div>

            <div class="flex flex-wrap items-center gap-3.5">
              <div class="flex-1 min-w-[130px] bg-brand-surface rounded-2xl px-4 py-3.5 -rotate-1">
                <div class="text-3xl font-black text-brand-primary leading-none mb-1">
                  {{ String(projects.length).padStart(2, '0') }}+
                </div>
                <div class="text-xs font-bold text-brand-ink-muted tracking-tight">
                  {{ t.projectsPage.statsProjectsLabel }}
                </div>
              </div>

              <div class="flex-1 min-w-[130px] bg-brand-surface rounded-2xl px-4 py-3.5 rotate-1">
                <div class="text-3xl font-black text-brand-ink leading-none mb-1">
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
        <!-- Airy Search, Year & Sort Toolbar (no card box, no divider) -->
        <div class="space-y-4">
          <div class="flex flex-col lg:flex-row lg:items-center gap-3">
            <!-- Search Input -->
            <div class="relative flex-1 lg:max-w-md">
              <i class="fa-solid fa-magnifying-glass text-xs text-brand-ink-muted/60 absolute left-4 top-1/2 -translate-y-1/2"></i>
              <input
                v-model="searchQuery"
                type="text"
                :placeholder="t.projectsPage.searchPlaceholder"
                class="w-full pl-10 pr-9 py-2.5 rounded-full bg-white text-sm text-brand-ink placeholder:text-brand-ink-muted/60 shadow-2xs focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
              >
              <button
                v-if="searchQuery"
                type="button"
                aria-label="Clear search"
                class="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-brand-surface text-brand-ink-muted hover:text-brand-ink flex items-center justify-center text-[10px] cursor-pointer"
                @click="searchQuery = ''"
              >
                <i class="fa-solid fa-xmark"></i>
              </button>
            </div>

            <!-- Year Filter & Sort -->
            <div class="flex flex-wrap items-center gap-2">
              <button
                v-for="yr in yearOptions"
                :key="yr.id"
                type="button"
                class="px-3.5 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer"
                :class="selectedYear === yr.id ? 'bg-brand-primary text-white shadow-2xs' : 'bg-white text-brand-ink-muted hover:text-brand-ink shadow-2xs'"
                @click="selectedYear = yr.id"
              >
                {{ yr.label }}
              </button>

              <button
                type="button"
                class="px-3.5 py-2 rounded-full bg-brand-accent/55 hover:bg-brand-accent text-brand-ink text-xs font-bold transition-colors cursor-pointer inline-flex items-center gap-1.5"
                @click="sortOrder = sortOrder === 'newest' ? 'oldest' : 'newest'"
              >
                <i :class="sortOrder === 'newest' ? 'fa-solid fa-arrow-down-wide-short' : 'fa-solid fa-arrow-up-short-wide'" class="text-[11px]"></i>
                <span>{{ sortOrder === 'newest' ? t.projectsPage.sortNewest : t.projectsPage.sortOldest }}</span>
              </button>
            </div>
          </div>

          <!-- Category Filter Pills with Counts (Single-Row Horizontal Scroll) -->
          <div class="flex items-center gap-2.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <button
              v-for="tag in tags"
              :key="tag"
              type="button"
              class="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold tracking-wide transition-all cursor-pointer whitespace-nowrap"
              :class="selectedTag === tag ? 'bg-brand-primary text-white shadow-sm' : 'bg-white text-brand-ink-muted hover:text-brand-ink shadow-2xs'"
              @click="selectedTag = tag"
            >
              <span>{{ tag === 'ALL' ? t.projectsPage.allFilter : tag }}</span>
              <span
                class="px-1.5 py-0.2 rounded-full text-[10px]"
                :class="selectedTag === tag ? 'bg-white/20 text-white' : 'bg-brand-surface text-brand-ink-muted'"
              >
                {{ tagCounts[tag] ?? 0 }}
              </span>
            </button>
          </div>
        </div>
      </template>
    </UiPageHero>

    <!-- Featured 3 Projects (Default View Only) -->
    <template v-if="isDefaultView && featuredProjects.length">
      <div class="max-w-7xl mx-auto px-6 pt-4">
        <div class="flex items-center justify-between gap-3">
          <div class="flex items-center gap-2.5">
            <span class="px-3 py-1 rounded-full bg-brand-accent text-brand-ink text-[10px] font-black uppercase tracking-widest">
              {{ t.projectsPage.featuredBadge }}
            </span>
            <h2 class="text-xl sm:text-2xl font-black text-brand-ink tracking-tight">
              {{ t.projectsPage.featuredTitle }}
            </h2>
          </div>
        </div>
      </div>

      <ProjectsGrid
        :projects="featuredProjects"
        section-class="pt-4 pb-10 lg:pb-12 bg-brand-surface"
        @select="selectedProject = $event"
      />
    </template>

    <!-- Archive / Filtered Projects Header -->
    <div class="max-w-7xl mx-auto px-6 pt-2 flex flex-wrap items-center justify-between gap-2">
      <h2 class="text-xl sm:text-2xl font-black text-brand-ink tracking-tight">
        {{ t.projectsPage.archiveTitle }}
      </h2>
      <span class="text-xs font-semibold text-brand-ink-muted">
        {{ t.projectsPage.showingPrefix }} {{ visibleArchive.length }} {{ t.projectsPage.showingOf }} {{ filteredArchive.length }} {{ t.projectsPage.showingSuffix }}
      </span>
    </div>

    <!-- Empty State -->
    <div v-if="filteredArchive.length === 0" class="max-w-7xl mx-auto px-6 py-16 text-center">
      <div class="bg-white rounded-[28px] p-10 max-w-md mx-auto shadow-xs">
        <i class="fa-regular fa-folder-open text-3xl text-brand-primary/40 mb-3"></i>
        <p class="text-sm font-semibold text-brand-ink-muted mb-5">
          {{ t.projectsPage.noResults }}
        </p>
        <button
          type="button"
          class="px-5 py-2.5 rounded-full bg-brand-primary text-white text-xs font-bold cursor-pointer hover:bg-brand-ink transition-colors"
          @click="resetFilters"
        >
          {{ t.projectsPage.resetFilters }}
        </button>
      </div>
    </div>

    <!-- Main Archive Grid + Load More -->
    <template v-else>
      <ProjectsGrid
        :projects="visibleArchive"
        section-class="pt-4 pb-10 bg-brand-surface"
        @select="selectedProject = $event"
      />

      <div v-if="remainingCount > 0" class="max-w-7xl mx-auto px-6 pb-16 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          class="px-6 py-3 rounded-full bg-brand-primary hover:bg-brand-ink text-white text-xs font-bold shadow-sm transition-colors cursor-pointer inline-flex items-center gap-2"
          @click="visibleCount += PAGE_SIZE"
        >
          <span>{{ t.projectsPage.loadMore }} (+{{ Math.min(PAGE_SIZE, remainingCount) }})</span>
          <i class="fa-solid fa-chevron-down text-[10px]"></i>
        </button>

        <button
          type="button"
          class="px-5 py-3 rounded-full bg-white hover:bg-brand-surface-muted text-brand-ink text-xs font-bold shadow-2xs transition-colors cursor-pointer"
          @click="visibleCount = filteredArchive.length"
        >
          {{ t.projectsPage.showAll }} ({{ filteredArchive.length }})
        </button>
      </div>
      <div v-else class="pb-12"></div>
    </template>

    <LandingCta :contact="contact" />

    <ProjectDetailModal
      :project="selectedProject"
      :has-prev="selectedModalIndex > 0"
      :has-next="selectedModalIndex >= 0 && selectedModalIndex < modalList.length - 1"
      @close="selectedProject = null"
      @prev="openPrevProject"
      @next="openNextProject"
    />

    <!-- Back to Top Floating Button -->
    <Transition name="fade">
      <button
        v-show="showBackToTop"
        type="button"
        aria-label="Back to top"
        class="fixed bottom-24 right-6 z-40 w-10 h-10 rounded-full bg-white text-brand-primary shadow-md border border-brand-primary/15 hover:bg-brand-primary hover:text-white transition-colors flex items-center justify-center cursor-pointer"
        @click="scrollToTop"
      >
        <i class="fa-solid fa-arrow-up text-xs"></i>
      </button>
    </Transition>
  </main>
</template>
