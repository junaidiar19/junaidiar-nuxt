<script setup lang="ts">
import { formatArticleDate } from '~/utils/date'

interface TocLink {
  id: string
  text: string
  depth: number
  children?: TocLink[]
}

const route = useRoute()
const { t, lang } = useLang()
const { contact } = usePortfolio()

const { data: article } = await useAsyncData(
  `article-${route.path}`,
  () => queryCollection('articles').path(route.path).first(),
  {
    getCachedData: (key, nuxtApp) => nuxtApp.payload.data[key] ?? nuxtApp.static.data[key],
  },
)

if (!article.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Article not found',
  })
}

const { data: allArticles } = await useAsyncData(
  'article-nav-list',
  () =>
    queryCollection('articles')
      .select('path', 'title', 'category', 'readTime', 'date', 'lang', 'translationKey')
      .where('published', '=', true)
      .order('date', 'DESC')
      .all(),
  {
    getCachedData: (key, nuxtApp) => nuxtApp.payload.data[key] ?? nuxtApp.static.data[key],
  },
)

const sameLangArticles = computed(() => {
  const currentLang = article.value?.lang ?? 'id'
  return (allArticles.value ?? []).filter(item => (item.lang ?? 'id') === currentLang)
})

const currentIndex = computed(() =>
  sameLangArticles.value.findIndex(item => item.path === route.path),
)

const prevArticle = computed(() =>
  currentIndex.value > 0 ? sameLangArticles.value[currentIndex.value - 1] : null,
)

const nextArticle = computed(() =>
  currentIndex.value >= 0 && currentIndex.value < sameLangArticles.value.length - 1
    ? sameLangArticles.value[currentIndex.value + 1]
    : null,
)

watch(lang, async (newLang) => {
  const tKey = article.value?.translationKey
  if (!tKey || (article.value?.lang ?? 'id') === newLang) return
  const target = (allArticles.value ?? []).find(
    item => item.translationKey === tKey && (item.lang ?? 'id') === newLang,
  )
  if (target?.path && target.path !== route.path) {
    await navigateTo(target.path)
  }
})

const tocLinks = computed<TocLink[]>(() => {
  const body = article.value?.body as { toc?: { links?: TocLink[] } } | undefined
  return body?.toc?.links ?? []
})

const readingProgress = ref(0)
const copiedLink = ref(false)
const activeHeadingId = ref('')

const updateProgress = () => {
  if (!import.meta.client) return
  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  if (docHeight <= 0) {
    readingProgress.value = 0
    return
  }
  readingProgress.value = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100))

  // Update active TOC heading
  const ids = tocLinks.value.flatMap(l => [l.id, ...(l.children?.map(c => c.id) ?? [])])
  let current = ''
  for (const id of ids) {
    const el = document.getElementById(id)
    if (el && el.getBoundingClientRect().top <= 140) {
      current = id
    }
  }
  if (current) activeHeadingId.value = current
}

const copyArticleLink = async () => {
  if (!import.meta.client) return
  await navigator.clipboard.writeText(window.location.href)
  copiedLink.value = true
  setTimeout(() => {
    copiedLink.value = false
  }, 1500)
}

onMounted(() => {
  window.addEventListener('scroll', updateProgress, { passive: true })
  updateProgress()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateProgress)
})

usePageSeo({
  title: () => `${article.value?.title} — Junaidi A. Rahman`,
  description: () => article.value?.description ?? '',
  type: 'article',
  publishedTime: article.value?.date,
  author: 'Junaidi A. Rahman',
  jsonLd: () => ({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.value?.title,
    description: article.value?.description,
    datePublished: article.value?.date,
    url: `https://junaidi.web.id${route.path}`,
    image: 'https://junaidi.web.id/img/og-image.jpeg',
    author: {
      '@type': 'Person',
      name: 'Junaidi A. Rahman',
      url: 'https://junaidi.web.id/about',
    },
    publisher: {
      '@type': 'Person',
      name: 'Junaidi A. Rahman',
    },
  }),
})
</script>

