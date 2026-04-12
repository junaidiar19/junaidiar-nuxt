<script setup lang="ts">
defineProps<{
  activities: Array<{
    image: string
    title: { id: string; en: string }
  }>
}>()

const { lang } = useLang()
const galleryRef = ref<HTMLElement | null>(null)
const scrollProgress = ref(0)

const updateProgress = () => {
  const el = galleryRef.value
  if (!el) return
  scrollProgress.value = (el.scrollLeft / (el.scrollWidth - el.clientWidth)) * 100
}

const scrollLeft = () => galleryRef.value?.scrollBy({ left: -350, behavior: 'smooth' })
const scrollRight = () => galleryRef.value?.scrollBy({ left: 350, behavior: 'smooth' })
</script>

<template>
  <section id="activities" class="py-20 bg-white relative overflow-hidden">
    <div class="max-w-7xl mx-auto px-6">
      <div class="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div class="max-w-2xl">
          <span class="inline-block px-3 py-1 bg-red-50 text-[#FF2D20] rounded-lg text-[10px] font-black uppercase tracking-widest mb-4">
            {{ lang === 'id' ? 'DI LUAR DUNIA CODING' : 'BEYOND THE CODE' }}
          </span>
          <h2 class="text-4xl font-black text-[#1a202c] tracking-tight">{{ lang === 'id' ? 'Galeri Aktivitas' : 'Activity Gallery' }}</h2>
        </div>
        <p class="text-gray-500 text-sm font-medium md:max-w-xs">
          {{ lang === 'id' ? 'Momen profesional di luar coding yang membentuk mindset saya.' : 'Professional moments beyond coding that shape my mindset.' }}
        </p>
      </div>

      <!-- Compact Horizontal Slider -->
      <div class="relative group">
        <div
          ref="galleryRef"
          @scroll="updateProgress"
          class="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-4 pb-4 scroll-smooth"
        >
          <div
            v-for="(activity, index) in activities"
            :key="index"
            class="flex-none w-[280px] md:w-[350px] aspect-[4/3] snap-start bg-gray-100 rounded-3xl overflow-hidden relative group/card shadow-sm hover:shadow-xl transition-all duration-500"
          >
            <img :src="activity.image" :alt="activity.title.en" class="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-105">

            <!-- Mini Overlay -->
            <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-all duration-500 p-6 flex flex-col justify-end">
              <p class="text-white text-sm font-bold leading-tight transform translate-y-2 group-hover/card:translate-y-0 transition-transform duration-500 hidden md:block">
                {{ lang === 'id' ? activity.title.id : activity.title.en }}
              </p>
            </div>

            <!-- Permanent Badge for Mobile -->
            <div class="absolute bottom-0 left-0 right-0 md:hidden">
              <div class="bg-gradient-to-t from-black/70 via-black/40 to-transparent px-4 pt-6 pb-4 rounded-b-3xl text-[11px] text-white font-semibold leading-snug line-clamp-2">
                {{ lang === 'id' ? activity.title.id : activity.title.en }}
              </div>
            </div>
          </div>
        </div>

        <!-- Custom Scrollbar Indicator -->
        <div class="mt-8 flex items-center space-x-4">
          <div class="h-1 flex-1 bg-gray-100 rounded-full overflow-hidden">
            <div class="h-full bg-[#FF2D20] transition-all duration-150" :style="`width: ${scrollProgress}%`"></div>
          </div>
          <div class="flex space-x-2">
            <button @click="scrollLeft" class="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-[#FF2D20] hover:text-white transition-all text-gray-600">
              <i class="fa-solid fa-chevron-left text-xs"></i>
            </button>
            <button @click="scrollRight" class="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-[#FF2D20] hover:text-white transition-all text-gray-600">
              <i class="fa-solid fa-chevron-right text-xs"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
