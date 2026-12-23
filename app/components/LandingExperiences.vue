<script setup lang="ts">
import type { Award, Experience } from '~/types/portfolio'

const props = withDefaults(
  defineProps<{
    experiences: Experience[]
    awards?: Award[]
  }>(),
  {
    awards: () => [],
  },
)

const { t, localize } = useLang()

const activeIndex = ref(0)
const cardRefs = ref<HTMLElement[]>([])
let observer: IntersectionObserver | null = null

const setCardRef = (el: unknown, index: number) => {
  if (el instanceof HTMLElement) {
    cardRefs.value[index] = el
  }
}

const progressPercent = computed(() => {
  if (props.experiences.length <= 1) return 100
  return (activeIndex.value / (props.experiences.length - 1)) * 100
})

onMounted(() => {
  if (typeof IntersectionObserver === 'undefined') return

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const idx = Number((entry.target as HTMLElement).dataset.expIndex)
          if (!Number.isNaN(idx)) {
            activeIndex.value = idx
          }
        }
      }
    },
    {
      rootMargin: '-35% 0px -45% 0px',
      threshold: 0.1,
    },
  )

  for (const el of cardRefs.value) {
    if (el) observer.observe(el)
  }
})

onUnmounted(() => {
  observer?.disconnect()
  observer = null
})
</script>