<template>
  <main class="bg-brand-surface">
    <!-- Reading Progress Bar -->
    <div class="fixed top-0 left-0 right-0 h-1 z-[110] pointer-events-none">
      <div
        class="h-full bg-brand-accent transition-[width] duration-100"
        :style="{ width: `${readingProgress}%` }"
      ></div>
    </div>

    <article v-if="article" class="pt-24 pb-20 lg:pt-28 lg:pb-24">
      <div class="max-w-7xl mx-auto px-6">
        <!-- Top Actions -->
        <div class="flex flex-wrap items-center justify-between gap-4 mb-10">
          <NuxtLink
            to="/articles"
            class="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white text-xs font-black uppercase tracking-[0.15em] text-brand-ink-muted hover:text-brand-primary shadow-xs transition-colors"
          >
            <i class="fa-solid fa-arrow-left text-[10px]"></i>
            <span>{{ t.articlesPage.backToArticles }}</span>
          </NuxtLink>

          <button
            type="button"
            class="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white text-xs font-bold text-brand-ink-muted hover:text-brand-primary shadow-xs transition-colors cursor-pointer"
            @click="copyArticleLink"
          >
            <i class="fa-regular fa-copy text-[11px]"></i>
            <span>{{ copiedLink ? t.articlesPage.linkCopied : t.articlesPage.copyLink }}</span>
          </button>
        </div>

        <!-- Editorial Header -->
        <header data-aos="fade-up" class="max-w-4xl mb-14 text-outfit">
          <div class="flex flex-wrap items-center gap-3 mb-5">
            <span class="px-3.5 py-1 bg-brand-accent text-brand-ink rounded-full text-[10px] font-black uppercase tracking-widest">
              {{ article.category }}
            </span>
            <span class="text-xs font-semibold text-brand-ink-muted">
              {{ formatArticleDate(article.date, lang) }}
            </span>
            <span class="text-xs font-semibold text-brand-ink-muted">
              &bull; {{ article.readTime }}
            </span>
          </div>

          <h1 class="text-3xl sm:text-5xl lg:text-6xl font-black text-brand-ink tracking-tight leading-[1.08] mb-5">
            {{ article.title }}
          </h1>

          <p class="font-editorial italic text-xl sm:text-2xl text-brand-ink-muted leading-snug mb-7">
            {{ article.description }}
          </p>

          <!-- Compact Author Byline -->
          <div class="inline-flex items-center space-x-3 bg-white pl-2 pr-4 py-1.5 rounded-full shadow-xs">
            <NuxtImg
              src="/img/junaidi-new.jpg"
              alt="Junaidi A. Rahman"
              class="w-9 h-9 rounded-full object-cover"
            />
            <div class="text-left">
              <div class="text-xs font-black text-brand-ink leading-tight">
                Junaidi A. Rahman
              </div>
              <div class="text-[11px] font-semibold text-brand-ink-muted leading-tight">
                Software Engineer
              </div>
            </div>
          </div>
        </header>

        <!-- Open Editorial Canvas + Minimal Floating TOC -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div class="lg:col-span-8">
            <div class="article-prose max-w-[68ch] space-y-6">
              <ContentRenderer :value="article" />
            </div>

            <!-- Casual Author Sign-off Card -->
            <div class="mt-14 bg-white rounded-[24px] p-5 sm:p-6 shadow-[0_8px_30px_rgba(17,57,45,0.05)] flex flex-col sm:flex-row sm:items-center justify-between gap-5 text-outfit">
              <div class="flex items-start sm:items-center space-x-4 min-w-0">
                <NuxtImg
                  src="/img/junaidi-new.jpg"
                  alt="Junaidi A. Rahman"
                  class="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-cover ring-2 ring-brand-accent/60 shrink-0"
                />
                <div class="min-w-0">
                  <div class="flex flex-wrap items-center gap-2 mb-1">
                    <span class="text-base font-black text-brand-ink leading-tight">
                      Junaidi A. Rahman
                    </span>
                    <span class="px-2.5 py-0.5 rounded-full bg-brand-accent/45 text-[10px] font-black text-brand-ink">
                      Software Engineer
                    </span>
                  </div>
                  <p class="text-xs sm:text-sm text-brand-ink-muted leading-relaxed">
                    {{ t.footer.tagline }}
                  </p>
                </div>
              </div>

              <NuxtLink
                to="/about"
                class="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-brand-primary hover:bg-brand-ink text-white text-xs font-bold transition-colors shrink-0 self-start sm:self-center"
              >
                <span>{{ t.nav.items[1]?.label }}</span>
                <i class="fa-solid fa-arrow-right text-[10px]"></i>
              </NuxtLink>
            </div>

            <!-- Prev / Next Navigation -->
            <div v-if="prevArticle || nextArticle" class="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
              <NuxtLink
                v-if="prevArticle"
                :to="prevArticle.path"
                class="group bg-white rounded-2xl p-5 shadow-xs hover:shadow-md transition-all text-outfit"
              >
                <div class="text-[10px] font-black uppercase tracking-widest text-brand-ink-muted mb-1.5 flex items-center space-x-1.5">
                  <i class="fa-solid fa-arrow-left text-[9px]"></i>
                  <span>{{ t.articlesPage.prevArticle }}</span>
                </div>
                <div class="font-bold text-sm text-brand-ink group-hover:text-brand-primary transition-colors line-clamp-2">
                  {{ prevArticle.title }}
                </div>
              </NuxtLink>
              <div v-else></div>

              <NuxtLink
                v-if="nextArticle"
                :to="nextArticle.path"
                class="group bg-white rounded-2xl p-5 shadow-xs hover:shadow-md transition-all text-right text-outfit"
              >
                <div class="text-[10px] font-black uppercase tracking-widest text-brand-ink-muted mb-1.5 flex items-center justify-end space-x-1.5">
                  <span>{{ t.articlesPage.nextArticle }}</span>
                  <i class="fa-solid fa-arrow-right text-[9px]"></i>
                </div>
                <div class="font-bold text-sm text-brand-ink group-hover:text-brand-primary transition-colors line-clamp-2">
                  {{ nextArticle.title }}
                </div>
              </NuxtLink>
            </div>
          </div>

          <!-- Modern Spacious Floating TOC -->
          <aside v-if="tocLinks.length" class="hidden lg:block lg:col-span-4 lg:sticky lg:top-28 pl-6">
            <div class="flex items-center justify-between mb-5">
              <h2 class="text-[11px] font-black uppercase tracking-widest text-brand-primary/75 flex items-center space-x-2">
                <i class="fa-solid fa-list-ul text-[10px]"></i>
                <span>{{ t.articlesPage.tocTitle }}</span>
              </h2>
              <span class="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white text-brand-ink-muted shadow-2xs">
                {{ Math.round(readingProgress) }}%
              </span>
            </div>

            <nav class="border-l border-brand-primary/12 space-y-1">
              <template v-for="link in tocLinks" :key="link.id">
                <a
                  :href="`#${link.id}`"
                  class="block -ml-px border-l-2 pl-4 py-1.5 text-sm transition-colors leading-snug"
                  :class="
                    activeHeadingId === link.id
                      ? 'border-brand-primary text-brand-primary font-bold'
                      : 'border-transparent font-medium text-brand-ink-muted/80 hover:text-brand-ink'
                  "
                >
                  {{ link.text }}
                </a>

                <a
                  v-for="child in link.children"
                  :key="child.id"
                  :href="`#${child.id}`"
                  class="block -ml-px border-l-2 pl-7 py-1 text-xs transition-colors leading-snug"
                  :class="
                    activeHeadingId === child.id
                      ? 'border-brand-primary text-brand-primary font-bold'
                      : 'border-transparent text-brand-ink-muted/65 hover:text-brand-ink'
                  "
                >
                  {{ child.text }}
                </a>
              </template>
            </nav>
          </aside>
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
  color: var(--color-brand-ink);
  margin-top: 2.75rem;
  margin-bottom: 1rem;
  letter-spacing: -0.025em;
  line-height: 1.25;
  scroll-margin-top: 6rem;
}

