<script setup lang="ts">
import { formatArticleDate } from '~/utils/date'

const { t, lang } = useLang()
const { contact } = usePortfolio()

const PER_PAGE = 9

const searchQuery = ref('')
const selectedCategory = ref('ALL')
const sortOrder = ref<'desc' | 'asc'>('desc')
const currentPage = ref(1)

const { data: articles } = await useAsyncData('all-articles', () =>
  queryCollection('articles')
    .select('path', 'title', 'description', 'category', 'tags', 'date', 'readTime', 'published')
    .where('published', '=', true)
    .order('date', 'DESC')
    .all(),
)

const categories = computed(() => {
  const list = articles.value?.map(a => a.category) ?? []
  return ['ALL', ...Array.from(new Set(list))]
})

const filteredArticles = computed(() => {
  const list = [...(articles.value ?? [])]
  if (sortOrder.value === 'asc') {
    list.reverse()
  }

  const query = searchQuery.value.trim().toLowerCase()
  return list.filter((article) => {
    const matchesCategory =
      selectedCategory.value === 'ALL' || article.category === selectedCategory.value
    const matchesQuery =
      !query
      || article.title.toLowerCase().includes(query)
      || article.description.toLowerCase().includes(query)
      || article.tags?.some(tag => tag.toLowerCase().includes(query))

    return matchesCategory && matchesQuery
  })
})

const showFeatured = computed(
  () =>
    selectedCategory.value === 'ALL'
    && !searchQuery.value.trim()
    && sortOrder.value === 'desc'
    && currentPage.value === 1
    && filteredArticles.value.length > 1,
)

const featuredArticle = computed(() => (showFeatured.value ? filteredArticles.value[0] : null))

const gridSource = computed(() =>
  showFeatured.value ? filteredArticles.value.slice(1) : filteredArticles.value,
)

const totalPages = computed(() => Math.max(1, Math.ceil(gridSource.value.length / PER_PAGE)))

const paginatedArticles = computed(() => {
  const start = (currentPage.value - 1) * PER_PAGE
  return gridSource.value.slice(start, start + PER_PAGE)
})

const visiblePages = computed<(number | '...')[]>(() => {
  const total = totalPages.value
  const current = currentPage.value
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)

  const pages: (number | '...')[] = [1]
  if (current > 3) pages.push('...')
  for (let p = Math.max(2, current - 1); p <= Math.min(total - 1, current + 1); p++) {
    pages.push(p)
  }
  if (current < total - 2) pages.push('...')
  pages.push(total)
  return pages
})

watch([searchQuery, selectedCategory, sortOrder], () => {
  currentPage.value = 1
})