<template>
  <section id="experiences" class="py-24 lg:py-28 bg-white relative overflow-hidden">
    <div class="max-w-5xl mx-auto px-6">
      <div class="max-w-2xl mb-14 text-outfit">
        <UiSectionBadge :label="t.experiences.badge" variant="primary" class="mb-5" />
        <h2 class="text-4xl lg:text-5xl font-black text-brand-ink mb-4 tracking-tight">
          {{ t.experiences.title }}
        </h2>
        <p class="text-brand-ink-muted text-lg">
          {{ t.experiences.subtitle }}
        </p>
      </div>

      <!-- Interactive Scroll-Reactive Vertical Career Timeline -->
      <div class="relative space-y-8">
        <!-- Base Rail & Dynamic Progress Fill -->
        <div class="hidden md:block absolute left-[23px] top-8 bottom-8 w-0.5 bg-brand-ink/10 rounded-full overflow-hidden">
          <div
            class="w-full bg-brand-primary transition-all duration-500 ease-out rounded-full"
            :style="{ height: `${progressPercent}%` }"
          ></div>
        </div>

        <div
          v-for="(exp, index) in experiences"
          :key="exp.company"
          :ref="el => setCardRef(el, index)"
          :data-exp-index="index"
          class="relative md:pl-16 group"
        >
          <!-- Interactive Timeline Node -->
          <div
            class="hidden md:flex absolute left-0 top-7 w-12 h-12 rounded-2xl items-center justify-center font-mono text-xs font-black transition-all duration-500 z-10"
            :class="
              activeIndex === index
                ? 'bg-brand-primary text-brand-accent scale-110 ring-4 ring-brand-accent/40 shadow-lg'
                : index < activeIndex
                  ? 'bg-brand-primary/85 text-white shadow-sm'
                  : 'bg-white text-brand-ink-muted border border-brand-ink/10 shadow-sm'
            "
          >
            {{ String(index + 1).padStart(2, '0') }}
          </div>

          <!-- Experience Card -->
          <div
            class="relative overflow-hidden rounded-[32px] p-6 sm:p-9 border transition-all duration-500"
            :class="
              activeIndex === index
                ? 'bg-[#FCF9F3] border-brand-primary/25 shadow-[0_14px_40px_rgba(17,57,45,0.07)]'
                : 'bg-brand-surface border-brand-ink/8 hover:border-brand-primary/20'
            "
          >
            <!-- Left Interactive Accent Strip -->
            <div
              class="absolute left-0 top-0 bottom-0 w-1.5 transition-colors duration-500"
              :class="activeIndex === index ? 'bg-brand-accent' : 'bg-brand-primary/15 group-hover:bg-brand-primary/50'"
            ></div>

            <!-- Subtle Tech Blueprint Corner Ornament -->
            <div
              class="absolute top-0 right-0 w-44 h-44 opacity-[0.06] pointer-events-none"
              style="background-image: radial-gradient(var(--color-brand-primary) 1.5px, transparent 1.5px); background-size: 14px 14px;"
            ></div>
            <span class="hidden sm:block absolute bottom-5 right-7 font-mono text-5xl font-black text-brand-primary/[0.05] select-none pointer-events-none">
              {{ String(index + 1).padStart(2, '0') }}
            </span>

            <!-- Company Header -->
            <div class="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-brand-ink/10">
              <div class="flex items-center space-x-4">
                <div v-if="exp.logo" class="w-14 h-14 shrink-0 bg-brand-surface rounded-2xl border border-brand-ink/10 p-2.5 flex items-center justify-center shadow-sm">
                  <NuxtImg :src="exp.logo" :alt="exp.company" loading="lazy" class="max-w-full max-h-full object-contain" />
                </div>
                <div v-else class="w-14 h-14 shrink-0 bg-brand-primary/10 rounded-2xl flex items-center justify-center text-brand-primary">
                  <i class="fa-solid fa-building text-xl"></i>
                </div>

                <div>
                  <h3 class="text-xl sm:text-2xl font-black text-brand-ink tracking-tight">
                    {{ exp.company }}
                  </h3>
                  <p v-if="exp.companyDesc" class="text-sm font-semibold text-brand-primary/85">
                    {{ localize(exp.companyDesc) }}
                  </p>
                </div>
              </div>

              <div class="flex flex-wrap items-center gap-2 shrink-0">
                <span
                  v-if="exp.location"
                  class="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/90 text-brand-ink-muted text-[11px] font-bold"
                >
                  <i class="fa-solid fa-location-dot text-[10px] text-brand-primary"></i>
                  <span>{{ localize(exp.location) }}</span>
                </span>
                <span class="px-3.5 py-1 rounded-full bg-brand-accent/35 text-brand-ink text-[11px] font-extrabold">
                  {{ localize(exp.period) }}
                </span>
              </div>
            </div>

            <!-- Single Role -->
            <div v-if="exp.roles.length === 1 && exp.roles[0]" class="relative z-10 pt-6">
              <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
                <h4 class="text-lg sm:text-xl font-extrabold text-brand-primary">
                  {{ exp.roles[0].title }}
                </h4>
                <span
                  v-if="index === 0"
                  class="px-3 py-0.5 rounded-full bg-brand-primary text-brand-accent text-[10px] font-black uppercase tracking-widest"
                >
                  {{ t.experiences.presentLabel }}
                </span>
              </div>

              <ul class="space-y-2.5 max-w-3xl">
                <li
                  v-for="(point, pIdx) in localize(exp.roles[0].points)"
                  :key="pIdx"
                  class="flex items-start space-x-3 text-brand-ink/80 text-sm sm:text-[15px] leading-relaxed"
                >
                  <span class="mt-2 w-1.5 h-1.5 rounded-full bg-brand-primary shrink-0"></span>
                  <span>{{ point }}</span>
                </li>
              </ul>
            </div>

            <!-- Multi-Role Nested Sub-Timeline (e.g., Digitaliz) -->
            <div v-else class="relative z-10 pt-6 pl-4 sm:pl-6 border-l-2 border-brand-primary/20 space-y-8">
              <div
                v-for="(role, rIdx) in exp.roles"
                :key="`${role.title}-${rIdx}`"
                class="relative"
              >
                <span
                  class="absolute -left-[23px] sm:-left-[31px] top-1.5 w-3 h-3 rounded-full border-2 border-white"
                  :class="rIdx === 0 ? 'bg-brand-accent ring-2 ring-brand-primary' : 'bg-brand-primary/60'"
                ></span>

                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 mb-3">
                  <h4 class="text-lg font-extrabold text-brand-ink">
                    {{ role.title }}
                  </h4>
                  <span class="font-mono text-xs font-bold text-brand-primary bg-white/80 px-3 py-1 rounded-full self-start sm:self-auto">
                    {{ localize(role.period) }}
                  </span>
                </div>

                <ul class="space-y-2 max-w-3xl">
                  <li
                    v-for="(point, pIdx) in localize(role.points)"
                    :key="pIdx"
                    class="flex items-start space-x-3 text-brand-ink/80 text-sm sm:text-[15px] leading-relaxed"
                  >
                    <span class="mt-2 w-1.5 h-1.5 rounded-full bg-brand-primary/70 shrink-0"></span>
                    <span>{{ point }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Exclusive Honors & Awards Showcase -->
      <div v-if="awards.length" class="mt-14">
        <div
          v-for="award in awards"
          :key="award.year"
          class="relative overflow-hidden rounded-[32px] bg-brand-primary text-white p-7 sm:p-10 shadow-[0_20px_50px_rgba(17,57,45,0.22)] border border-brand-accent/40"
        >
          <div class="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-brand-accent/15 blur-3xl pointer-events-none"></div>

          <div class="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div class="flex items-center space-x-5">
              <div class="w-16 h-16 shrink-0 rounded-2xl bg-brand-accent text-brand-ink flex items-center justify-center shadow-lg ring-4 ring-brand-accent/25">
                <i class="fa-solid fa-trophy text-2xl"></i>
              </div>

              <div>
                <p class="font-mono text-[10px] font-black uppercase tracking-[0.25em] text-brand-accent mb-1">
                  {{ t.experiences.awardsBadge }}
                </p>
                <h3 class="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  {{ localize(award.title) }}
                </h3>
                <p class="font-editorial italic text-xl text-white/85">
                  {{ award.issuer }}
                </p>
              </div>
            </div>

            <div class="self-start sm:self-center shrink-0 px-5 py-2.5 rounded-full bg-white/10 border border-brand-accent/40 font-mono text-sm font-black text-brand-accent tracking-widest">
              {{ award.year }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