.article-prose :deep(h3) {
  font-family: 'Outfit', sans-serif;
  font-size: 1.3rem;
  font-weight: 700;
  color: var(--color-brand-primary);
  margin-top: 2rem;
  margin-bottom: 0.75rem;
  line-height: 1.35;
  scroll-margin-top: 6rem;
}

.article-prose :deep(p) {
  font-size: 1.075rem;
  line-height: 1.85;
  color: rgba(22, 27, 24, 0.86);
  margin-bottom: 1.25rem;
}

.article-prose :deep(strong) {
  color: var(--color-brand-ink);
  font-weight: 700;
}

.article-prose :deep(a) {
  color: var(--color-brand-primary);
  font-weight: 600;
  text-decoration: underline;
  text-decoration-color: var(--color-brand-accent);
  text-underline-offset: 4px;
  text-decoration-thickness: 2px;
  transition: color 150ms ease;
}

.article-prose :deep(a:hover) {
  color: var(--color-brand-ink);
}

.article-prose :deep(ul),
.article-prose :deep(ol) {
  padding-left: 1.5rem;
  margin-top: 0.75rem;
  margin-bottom: 1.5rem;
}

.article-prose :deep(ul) {
  list-style-type: disc;
}

.article-prose :deep(ol) {
  list-style-type: decimal;
}

