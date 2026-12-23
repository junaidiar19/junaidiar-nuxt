<script setup lang="ts">
defineProps<{ years: number }>()

const { t } = useLang()
const active = ref(0)
let rotationTimer: ReturnType<typeof setInterval> | null = null

const currentSlide = computed(() => t.value.hero.slides[active.value] ?? t.value.hero.slides[0])

const techStack = [
  { name: 'Laravel', icon: 'devicon-laravel-original text-[#FF2D20]' },
  { name: 'PHP 8.x', icon: 'devicon-php-plain text-indigo-400' },
  { name: 'Vue / Nuxt', icon: 'devicon-vuejs-plain text-emerald-400' },
  { name: 'Tailwind', icon: 'devicon-tailwindcss-original text-sky-400' },
  { name: 'MySQL', icon: 'devicon-mysql-original text-amber-400' },
  { name: 'Redis', icon: 'devicon-redis-plain text-rose-400' },
]

const hubLinks = computed(() => [
  {
    to: '/projects',
    title: t.value.hero.hubs.showcase.title,
    desc: t.value.hero.hubs.showcase.desc,
    icon: 'fa-solid fa-layer-group',
    accent: 'from-[#FF2D20]/20 to-orange-500/10 text-[#FF6B5B]',
  },
  {
    to: '/tools',
    title: t.value.hero.hubs.tools.title,
    desc: t.value.hero.hubs.tools.desc,
    icon: 'fa-solid fa-terminal',
    accent: 'from-indigo-500/20 to-cyan-500/10 text-cyan-400',
  },
  {
    to: '/articles',
    title: t.value.hero.hubs.articles.title,
    desc: t.value.hero.hubs.articles.desc,
    icon: 'fa-solid fa-newspaper',
    accent: 'from-emerald-500/20 to-teal-500/10 text-emerald-400',
  },
])

onMounted(() => {
  rotationTimer = setInterval(() => {
    active.value = (active.value + 1) % t.value.hero.slides.length
  }, 3500)
})

onUnmounted(() => {
  if (rotationTimer) {
    clearInterval(rotationTimer)
    rotationTimer = null
  }
})
</script>

