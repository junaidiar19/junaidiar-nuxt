<script setup lang="ts">
import type { Activity } from '~/types/portfolio'

defineProps<{
  activities: Activity[]
}>()

const { t, localize } = useLang()
const galleryRef = ref<HTMLElement | null>(null)
const scrollProgress = ref(0)

const updateProgress = () => {
  const el = galleryRef.value
  if (!el) return
  const maxScroll = el.scrollWidth - el.clientWidth
  scrollProgress.value = maxScroll > 0 ? (el.scrollLeft / maxScroll) * 100 : 0
}

const scrollLeft = () => galleryRef.value?.scrollBy({ left: -350, behavior: 'smooth' })
const scrollRight = () => galleryRef.value?.scrollBy({ left: 350, behavior: 'smooth' })
</script>

<template>
  <section id="activities" class="py-20 bg-white relative overflow-hidden">
    <div class="max-w-7xl mx-auto px-6">
      <div class="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div class="max-w-2xl">
          <UiSectionBadge :label="t.activities.badge" variant="compact-red" class="mb-4" />
          <h2 class="text-4xl font-black text-brand-ink tracking-tight">{{ t.activities.title }}</h2>
        </div>
        <p class="text-brand-ink-muted text-sm font-medium md:max-w-xs">
          {{ t.activities.subtitle }}
        </p>
      </div>

      <!-- Compact Horizontal Slider -->
      <div class="relative group">
        <div
          ref="galleryRef"
          class="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-4 pb-4 scroll-smooth"
          @scroll="updateProgress"
        >
          <div
            v-for="activity in activities"
            :key="activity.image"
            class="flex-none w-[280px] md:w-[350px] aspect-[4/3] snap-start bg-brand-surface-muted rounded-3xl overflow-hidden relative group/card shadow-sm hover:shadow-xl transition-all duration-500"
          >
            <NuxtImg
              :src="activity.image"
              :alt="localize(activity.title)"
              loading="lazy"
              class="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-105"
            />

            <!-- Mini Overlay -->
            <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-all duration-500 p-6 flex flex-col justify-end">
              <p class="text-white text-sm font-bold leading-tight transform translate-y-2 group-hover/card:translate-y-0 transition-transform duration-500 hidden md:block">
                {{ localize(activity.title) }}
              </p>
            </div>

            <!-- Permanent Badge for Mobile -->
            <div class="absolute bottom-0 left-0 right-0 md:hidden">
              <div class="bg-gradient-to-t from-black/70 via-black/40 to-transparent px-4 pt-6 pb-4 rounded-b-3xl text-[11px] text-white font-semibold leading-snug line-clamp-2">
                {{ localize(activity.title) }}
              </div>
            </div>
          </div>
        </div>

        <!-- Custom Scrollbar Indicator -->
        <div class="mt-8 flex items-center space-x-4">
          <div class="h-1 flex-1 bg-brand-surface-muted rounded-full overflow-hidden">
            <div class="h-full bg-brand-primary transition-all duration-150" :style="`width: ${scrollProgress}%`"></div>
          </div>
          <div class="flex space-x-2">
            <button
              type="button"
              :aria-label="t.activities.prevAria"
              class="w-10 h-10 rounded-full border border-brand-ink/15 flex items-center justify-center hover:bg-brand-primary hover:text-white transition-all text-brand-ink-muted"
              @click="scrollLeft"
            >
              <i class="fa-solid fa-chevron-left text-xs"></i>
            </button>
            <button
              type="button"
              :aria-label="t.activities.nextAria"
              class="w-10 h-10 rounded-full border border-brand-ink/15 flex items-center justify-center hover:bg-brand-primary hover:text-white transition-all text-brand-ink-muted"
              @click="scrollRight"
            >
              <i class="fa-solid fa-chevron-right text-xs"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
