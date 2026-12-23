<script setup lang="ts">
import type { Activity } from '~/types/portfolio'

const props = defineProps<{
  activities: Activity[]
}>()

const { lang, t, localize } = useLang()

const isPaused = ref(false)
const isHovered = ref(false)
const selectedIndex = ref<number | null>(null)

const shouldPause = computed(() => isPaused.value || isHovered.value)

const selectedActivity = computed(() => {
  if (selectedIndex.value === null) return null
  return props.activities[selectedIndex.value] ?? null
})

const rows = computed(() => {
  const top: Array<{ item: Activity; originalIndex: number }> = []
  const bottom: Array<{ item: Activity; originalIndex: number }> = []

  props.activities.forEach((item, index) => {
    if (index % 2 === 0) top.push({ item, originalIndex: index })
    else bottom.push({ item, originalIndex: index })
  })

  return [top, bottom]
})

const openLightbox = (index: number) => {
  selectedIndex.value = index
}

const closeLightbox = () => {
  selectedIndex.value = null
}

const prevPhoto = () => {
  if (selectedIndex.value === null || !props.activities.length) return
  selectedIndex.value = (selectedIndex.value - 1 + props.activities.length) % props.activities.length
}

const nextPhoto = () => {
  if (selectedIndex.value === null || !props.activities.length) return
  selectedIndex.value = (selectedIndex.value + 1) % props.activities.length
}

const handleKeydown = (e: KeyboardEvent) => {
  if (selectedIndex.value === null) return
  if (e.key === 'Escape') closeLightbox()
  else if (e.key === 'ArrowLeft') prevPhoto()
  else if (e.key === 'ArrowRight') nextPhoto()
}

watch(selectedIndex, (val) => {
  if (import.meta.client) {
    document.body.classList.toggle('overflow-hidden', val !== null)
  }
})

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  if (import.meta.client) {
    document.body.classList.remove('overflow-hidden')
  }
})
</script>

<template>
  <section id="activities" class="py-24 lg:py-28 bg-brand-primary text-white relative overflow-hidden">
    <!-- Subtle Tech Blueprint Dot-Grid -->
    <div
      class="absolute inset-0 opacity-[0.07] pointer-events-none"
      style="background-image: radial-gradient(rgba(255, 255, 255, 0.55) 1px, transparent 1px); background-size: 26px 26px;"
    ></div>

    <!-- Top: Editorial Header & Controls -->
    <div data-aos="fade-up" class="max-w-7xl mx-auto px-6 relative z-10 mb-12">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div class="max-w-2xl text-outfit">
          <UiSectionBadge :label="t.activities.badge" variant="dark" class="mb-5" />
          <h2 class="text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight mb-4">
            {{ t.activities.title }}
          </h2>
          <p class="text-white/75 text-base lg:text-lg leading-relaxed">
            {{ t.activities.subtitle }}
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-3 shrink-0">
          <span class="px-4 py-2 rounded-full bg-white/10 font-mono text-xs font-bold text-brand-accent">
            {{ activities.length }}+ Moments
          </span>

          <button
            type="button"
            class="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-brand-accent text-brand-ink text-xs font-black hover:bg-white transition-colors"
            @click="isPaused = !isPaused"
          >
            <i :class="isPaused ? 'fa-solid fa-play' : 'fa-solid fa-pause'" class="text-[10px]"></i>
            <span>{{ isPaused ? (lang === 'id' ? 'Lanjutkan' : 'Resume') : (lang === 'id' ? 'Jeda' : 'Pause') }}</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Bottom: Full-Width 2-Row Stylish Horizontal Marquee -->
    <div
      class="relative z-10 space-y-5 overflow-hidden"
      @mouseenter="isHovered = true"
      @mouseleave="isHovered = false"
    >
      <!-- Soft Left & Right Edge Fades -->
      <div class="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-brand-primary to-transparent z-20"></div>
      <div class="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-brand-primary to-transparent z-20"></div>

      <div
        v-for="(row, rowIdx) in rows"
        :key="rowIdx"
        class="flex"
      >
        <div
          class="flex shrink-0"
          :class="rowIdx === 1 ? 'animate-marquee-right' : 'animate-marquee-left'"
          :style="{ animationPlayState: shouldPause ? 'paused' : 'running' }"
        >
          <div
            v-for="(entry, itemIdx) in [...row, ...row]"
            :key="`${rowIdx}-${itemIdx}-${entry.item.image}`"
            class="pr-5 shrink-0"
          >
            <button
              type="button"
              class="relative w-[270px] sm:w-[330px] aspect-[4/3] rounded-3xl overflow-hidden bg-white/10 group/card text-left block focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
              @click="openLightbox(entry.originalIndex)"
            >
              <NuxtImg
                :src="entry.item.image"
                :alt="localize(entry.item.title)"
                loading="lazy"
                class="w-full h-full object-cover transition-transform duration-500 group-hover/card:scale-105"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 p-5 flex flex-col justify-between">
                <span class="self-end w-8 h-8 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center text-xs">
                  <i class="fa-solid fa-expand"></i>
                </span>
                <p class="text-sm font-bold text-white leading-snug">
                  {{ localize(entry.item.title) }}
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Lightbox Modal -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition ease-out duration-200"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition ease-in duration-150"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="selectedActivity"
          class="fixed inset-0 z-[120] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          @click.self="closeLightbox"
        >
          <div class="relative max-w-4xl w-full bg-brand-primary rounded-3xl overflow-hidden shadow-2xl">
            <div class="flex items-center justify-between px-6 py-4">
              <span class="font-mono text-xs font-bold text-brand-accent">
                {{ String((selectedIndex ?? 0) + 1).padStart(2, '0') }} / {{ String(activities.length).padStart(2, '0') }}
              </span>
              <button
                type="button"
                aria-label="Close gallery preview"
                class="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                @click="closeLightbox"
              >
                <i class="fa-solid fa-xmark"></i>
              </button>
            </div>

            <div class="bg-black/40 flex items-center justify-center max-h-[70vh] overflow-hidden">
              <NuxtImg
                :src="selectedActivity.image"
                :alt="localize(selectedActivity.title)"
                class="max-h-[70vh] w-auto object-contain"
              />
            </div>

            <div class="px-6 py-4 flex items-center justify-between gap-4">
              <p class="text-sm sm:text-base font-bold text-white">
                {{ localize(selectedActivity.title) }}
              </p>
              <div class="flex items-center space-x-2 shrink-0">
                <button
                  type="button"
                  :aria-label="t.activities.prevAria"
                  class="w-10 h-10 rounded-full bg-white/10 hover:bg-brand-accent hover:text-brand-ink text-white flex items-center justify-center transition-colors"
                  @click="prevPhoto"
                >
                  <i class="fa-solid fa-chevron-left text-xs"></i>
                </button>
                <button
                  type="button"
                  :aria-label="t.activities.nextAria"
                  class="w-10 h-10 rounded-full bg-white/10 hover:bg-brand-accent hover:text-brand-ink text-white flex items-center justify-center transition-colors"
                  @click="nextPhoto"
                >
                  <i class="fa-solid fa-chevron-right text-xs"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>