const goToPage = (page: number) => {
  if (page < 1 || page > totalPages.value || page === currentPage.value) return
  currentPage.value = page
  if (import.meta.client) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

useSeoMeta({
  title: () => t.value.articlesPage.seoTitle,
  description: () => t.value.articlesPage.seoDescription,
  ogTitle: () => t.value.articlesPage.seoTitle,
  ogDescription: () => t.value.articlesPage.seoDescription,
  ogImage: '/img/og-image.jpeg',
})
</script>

<template>
  <main class="bg-brand-surface">
    <section class="pt-28 pb-20 lg:pt-36 lg:pb-24 relative overflow-hidden">
      <!-- Subtle Tech Monospace Ornament -->
      <div class="hidden lg:flex items-center space-x-2 absolute top-28 right-12 font-mono text-xs text-brand-primary/25 select-none pointer-events-none">
        <i class="fa-solid fa-feather-pointed text-[10px]"></i>
        <span>&lt;articles /&gt;</span>
      </div>

      <div class="max-w-7xl mx-auto px-6 relative z-10">
        <!-- Casual Editorial Header -->
        <div class="max-w-3xl mb-10 text-outfit">
          <UiSectionBadge :label="t.articlesPage.badge" variant="muted" class="mb-5" />
          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-black text-brand-ink tracking-tight leading-[1.08] mb-5">
            {{ t.articlesPage.titlePrefix }}<span class="editorial-highlight">{{ t.articlesPage.titleHighlight }}</span>
          </h1>
          <p class="text-base sm:text-lg text-brand-ink-muted leading-relaxed">
            {{ t.articlesPage.subtitle }}
          </p>
        </div>

        <!-- Search, Category & Sort Bar -->
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10">
          <div class="flex flex-wrap gap-2">
            <button
              v-for="cat in categories"
              :key="cat"
              type="button"
              class="px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest transition-all cursor-pointer"
              :class="selectedCategory === cat ? 'bg-brand-primary text-white shadow-xs' : 'bg-white text-brand-ink-muted hover:text-brand-ink'"
              @click="selectedCategory = cat"
            >
              {{ cat === 'ALL' ? t.articlesPage.allCategories : cat }}
            </button>
          </div>

          <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div class="relative w-full sm:w-72">
              <i class="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-brand-ink-muted text-xs"></i>
              <input
                v-model="searchQuery"
                type="search"
                :placeholder="t.articlesPage.searchPlaceholder"
                class="w-full pl-10 pr-4 py-2.5 rounded-full bg-white text-sm text-brand-ink placeholder:text-brand-ink-muted shadow-xs focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
              >
            </div>

            <button
              type="button"
              class="inline-flex items-center justify-center space-x-2 px-4 py-2.5 rounded-full bg-white text-xs font-bold text-brand-ink-muted hover:text-brand-primary shadow-xs transition-colors cursor-pointer shrink-0"
              @click="sortOrder = sortOrder === 'desc' ? 'asc' : 'desc'"
            >
              <i class="fa-solid text-[11px]" :class="sortOrder === 'desc' ? 'fa-arrow-down-wide-short' : 'fa-arrow-up-short-wide'"></i>
              <span>{{ sortOrder === 'desc' ? t.articlesPage.sortNewest : t.articlesPage.sortOldest }}</span>
            </button>
          </div>
        </div>

        <!-- Featured Latest Article -->
        <NuxtLink
          v-if="featuredArticle"
          :to="featuredArticle.path"
          class="group block bg-brand-primary text-white rounded-[28px] p-7 sm:p-10 mb-8 shadow-[0_16px_45px_rgba(17,57,45,0.14)] hover:-translate-y-1 transition-all duration-300 text-outfit relative overflow-hidden"
        >
          <div
            class="hidden sm:block absolute -bottom-8 -right-8 w-36 h-36 opacity-15 pointer-events-none"
            style="background-image: radial-gradient(var(--color-brand-accent) 1.5px, transparent 1.5px); background-size: 10px 10px;"
          ></div>

          <div class="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div class="max-w-3xl">
              <div class="flex flex-wrap items-center gap-3 mb-4">
                <span class="px-3 py-1 rounded-full bg-brand-accent text-brand-ink text-[10px] font-black uppercase tracking-widest">
                  {{ t.articlesPage.featuredBadge }}
                </span>
                <span class="px-3 py-1 rounded-full bg-white/12 text-white text-[10px] font-black uppercase tracking-widest">
                  {{ featuredArticle.category }}
                </span>
                <span class="font-mono text-xs text-white/65">
                  {{ formatArticleDate(featuredArticle.date, lang) }} &bull; {{ featuredArticle.readTime }}
                </span>
              </div>

              <h2 class="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight leading-tight mb-3 group-hover:text-brand-accent transition-colors">
                {{ featuredArticle.title }}
              </h2>
              <p class="text-white/80 text-sm sm:text-base leading-relaxed">
                {{ featuredArticle.description }}
              </p>
            </div>

            <div class="shrink-0">
              <span class="inline-flex items-center space-x-3 pl-5 pr-2.5 py-2.5 rounded-full bg-brand-accent text-brand-ink text-xs font-black">
                <span>{{ t.articlesPage.readArticle }}</span>
                <span class="w-7 h-7 rounded-full bg-brand-primary text-white flex items-center justify-center">
                  <i class="fa-solid fa-arrow-right text-[10px] group-hover:translate-x-0.5 transition-transform"></i>
                </span>
              </span>
            </div>
          </div>
        </NuxtLink>

        <!-- Articles 3-Column Grid -->
        <div v-if="paginatedArticles.length" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          <NuxtLink
            v-for="article in paginatedArticles"
            :key="article.path"
            :to="article.path"
            class="group bg-white rounded-[24px] p-6 sm:p-7 shadow-[0_8px_30px_rgba(17,57,45,0.05)] hover:shadow-[0_18px_45px_rgba(17,57,45,0.10)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between text-outfit"
          >
            <div>
              <div class="flex items-center justify-between gap-3 mb-5">
                <span class="px-3 py-1 bg-brand-accent/45 text-brand-ink rounded-full text-[10px] font-black uppercase tracking-widest">
                  {{ article.category }}
                </span>
                <span class="font-mono text-[11px] font-semibold text-brand-ink-muted">{{ article.readTime }}</span>
              </div>

              <h2 class="text-xl font-black text-brand-ink mb-3 tracking-tight leading-snug group-hover:text-brand-primary transition-colors">
                {{ article.title }}
              </h2>
              <p class="text-brand-ink-muted text-sm leading-relaxed line-clamp-3 mb-4">
                {{ article.description }}
              </p>
            </div>

            <div class="pt-3 flex items-center justify-between text-xs font-bold">
              <span class="font-mono text-[11px] text-brand-ink-muted">{{ formatArticleDate(article.date, lang) }}</span>
              <span class="text-brand-primary inline-flex items-center space-x-1.5">
                <span>{{ t.articlesPage.readArticle }}</span>
                <i class="fa-solid fa-arrow-right text-[10px] group-hover:translate-x-1 transition-transform"></i>
              </span>
            </div>
          </NuxtLink>
        </div>

        <!-- Empty State -->
        <div v-else-if="!featuredArticle" class="py-16 text-center bg-white rounded-[28px] shadow-xs">
          <i class="fa-solid fa-magnifying-glass text-2xl text-brand-primary/25 mb-3"></i>
          <p class="text-brand-ink-muted font-medium">{{ t.articlesPage.emptyState }}</p>
        </div>

        <!-- Scalable Pagination -->
        <div v-if="totalPages > 1" class="mt-12 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            :disabled="currentPage === 1"
            aria-label="Previous page"
            class="w-10 h-10 rounded-full bg-white text-brand-ink shadow-xs flex items-center justify-center hover:bg-brand-primary hover:text-white disabled:opacity-40 transition-colors cursor-pointer"
            @click="goToPage(currentPage - 1)"
          >
            <i class="fa-solid fa-chevron-left text-xs"></i>
          </button>

          <template v-for="(page, idx) in visiblePages" :key="`${page}-${idx}`">
            <span v-if="page === '...'" class="px-2 font-mono text-xs text-brand-ink-muted">...</span>
            <button
              v-else
              type="button"
              class="w-10 h-10 rounded-full font-mono text-xs font-black transition-all cursor-pointer"
              :class="currentPage === page ? 'bg-brand-primary text-white shadow-sm' : 'bg-white text-brand-ink-muted hover:text-brand-ink shadow-xs'"
              @click="goToPage(page)"
            >
              {{ page }}
            </button>
          </template>

          <button
            type="button"
            :disabled="currentPage === totalPages"
            aria-label="Next page"
            class="w-10 h-10 rounded-full bg-white text-brand-ink shadow-xs flex items-center justify-center hover:bg-brand-primary hover:text-white disabled:opacity-40 transition-colors cursor-pointer"
            @click="goToPage(currentPage + 1)"
          >
            <i class="fa-solid fa-chevron-right text-xs"></i>
          </button>
        </div>
      </div>
    </section>

    <LandingCta :contact="contact" />
  </main>
</template>
