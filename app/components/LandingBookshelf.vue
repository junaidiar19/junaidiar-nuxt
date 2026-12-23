<script setup lang="ts">
import type { Book } from '~/types/portfolio'

defineProps<{
  books: Book[]
}>()

const { t } = useLang()
</script>

<template>
  <section id="bookshelf" class="py-24 lg:py-28 bg-brand-surface relative overflow-hidden">
    <div class="max-w-7xl mx-auto px-6 relative z-10">
      <div class="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6 text-outfit">
        <div class="max-w-2xl">
          <UiSectionBadge :label="t.bookshelf.badge" variant="primary" class="mb-5" />
          <h2 class="text-4xl lg:text-5xl font-black text-brand-ink mb-4 leading-tight tracking-tight">
            <span>{{ t.bookshelf.titlePrefix }}</span>
            <span class="editorial-highlight">{{ t.bookshelf.titleHighlight }}</span>
          </h2>
          <p class="text-brand-ink-muted text-lg leading-relaxed">
            {{ t.bookshelf.subtitle }}
          </p>
        </div>

        <div class="inline-flex items-center space-x-3 px-4 py-2.5 rounded-full bg-white shadow-sm shrink-0">
          <i class="fa-solid fa-book-open text-brand-primary text-sm"></i>
          <span class="text-xs font-bold text-brand-ink-muted uppercase tracking-widest">{{ t.bookshelf.continuousLearning }}</span>
        </div>
      </div>

      <!-- 4-Column Editorial Reading Grid -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-5 lg:gap-6">
        <div
          v-for="book in books"
          :key="book.title"
          class="group relative bg-white rounded-3xl p-6 pl-8 border border-brand-ink/5 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between min-h-[210px] overflow-hidden"
        >
          <!-- Clean Spine Accent -->
          <div :class="book.color" class="absolute left-0 top-0 bottom-0 w-2"></div>

          <div>
            <span class="inline-block px-2.5 py-1 rounded-full bg-brand-surface text-brand-ink text-[10px] font-black uppercase tracking-widest mb-4">
              {{ book.category }}
            </span>
            <h3 class="text-base sm:text-lg font-black text-brand-ink leading-snug group-hover:text-brand-primary transition-colors mb-2">
              {{ book.title }}
            </h3>
          </div>

          <div class="pt-4 border-t border-brand-ink/10 flex items-center justify-between">
            <p class="text-xs font-bold text-brand-ink-muted">{{ book.author }}</p>
            <i class="fa-solid fa-bookmark text-xs text-brand-ink/20 group-hover:text-brand-primary transition-colors"></i>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
