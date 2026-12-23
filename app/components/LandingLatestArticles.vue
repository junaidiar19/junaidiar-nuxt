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
  <section id="articles" class="py-28 bg-white relative">
    <div class="max-w-7xl mx-auto px-6">
      <div class="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
        <div class="max-w-2xl text-outfit">
          <UiSectionBadge :label="t.homeArticles.badge" variant="primary" class="mb-4" />
          <h2 class="text-4xl lg:text-6xl font-black text-brand-ink tracking-tight mb-4">
            {{ t.homeArticles.title }}
          </h2>
          <p class="text-brand-ink-muted text-lg">
            {{ t.homeArticles.subtitle }}
          </p>
        </div>

        <NuxtLink
          to="/articles"
          class="inline-flex items-center space-x-2.5 pl-5 pr-2 py-2 bg-brand-surface hover:bg-brand-primary hover:text-white text-brand-ink rounded-full text-xs font-bold transition-colors shrink-0"
        >
          <span>{{ t.homeArticles.readAll }}</span>
          <span class="w-6 h-6 rounded-full bg-brand-accent text-brand-ink flex items-center justify-center">
            <i class="fa-solid fa-arrow-right text-[9px]"></i>
          </span>
        </NuxtLink>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <NuxtLink
          v-for="article in articles"
          :key="article.path"
          :to="article.path"
          class="group bg-brand-surface rounded-[32px] p-7 border border-brand-ink/5 hover:bg-white hover:border-brand-primary/30 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
        >
          <div>
            <div class="flex items-center justify-between gap-4 mb-5">
              <span class="px-3 py-1 bg-brand-accent/40 text-brand-ink rounded-full text-[10px] font-black uppercase tracking-widest">
                {{ article.category }}
              </span>
              <span class="text-xs font-semibold text-brand-ink-muted">{{ article.readTime }}</span>
            </div>

            <h3 class="text-xl font-black text-brand-ink mb-3 tracking-tight leading-snug group-hover:text-brand-primary transition-colors">
              {{ article.title }}
            </h3>
            <p class="text-brand-ink-muted text-sm leading-relaxed line-clamp-3 mb-6">
              {{ article.description }}
            </p>
          </div>

          <div class="pt-5 border-t border-brand-ink/10 flex items-center justify-between text-xs font-bold">
            <span class="text-brand-ink-muted">{{ article.date }}</span>
            <span class="text-brand-primary inline-flex items-center space-x-2">
              <span>{{ t.homeArticles.readArticle }}</span>
              <i class="fa-solid fa-arrow-right text-[10px] group-hover:translate-x-1 transition-transform"></i>
            </span>
          </div>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