.article-prose :deep(li) {
  margin-bottom: 0.6rem;
  line-height: 1.8;
  color: rgba(22, 27, 24, 0.86);
}

.article-prose :deep(li::marker) {
  color: var(--color-brand-primary);
  font-weight: 700;
}

.article-prose :deep(pre) {
  background-color: #282c34;
  color: #abb2bf;
  padding: 1.25rem 1.5rem;
  border-radius: 1rem;
  border: 1px solid rgba(255, 255, 255, 0.08);
  overflow-x: auto;
  font-size: 0.875rem;
  line-height: 1.7;
  margin-top: 1.5rem;
  margin-bottom: 1.75rem;
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.12);
}

.article-prose :deep(pre code) {
  background: transparent;
  color: inherit;
  padding: 0;
  border: 0;
  border-radius: 0;
}

.article-prose :deep(code) {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.88em;
  font-style: normal;
}

.article-prose :deep(:not(pre) > code) {
  background-color: #f1f5f9;
  color: var(--color-brand-primary);
  padding: 0.15rem 0.42rem;
  border-radius: 0.4rem;
  border: 1px solid rgba(15, 23, 42, 0.08);
  font-weight: 600;
  font-size: 0.85em;
  font-style: normal;
}

.article-prose :deep(blockquote) {
  background-color: #ffffff;
  border-left: 4px solid var(--color-brand-accent);
  border-radius: 0 1rem 1rem 0;
  padding: 1.15rem 1.4rem;
  margin-top: 1.75rem;
  margin-bottom: 1.75rem;
  font-family: 'Instrument Serif', serif;
  font-size: 1.28rem;
  font-style: italic;
  line-height: 1.6;
  color: var(--color-brand-ink);
  box-shadow: 0 6px 20px rgba(17, 57, 45, 0.04);
}

.article-prose :deep(hr) {
  border: 0;
  height: 1px;
  background: rgba(17, 57, 45, 0.1);
  margin: 2.5rem 0;
}

.article-prose :deep(img) {
  border-radius: 1.25rem;
  box-shadow: 0 12px 32px rgba(17, 57, 45, 0.08);
  margin: 2rem 0;
}
</style>
