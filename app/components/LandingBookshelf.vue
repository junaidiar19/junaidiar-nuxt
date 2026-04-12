<script setup lang="ts">
defineProps<{
  books: Array<{
    title: string
    author: string
    color: string
    category: string
  }>
}>()

const { lang } = useLang()
</script>

<template>
  <section id="bookshelf" class="py-32 bg-gray-50 relative overflow-hidden">
    <!-- Decorative background elements -->
    <div class="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>

    <div class="max-w-7xl mx-auto px-6 relative z-10">
      <div class="flex flex-col lg:flex-row gap-20 items-center">

        <!-- Left: Info -->
        <div class="lg:w-1/3 text-outfit">
          <span class="inline-block px-4 py-2 bg-red-50 text-[#FF2D20] rounded-lg text-xs font-black uppercase tracking-widest mb-6">
            {{ lang === 'id' ? 'PERTUMBUHAN DIRI' : 'SELF GROWTH' }}
          </span>
          <h2 class="text-4xl lg:text-5xl font-black text-[#1a202c] mb-8 leading-tight">
            <span>{{ lang === 'id' ? 'Mindset & ' : 'Mindset & ' }}</span>
            <span class="text-[#FF2D20]">Growth Library</span>
          </h2>
          <p class="text-gray-600 text-lg leading-relaxed mb-10">
            <span v-if="lang === 'id'">Daftar buku yang membentuk perspektif saya tentang kepemimpinan, strategi bisnis, psikologi uang, dan efisiensi kerja.</span>
            <span v-else>A curated list of books that shaped my perspective on leadership, business strategy, money psychology, and work efficiency.</span>
          </p>
          <div class="flex items-center space-x-4">
            <div class="w-12 h-12 rounded-full bg-white border border-gray-100 flex items-center justify-center text-[#FF2D20] shadow-sm">
              <i class="fa-solid fa-book-open"></i>
            </div>
            <p class="text-xs font-bold text-gray-400 uppercase tracking-widest">{{ lang === 'id' ? 'Belajar Tanpa Henti' : 'Continuous Learning' }}</p>
          </div>
        </div>

        <!-- Right: Realistic Bookshelf Grid -->
        <div class="lg:w-2/3 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          <div v-for="(book, index) in books" :key="index" class="group relative">
            <!-- Book "Hardcover" Component -->
            <div class="relative aspect-[3/4.6] bg-white rounded-r-2xl rounded-l-sm shadow-[10px_10px_30px_rgba(0,0,0,0.08),-5px_0_10px_rgba(0,0,0,0.02)] border-y border-r border-gray-100 p-7 flex flex-col justify-between transition-all duration-700 group-hover:-translate-y-5 group-hover:rotate-[-3deg] group-hover:shadow-[25px_30px_60px_rgba(0,0,0,0.12)] cursor-default overflow-hidden">

              <!-- Colored Spine -->
              <div :class="book.color" class="absolute left-0 top-0 bottom-0 w-2 shadow-[inset_-3px_0_5px_rgba(0,0,0,0.15)] opacity-90"></div>
              <div class="absolute left-3 top-0 bottom-0 w-[1px] bg-black/5"></div>

              <!-- Content -->
              <div class="relative z-10 pl-2">
                <!-- Category Badge -->
                <div :class="book.color" class="inline-block px-2 py-0.5 rounded-md text-[7px] text-white font-black uppercase tracking-widest mb-6 shadow-sm group-hover:scale-110 transition-transform">
                  {{ book.category }}
                </div>

                <h4 class="text-sm font-black text-[#1a202c] leading-tight mb-4 tracking-tight group-hover:text-[#FF2D20] transition-colors line-clamp-4">{{ book.title }}</h4>
                <div class="w-6 h-0.5 bg-gray-100 mb-4 group-hover:w-full transition-all duration-700"></div>
                <p class="text-[9px] font-bold text-gray-400 uppercase tracking-[0.15em]">{{ book.author }}</p>
              </div>

              <!-- Footer Details -->
              <div class="relative z-10 pl-2 flex justify-between items-center opacity-40 group-hover:opacity-100 transition-opacity">
                <div class="flex space-x-0.5">
                  <div class="w-1 h-1 bg-gray-300 rounded-full"></div>
                  <div class="w-1 h-1 bg-gray-300 rounded-full"></div>
                  <div class="w-1 h-1 bg-gray-300 rounded-full"></div>
                </div>
                <i class="fa-solid fa-bookmark text-[9px] text-gray-300 group-hover:text-[#FF2D20]/40"></i>
              </div>
            </div>

            <!-- Drop Shadow -->
            <div class="absolute -bottom-4 inset-x-8 h-6 bg-black/[0.04] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-full translate-y-4"></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
