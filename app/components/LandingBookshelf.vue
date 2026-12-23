<script setup lang="ts">
import type { Book } from '~/types/portfolio'

defineProps<{
  books: Book[]
}>()

const { t } = useLang()
</script>

<template>
  <section id="bookshelf" class="py-28 bg-brand-surface relative overflow-hidden">
    <div class="max-w-7xl mx-auto px-6 relative z-10">
      <div class="flex flex-col lg:flex-row gap-16 lg:gap-20 items-center">
        <!-- Left: Info -->
        <div class="lg:w-1/3 text-outfit">
          <UiSectionBadge :label="t.bookshelf.badge" variant="primary" class="mb-6" />
          <h2 class="text-4xl lg:text-5xl font-black text-brand-ink mb-6 leading-tight">
            <span>{{ t.bookshelf.titlePrefix }}</span>
            <span class="editorial-highlight">{{ t.bookshelf.titleHighlight }}</span>
          </h2>
          <p class="text-brand-ink-muted text-lg leading-relaxed mb-8">
            {{ t.bookshelf.subtitle }}
          </p>
          <div class="flex items-center space-x-4">
            <div class="w-11 h-11 rounded-full bg-white flex items-center justify-center text-brand-primary shadow-sm">
              <i class="fa-solid fa-book-open"></i>
            </div>
            <p class="text-xs font-bold text-brand-ink-muted uppercase tracking-widest">{{ t.bookshelf.continuousLearning }}</p>
          </div>
        </div>

        <!-- Right: Realistic Bookshelf Grid -->
        <div class="lg:w-2/3 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          <div v-for="book in books" :key="book.title" class="group relative">
            <div class="relative aspect-[3/4.6] bg-white rounded-r-2xl rounded-l-sm shadow-[10px_10px_30px_rgba(0,0,0,0.06)] border-y border-r border-brand-ink/5 p-6 flex flex-col justify-between transition-all duration-500 group-hover:-translate-y-3 group-hover:rotate-[-2deg] cursor-default overflow-hidden">
              <!-- Colored Spine -->
              <div :class="book.color" class="absolute left-0 top-0 bottom-0 w-2 opacity-90"></div>
              <div class="absolute left-3 top-0 bottom-0 w-[1px] bg-black/5"></div>

              <!-- Content -->
              <div class="relative z-10 pl-2">
                <div :class="book.color" class="inline-block px-2 py-0.5 rounded-md text-[7px] text-white font-black uppercase tracking-widest mb-5 shadow-sm">
                  {{ book.category }}
                </div>

                <h4 class="text-sm font-black text-brand-ink leading-tight mb-3 tracking-tight group-hover:text-brand-primary transition-colors line-clamp-4">{{ book.title }}</h4>
                <div class="w-6 h-0.5 bg-brand-surface-muted mb-3 group-hover:w-full transition-all duration-500"></div>
                <p class="text-[9px] font-bold text-brand-ink-muted uppercase tracking-[0.15em]">{{ book.author }}</p>
              </div>

              <!-- Footer Details -->
              <div class="relative z-10 pl-2 flex justify-between items-center opacity-40 group-hover:opacity-100 transition-opacity">
                <div class="flex space-x-0.5">
                  <div class="w-1 h-1 bg-brand-ink/30 rounded-full"></div>
                  <div class="w-1 h-1 bg-brand-ink/30 rounded-full"></div>
                  <div class="w-1 h-1 bg-brand-ink/30 rounded-full"></div>
                </div>
                <i class="fa-solid fa-bookmark text-[9px] text-brand-ink/30 group-hover:text-brand-primary"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
