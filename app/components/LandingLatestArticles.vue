<script setup lang="ts">
interface ArticleSummary {
  path: string
  title: string
  description: string
  date: string
  category: string
  readTime: string
}

defineProps<{
  articles: ArticleSummary[]
}>()

const { t } = useLang()
</script>

<template>
  <section id="articles" class="py-32 bg-white relative">
    <div class="max-w-7xl mx-auto px-6">
      <div class="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div class="max-w-2xl text-outfit">
          <UiSectionBadge :label="t.homeArticles.badge" variant="red" class="mb-4" />
          <h2 class="text-5xl lg:text-6xl font-black text-[#1a202c] tracking-tight mb-4">
            {{ t.homeArticles.title }}
          </h2>
          <p class="text-gray-500 text-lg">
            {{ t.homeArticles.subtitle }}
          </p>
        </div>

        <NuxtLink
          to="/articles"
          class="inline-flex items-center space-x-2 text-xs font-black uppercase tracking-[0.2em] text-[#FF2D20] hover:text-[#1a202c] transition-colors shrink-0"
        >
          <span>{{ t.homeArticles.readAll }}</span>
          <i class="fa-solid fa-arrow-right text-[10px]"></i>
        </NuxtLink>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <NuxtLink
          v-for="article in articles"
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

            <h3 class="text-2xl font-black text-[#1a202c] mb-4 tracking-tight leading-snug group-hover:text-[#FF2D20] transition-colors">
              {{ article.title }}
            </h3>
            <p class="text-gray-600 text-sm leading-relaxed line-clamp-3 mb-8">
              {{ article.description }}
            </p>
          </div>

          <div class="pt-6 border-t border-gray-200/70 flex items-center justify-between text-xs font-bold">
            <span class="text-gray-400">{{ article.date }}</span>
            <span class="text-[#1a202c] group-hover:text-[#FF2D20] inline-flex items-center space-x-2 transition-colors">
              <span>{{ t.homeArticles.readArticle }}</span>
              <i class="fa-solid fa-arrow-right text-[10px] group-hover:translate-x-1 transition-transform"></i>
            </span>
          </div>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