<template>
  <section class="relative bg-[#0B0F19] text-white pt-28 pb-16 lg:pt-32 lg:pb-20 overflow-hidden">
    <!-- Tech Grid Pattern -->
    <div
      class="absolute inset-0 opacity-[0.14] pointer-events-none"
      style="background-image: radial-gradient(rgba(148, 163, 184, 0.35) 1px, transparent 1px); background-size: 28px 28px;"
    ></div>

    <!-- Colorful Gradient Mesh Glows -->
    <div class="absolute -top-24 left-1/4 w-[420px] h-[420px] bg-[#FF2D20]/20 rounded-full blur-[140px] pointer-events-none"></div>
    <div class="absolute top-1/3 right-1/5 w-[380px] h-[380px] bg-indigo-500/20 rounded-full blur-[140px] pointer-events-none"></div>
    <div class="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[260px] bg-cyan-500/15 rounded-full blur-[140px] pointer-events-none"></div>

    <div class="max-w-5xl mx-auto px-6 relative z-10 text-center">
      <!-- Availability Pill -->
      <div class="inline-flex items-center space-x-2.5 bg-white/[0.06] backdrop-blur-md text-gray-200 px-4 py-1.5 rounded-full text-[11px] font-bold tracking-[0.18em] uppercase mb-5">
        <span class="relative flex h-2 w-2">
          <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
        </span>
        <span>{{ t.hero.available }}</span>
      </div>

      <!-- Greeting & Rotating Role -->
      <div class="flex flex-col items-center gap-1.5 mb-3">
        <p class="text-base sm:text-lg font-medium text-gray-300 tracking-tight">
          {{ t.hero.greeting }}
        </p>
        <div class="h-6 flex items-center justify-center">
          <Transition
            mode="out-in"
            enter-active-class="transition ease-out duration-300"
            enter-from-class="opacity-0 translate-y-2"
            enter-to-class="opacity-100 translate-y-0"
            leave-active-class="transition ease-in duration-200"
            leave-from-class="opacity-100 translate-y-0"
            leave-to-class="opacity-0 -translate-y-2"
          >
            <p :key="currentSlide?.title" class="text-xs sm:text-sm font-black uppercase tracking-[0.25em] text-cyan-400">
              {{ currentSlide?.title }}
            </p>
          </Transition>
        </div>
      </div>

      <!-- Centered Headline -->
      <h1 class="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] mb-5">
        <Transition
          mode="out-in"
          enter-active-class="transition ease-out duration-300"
          enter-from-class="opacity-0 translate-y-3"
          enter-to-class="opacity-100 translate-y-0"
          leave-active-class="transition ease-in duration-200"
          leave-from-class="opacity-100 translate-y-0"
          leave-to-class="opacity-0 -translate-y-3"
        >
          <span :key="currentSlide?.accent" class="block">
            <span class="text-white">{{ currentSlide?.desc }}</span>
            <span class="bg-gradient-to-r from-[#FF2D20] via-amber-400 to-cyan-400 bg-clip-text text-transparent">
              {{ currentSlide?.accent }}
            </span>.
          </span>
        </Transition>
      </h1>

      <p class="text-base sm:text-lg text-gray-400 leading-relaxed mb-8 max-w-2xl mx-auto">
        {{ t.hero.intro }}
      </p>

      <!-- Primary CTAs -->
      <div class="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
        <NuxtLink
          to="/contact"
          class="w-full sm:w-auto px-8 py-4 orange-gradient text-white rounded-full font-bold shadow-lg shadow-red-500/25 hover:shadow-red-500/40 hover:-translate-y-0.5 transition-all text-center"
        >
          {{ t.hero.ctaWork }}
        </NuxtLink>
        <NuxtLink
          to="/projects"
          class="w-full sm:w-auto px-8 py-4 bg-white/[0.08] hover:bg-white/[0.14] text-white backdrop-blur-md rounded-full font-bold hover:-translate-y-0.5 transition-all text-center"
        >
          {{ t.hero.ctaPortfolio }}
        </NuxtLink>
      </div>

      <!-- 3 Hub Quick-Links: Showcase, Tools, Articles -->
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left mb-12">
        <NuxtLink
          v-for="hub in hubLinks"
          :key="hub.to"
          :to="hub.to"
          class="group p-5 rounded-3xl bg-white/[0.04] hover:bg-white/[0.08] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 flex items-center space-x-4"
        >
          <div class="w-12 h-12 rounded-2xl bg-gradient-to-br flex items-center justify-center shrink-0" :class="hub.accent">
            <i :class="hub.icon" class="text-lg"></i>
          </div>
          <div class="min-w-0">
            <p class="text-sm font-black text-white group-hover:text-cyan-300 transition-colors flex items-center space-x-1.5">
              <span>{{ hub.title }}</span>
              <i class="fa-solid fa-arrow-right text-[10px] opacity-60 group-hover:translate-x-1 transition-transform"></i>
            </p>
            <p class="text-xs text-gray-400 truncate">{{ hub.desc }}</p>
          </div>
        </NuxtLink>
      </div>

      <!-- Tech Stack Badges & Compact Metrics -->
      <div class="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-white/10">
        <div class="flex flex-wrap items-center justify-center gap-2.5">
          <span
            v-for="tech in techStack"
            :key="tech.name"
            class="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] text-xs font-semibold text-gray-300"
          >
            <i :class="tech.icon"></i>
            <span>{{ tech.name }}</span>
          </span>
        </div>

        <div class="flex items-center space-x-6 text-left shrink-0">
          <div class="flex items-center space-x-2.5">
            <span class="text-2xl font-black text-white">{{ years }}+</span>
            <span class="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-tight whitespace-pre-line">{{ t.hero.yearsExperience }}</span>
          </div>
          <div class="h-6 w-px bg-white/10"></div>
          <div class="flex items-center space-x-2.5">
            <span class="text-2xl font-black text-white">30+</span>
            <span class="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-tight whitespace-pre-line">{{ t.hero.projectsCompleted }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
