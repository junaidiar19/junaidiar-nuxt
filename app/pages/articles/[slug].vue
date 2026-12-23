<script setup lang="ts">
const route = useRoute()
const { t } = useLang()
const { contact } = usePortfolio()

const { data: article } = await useAsyncData(`article-${route.path}`, () =>
  queryCollection('articles').path(route.path).first(),
)

if (!article.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Article not found',
  })
}

useSeoMeta({
  title: () => `${article.value?.title} — Junaidi Abdul Rahman`,
  description: () => article.value?.description ?? '',
  ogTitle: () => article.value?.title ?? '',
  ogDescription: () => article.value?.description ?? '',
  ogImage: '/img/og-image.jpeg',
})
</script>

<template>
  <main class="pt-32">
    <article v-if="article" class="py-16 lg:py-24 bg-white">
      <div class="max-w-3xl mx-auto px-6">
        <NuxtLink
          to="/articles"
          class="inline-flex items-center space-x-2 text-xs font-black uppercase tracking-[0.2em] text-gray-400 hover:text-[#FF2D20] transition-colors mb-10"
        >
          <i class="fa-solid fa-arrow-left text-[10px]"></i>
          <span>{{ t.articlesPage.backToArticles }}</span>
        </NuxtLink>

        <header class="mb-12 pb-10 border-b border-gray-100 text-outfit">
          <div class="flex flex-wrap items-center gap-4 mb-6">
            <span class="px-3 py-1 bg-red-50 text-[#FF2D20] rounded-lg text-[10px] font-black uppercase tracking-widest">
              {{ article.category }}
            </span>
            <span class="text-xs font-semibold text-gray-400">
              {{ t.articlesPage.publishedOn }} {{ article.date }}
            </span>
            <span class="text-xs font-semibold text-gray-400">
              &bull; {{ article.readTime }}
            </span>
          </div>

          <h1 class="text-3xl lg:text-5xl font-black text-[#1a202c] tracking-tight leading-tight mb-6">
            {{ article.title }}
          </h1>
          <p class="text-lg text-gray-500 leading-relaxed">
            {{ article.description }}
          </p>

          <div v-if="article.tags?.length" class="flex flex-wrap gap-2 mt-6">
            <span
              v-for="tag in article.tags"
              :key="tag"
              class="px-3 py-1 bg-gray-50 rounded-full border border-gray-200/70 text-[11px] font-bold text-gray-500"
            >
              #{{ tag }}
            </span>
          </div>
        </header>

        <div class="article-prose text-gray-700 leading-relaxed space-y-6">
          <ContentRenderer :value="article" />
        </div>
      </div>
    </article>

    <LandingCta :contact="contact" />
  </main>
</template>

<style scoped>
.article-prose :deep(h2) {
  font-family: 'Outfit', sans-serif;
  font-size: 1.75rem;
  font-weight: 800;
  color: #1a202c;
  margin-top: 2.5rem;
  margin-bottom: 1rem;
  letter-spacing: -0.02em;
}

.article-prose :deep(h3) {
  font-family: 'Outfit', sans-serif;
  font-size: 1.35rem;
  font-weight: 700;
  color: #1a202c;
  margin-top: 2rem;
  margin-bottom: 0.75rem;
}

.article-prose :deep(p) {
  font-size: 1.0625rem;
  line-height: 1.85;
  color: #374151;
}

.article-prose :deep(ul),
.article-prose :deep(ol) {
  padding-left: 1.5rem;
  space-y: 0.5rem;
}

.article-prose :deep(ul) {
  list-style-type: disc;
}

.article-prose :deep(ol) {
  list-style-type: decimal;
}

.article-prose :deep(li) {
  margin-bottom: 0.5rem;
  line-height: 1.75;
}

.article-prose :deep(pre) {
  background-color: #1a202c;
  color: #f8fafc;
  padding: 1.25rem 1.5rem;
  border-radius: 1rem;
  overflow-x: auto;
  font-size: 0.875rem;
  line-height: 1.6;
}

.article-prose :deep(code) {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.9em;
}

.article-prose :deep(blockquote) {
  border-left: 4px solid #ff2d20;
  padding-left: 1.25rem;
  font-style: italic;
  color: #4b5563;
}
</style>
