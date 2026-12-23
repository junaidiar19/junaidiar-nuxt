<script setup lang="ts">
import type { Activity } from '~/types/portfolio'

const props = defineProps<{
  activities: Activity[]
}>()

const { t, localize } = useLang()

const columns = computed(() => {
  const cols: [Activity[], Activity[], Activity[]] = [[], [], []]
  props.activities.forEach((item, index) => {
    cols[index % 3]!.push(item)
  })
  return cols
})
</script>

<template>
  <section id="activities" class="py-24 lg:py-28 bg-brand-primary text-white relative overflow-hidden">
    <div class="max-w-7xl mx-auto px-6">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        <!-- Left: Editorial Description -->
        <div class="lg:col-span-4 text-outfit">
          <UiSectionBadge :label="t.activities.badge" variant="dark" class="mb-5" />
          <h2 class="text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight mb-5">
            {{ t.activities.title }}
          </h2>
          <p class="text-white/75 text-base lg:text-lg leading-relaxed mb-8">
            {{ t.activities.subtitle }}
          </p>

          <div class="inline-flex items-center space-x-2.5 px-4 py-2 rounded-full bg-white/10 text-xs font-semibold text-brand-accent">
            <i class="fa-solid fa-computer-mouse text-[11px]"></i>
            <span>{{ t.activities.hoverHint }}</span>
          </div>
        </div>

        <!-- Right: 3-Column Stylish Vertical Marquee (Desktop & Tablet) -->
        <div class="lg:col-span-8">
          <div class="hidden sm:grid grid-cols-3 gap-4 h-[520px] overflow-hidden relative rounded-[32px]">
            <!-- Top & Bottom Gradient Masks -->
            <div class="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-brand-primary to-transparent z-20"></div>
            <div class="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-brand-primary to-transparent z-20"></div>

            <div
              v-for="(col, colIdx) in columns"
              :key="colIdx"
              class="group overflow-hidden"
            >
              <div
                class="flex flex-col gap-4 group-hover:[animation-play-state:paused]"
                :class="colIdx === 1 ? 'animate-marquee-down' : 'animate-marquee-up'"
              >
                <div
                  v-for="(activity, itemIdx) in [...col, ...col]"
                  :key="`${colIdx}-${itemIdx}-${activity.image}`"
                  class="relative aspect-[4/4.4] rounded-2xl overflow-hidden bg-white/10 group/card shrink-0"
                >
                  <NuxtImg
                    :src="activity.image"
                    :alt="localize(activity.title)"
                    loading="lazy"
                    class="w-full h-full object-cover transition-transform duration-500 group-hover/card:scale-105"
                  />
                  <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 p-4 flex items-end">
                    <p class="text-xs font-bold text-white leading-snug">
                      {{ localize(activity.title) }}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Mobile Touch Grid -->
          <div class="grid grid-cols-2 gap-3 sm:hidden">
            <div
              v-for="activity in activities"
              :key="activity.image"
              class="relative aspect-[4/4] rounded-2xl overflow-hidden bg-white/10"
            >
              <NuxtImg
                :src="activity.image"
                :alt="localize(activity.title)"
                loading="lazy"
                class="w-full h-full object-cover"
              />
              <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3 pt-6">
                <p class="text-[11px] font-semibold text-white leading-snug line-clamp-2">
                  {{ localize(activity.title) }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
