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
  <section id="articles" class="py-24 lg:py-28 bg-white relative overflow-hidden">
    <!-- Subtle Tech Monospace Ornament -->
    <div class="hidden lg:flex items-center space-x-2 absolute top-10 right-12 font-mono text-xs text-brand-primary/25 select-none pointer-events-none">
      <i class="fa-solid fa-feather-pointed text-[10px]"></i>
      <span>&lt;latest_notes /&gt;</span>
    </div>

    <div data-aos="fade-up" class="max-w-7xl mx-auto px-6 relative z-10">
      <div class="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
        <div class="max-w-2xl text-outfit">
          <UiSectionBadge :label="t.homeArticles.badge" variant="primary" class="mb-4" />
          <h2 class="text-4xl lg:text-5xl font-black text-brand-ink tracking-tight mb-4">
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
          v-for="(article, index) in articles"
          :key="article.path"
          :to="article.path"
          class="group relative overflow-hidden bg-brand-surface rounded-[32px] p-7 hover:bg-[#FCF9F3] hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(17,57,45,0.08)] transition-all duration-300 flex flex-col justify-between"
        >
          <!-- Subtle Corner Blueprint Dot-Grid -->
          <div
            class="absolute top-0 right-0 w-28 h-28 opacity-[0.06] pointer-events-none"
            style="background-image: radial-gradient(var(--color-brand-primary) 1.5px, transparent 1.5px); background-size: 12px 12px;"
          ></div>

          <div class="relative z-10">
            <div class="flex items-center justify-between gap-3 mb-6">
              <span class="px-3.5 py-1 bg-brand-accent/45 text-brand-ink rounded-full text-[10px] font-black uppercase tracking-widest">
                {{ article.category }}
              </span>
              <span class="font-mono text-xs font-black text-brand-primary/35 group-hover:text-brand-primary transition-colors">
                {{ String(index + 1).padStart(2, '0') }}
              </span>
            </div>

            <h3 class="text-xl font-black text-brand-ink mb-3 tracking-tight leading-snug group-hover:text-brand-primary transition-colors">
              {{ article.title }}
            </h3>
            <p class="text-brand-ink-muted text-sm leading-relaxed line-clamp-3 mb-8">
              {{ article.description }}
            </p>
          </div>

          <div class="relative z-10 flex items-center justify-between text-xs font-bold">
            <div class="flex items-center space-x-2 text-brand-ink-muted font-mono text-[11px]">
              <span>{{ article.date }}</span>
              <span>&bull;</span>
              <span>{{ article.readTime }}</span>
            </div>

            <span class="w-8 h-8 rounded-full bg-white group-hover:bg-brand-primary text-brand-ink group-hover:text-brand-accent flex items-center justify-center shadow-xs transition-colors">
              <i class="fa-solid fa-arrow-right text-[10px] group-hover:translate-x-0.5 transition-transform"></i>
            </span>
          </div>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
