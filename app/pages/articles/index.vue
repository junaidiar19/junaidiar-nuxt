<script setup lang="ts">
const { t } = useLang()
const { contact } = usePortfolio()

const searchQuery = ref('')
const selectedCategory = ref('ALL')

const { data: articles } = await useAsyncData('all-articles', () =>
  queryCollection('articles')
    .where('published', '=', true)
    .order('date', 'DESC')
    .all(),
)

const categories = computed(() => {
  const list = articles.value?.map(a => a.category) ?? []
  return ['ALL', ...Array.from(new Set(list))]
})

const filteredArticles = computed(() => {
  const list = articles.value ?? []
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

useSeoMeta({
  title: () => t.value.articlesPage.seoTitle,
  description: () => t.value.articlesPage.seoDescription,
  ogTitle: () => t.value.articlesPage.seoTitle,
  ogDescription: () => t.value.articlesPage.seoDescription,
  ogImage: '/img/og-image.jpeg',
})
</script>

<template>
  <main class="pt-32">
    <section class="py-16 lg:py-24 bg-white">
      <div class="max-w-7xl mx-auto px-6">
        <div class="max-w-3xl mb-12 text-outfit">
          <UiSectionBadge :label="t.articlesPage.badge" variant="red" class="mb-6" />
          <h1 class="text-4xl lg:text-6xl font-black text-[#1a202c] tracking-tight leading-tight mb-6">
            {{ t.articlesPage.title }}
          </h1>
          <p class="text-lg lg:text-xl text-gray-500 leading-relaxed">
            {{ t.articlesPage.subtitle }}
          </p>
        </div>

        <!-- Search & Category Filter -->
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-14">
          <div class="flex flex-wrap gap-2">
            <button
              v-for="cat in categories"
              :key="cat"
              type="button"
              class="px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest transition-all"
              :class="selectedCategory === cat ? 'bg-[#FF2D20] text-white shadow-md shadow-red-200' : 'bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-[#1a202c]'"
              @click="selectedCategory = cat"
            >
              {{ cat === 'ALL' ? t.articlesPage.allCategories : cat }}
            </button>
          </div>

          <div class="relative w-full md:w-80">
            <i class="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
            <input
              v-model="searchQuery"
              type="search"
              :placeholder="t.articlesPage.searchPlaceholder"
              class="w-full pl-11 pr-4 py-3 rounded-2xl bg-gray-50 border border-gray-200 text-sm text-[#1a202c] placeholder:text-gray-400 focus:outline-none focus:border-[#FF2D20] transition-colors"
            >
          </div>
        </div>

        <!-- Articles Grid -->
        <div v-if="filteredArticles.length" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <NuxtLink
            v-for="article in filteredArticles"
            :key="article.path"
            :to="article.path"
            class="group bg-gray-50 rounded-[36px] p-8 border border-gray-100 hover:bg-white hover:border-[#FF2D20]/40 hover:shadow-2xl hover:shadow-orange-100/40 transition-all duration-500 flex flex-col justify-between"
          >
            <div>
              <div class="flex items-center justify-between gap-4 mb-6">
                <span class="px-3 py-1 bg-red-50 text-[#FF2D20] rounded-lg text-[10px] font-black uppercase tracking-widest">
                  {{ article.category }}
                </span>
                <span class="text-xs font-semibold text-gray-400">{{ article.readTime }}</span>
              </div>

              <h2 class="text-2xl font-black text-[#1a202c] mb-4 tracking-tight leading-snug group-hover:text-[#FF2D20] transition-colors">
                {{ article.title }}
              </h2>
              <p class="text-gray-600 text-sm leading-relaxed mb-6">
                {{ article.description }}
              </p>

              <div v-if="article.tags?.length" class="flex flex-wrap gap-2 mb-8">
                <span
                  v-for="tag in article.tags"
                  :key="tag"
                  class="px-3 py-1 bg-white rounded-full border border-gray-200/70 text-[10px] font-bold text-gray-500"
                >
                  #{{ tag }}
                </span>
              </div>
            </div>

            <div class="pt-6 border-t border-gray-200/70 flex items-center justify-between text-xs font-bold">
              <span class="text-gray-400">{{ article.date }}</span>
              <span class="text-[#1a202c] group-hover:text-[#FF2D20] inline-flex items-center space-x-2 transition-colors">
                <span>{{ t.articlesPage.readArticle }}</span>
                <i class="fa-solid fa-arrow-right text-[10px] group-hover:translate-x-1 transition-transform"></i>
              </span>
            </div>
          </NuxtLink>
        </div>

        <div v-else class="py-20 text-center bg-gray-50 rounded-[36px] border border-gray-100">
          <p class="text-gray-500 font-medium">{{ t.articlesPage.emptyState }}</p>
        </div>
      </div>
    </section>

    <LandingCta :contact="contact" />
  </main>
</template>
