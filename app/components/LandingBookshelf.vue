<script setup lang="ts">
import type { Book } from '~/types/portfolio'

const props = defineProps<{
  books: Book[]
}>()

const { lang, t } = useLang()

const selectedCategory = ref('ALL')

const categories = computed(() => {
  const unique = Array.from(new Set(props.books.map(b => b.category)))
  return ['ALL', ...unique]
})

const filteredBooks = computed(() => {
  if (selectedCategory.value === 'ALL') return props.books
  return props.books.filter(b => b.category === selectedCategory.value)
})

const shelves = computed(() => {
  const chunks: Book[][] = []
  for (let i = 0; i < filteredBooks.value.length; i += 5) {
    chunks.push(filteredBooks.value.slice(i, i + 5))
  }
  return chunks
})
</script>

<template>
  <section id="bookshelf" class="py-24 lg:py-28 bg-brand-surface relative overflow-hidden">
    <div data-aos="fade-up" class="max-w-7xl mx-auto px-6 relative z-10">
      <!-- Header + Category Filter (Stacked cleanly so title isn't squeezed) -->
      <div class="mb-12 text-outfit">
        <div class="max-w-3xl mb-6">
          <UiSectionBadge :label="t.bookshelf.badge" variant="primary" class="mb-4" />
          <h2 class="text-4xl lg:text-5xl font-black text-brand-ink mb-3 leading-tight tracking-tight">
            <span>{{ t.bookshelf.titlePrefix }}</span>
            <span class="editorial-highlight">{{ t.bookshelf.titleHighlight }}</span>
          </h2>
          <p class="text-brand-ink-muted text-base sm:text-lg leading-relaxed max-w-2xl">
            {{ t.bookshelf.subtitle }}
          </p>
        </div>

        <div class="flex flex-wrap gap-2">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            class="px-4 py-2 rounded-full text-xs font-bold transition-all"
            :class="
              selectedCategory === cat
                ? 'bg-brand-primary text-white shadow-sm'
                : 'bg-white/80 text-brand-ink-muted hover:bg-white hover:text-brand-ink'
            "
            @click="selectedCategory = cat"
          >
            {{ cat === 'ALL' ? (lang === 'id' ? 'Semua' : 'All') : cat }}
          </button>
        </div>
      </div>

      <!-- Realistic Bookshelf Rows -->
      <div class="space-y-10">
        <div
          v-for="(shelfBooks, shelfIdx) in shelves"
          :key="shelfIdx"
          class="relative"
        >
          <!-- Books Row -->
          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5 sm:gap-6 px-2 sm:px-4">
            <div
              v-for="book in shelfBooks"
              :key="book.title"
              class="group relative flex flex-col items-center"
            >
              <!-- Compact Book Wrapper -->
              <div class="relative w-full max-w-[165px] aspect-[2/3] transition-transform duration-500 ease-out group-hover:-translate-y-2.5">
                <!-- Bookmark Ribbon Peeking at Bottom -->
                <div
                  class="absolute -bottom-2.5 right-5 w-3 h-6 bg-brand-accent shadow-sm transition-all duration-300 group-hover:h-8 z-0"
                  style="clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 72%, 0 100%);"
                ></div>

                <!-- Paper Page Edges (Right & Bottom Thickness) -->
                <div
                  class="absolute inset-0 translate-x-[4px] translate-y-[4px] rounded-r-xl rounded-l-[3px] bg-[#EFE9DC] shadow-sm z-0"
                  style="background-image: repeating-linear-gradient(to bottom, rgba(0,0,0,0.03) 0px, rgba(0,0,0,0.03) 1px, transparent 1px, transparent 3px);"
                ></div>

                <!-- Hardcover Front -->
                <div class="relative z-10 w-full h-full bg-white rounded-r-xl rounded-l-[3px] shadow-[0_10px_24px_rgba(22,27,24,0.12)] overflow-hidden flex flex-col justify-between p-4 pl-6">
                  <!-- Colored Hardcover Spine -->
                  <div :class="book.color" class="absolute left-0 top-0 bottom-0 w-3 shadow-[inset_-2px_0_4px_rgba(0,0,0,0.18)]"></div>
                  <!-- Cover Crease Groove -->
                  <div class="absolute left-3 top-0 bottom-0 w-[2px] bg-black/10"></div>
                  <div class="absolute left-3.5 top-0 bottom-0 w-[1px] bg-white/80"></div>

                  <!-- Top Cover Details -->
                  <div>
                    <span class="inline-block px-2 py-0.5 rounded-full bg-brand-surface text-brand-ink text-[8px] font-black uppercase tracking-widest mb-3">
                      {{ book.category }}
                    </span>
                    <h3 class="text-sm sm:text-[15px] font-black text-brand-ink leading-snug tracking-tight group-hover:text-brand-primary transition-colors line-clamp-4">
                      {{ book.title }}
                    </h3>
                  </div>

                  <!-- Bottom Author & Publisher Motif -->
                  <div class="pt-2">
                    <div class="w-6 h-0.5 bg-brand-accent mb-2 transition-all duration-300 group-hover:w-10"></div>
                    <p class="font-editorial italic text-sm text-brand-ink-muted leading-tight">
                      {{ book.author }}
                    </p>
                  </div>
                </div>
              </div>

              <!-- Soft Contact Shadow on Shelf -->
              <div class="w-[78%] max-w-[140px] h-2 bg-brand-ink/15 blur-sm rounded-full mt-2 transition-all duration-500 group-hover:scale-90 group-hover:opacity-60"></div>
            </div>
          </div>

          <!-- Physical Shelf Ledge -->
          <div class="mt-1 h-3 w-full rounded-full bg-gradient-to-b from-[#E5DEC9] to-[#D4CCB6] shadow-[0_8px_18px_rgba(22,27,24,0.08)]"></div>
        </div>
      </div>
    </div>
  </section>
</template>
