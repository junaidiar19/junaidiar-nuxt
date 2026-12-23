<script setup lang="ts">
defineProps<{ years: number }>()

const { t } = useLang()
const active = ref(0)
let rotationTimer: ReturnType<typeof setInterval> | null = null

const currentSlide = computed(() => t.value.hero.slides[active.value] ?? t.value.hero.slides[0])

const hubLinks = computed(() => [
  { to: '/projects', title: t.value.hero.hubs.showcase.title, icon: 'fa-solid fa-layer-group' },
  { to: '/tools', title: t.value.hero.hubs.tools.title, icon: 'fa-solid fa-terminal' },
  { to: '/articles', title: t.value.hero.hubs.articles.title, icon: 'fa-solid fa-newspaper' },
])

onMounted(() => {
  if (t.value.hero.slides.length > 1) {
    rotationTimer = setInterval(() => {
      active.value = (active.value + 1) % t.value.hero.slides.length
    }, 3500)
  }
})

onUnmounted(() => {
  if (rotationTimer) {
    clearInterval(rotationTimer)
    rotationTimer = null
  }
})
</script>

<template>
  <section class="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden">
    <!-- Subtle Tech Ornaments (Code Brackets & Coordinates) -->
    <div class="hidden lg:block absolute top-36 right-12 text-xs text-brand-primary/20 select-none pointer-events-none">
      &lt;system_arch /&gt;
    </div>
    <div class="hidden lg:block absolute bottom-12 left-12 text-xs text-brand-primary/20 select-none pointer-events-none">
      { status: &quot;shipping&quot; }
    </div>

    <div data-aos="fade-up" class="max-w-7xl mx-auto px-6 relative z-10">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <!-- Left Column: Editorial Typography & CTAs -->
        <div class="lg:col-span-7 order-2 lg:order-1">
          <!-- Availability + Role Pill -->
          <div class="inline-flex items-center space-x-2.5 bg-white px-4 py-2 rounded-full text-[11px] font-bold tracking-[0.16em] uppercase text-brand-ink-muted shadow-sm mb-6">
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-600"></span>
            </span>
            <span>{{ t.hero.available }}</span>
          </div>

          <!-- Friendly Greeting -->
          <p class="text-base sm:text-lg font-semibold text-brand-ink-muted mb-2">
            {{ t.hero.greeting }}
          </p>

          <!-- Headline with Editorial Highlight -->
          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-black text-brand-ink leading-[1.12] tracking-tight mb-5">
            <Transition
              mode="out-in"
              enter-active-class="transition ease-out duration-300"
              enter-from-class="opacity-0 translate-y-2"
              enter-to-class="opacity-100 translate-y-0"
              leave-active-class="transition ease-in duration-200"
              leave-from-class="opacity-100 translate-y-0"
              leave-to-class="opacity-0 -translate-y-2"
            >
              <span :key="currentSlide?.accent" class="block">
                {{ currentSlide?.desc }}
                <span class="editorial-highlight">{{ currentSlide?.accent }}</span>{{ currentSlide?.suffix }}.
              </span>
            </Transition>
          </h1>

          <!-- Editorial Italic Sub-headline (Rotating Role) -->
          <div class="mb-5 h-8 flex items-center">
            <Transition
              mode="out-in"
              enter-active-class="transition ease-out duration-300"
              enter-from-class="opacity-0 translate-y-2"
              enter-to-class="opacity-100 translate-y-0"
              leave-active-class="transition ease-in duration-200"
              leave-from-class="opacity-100 translate-y-0"
              leave-to-class="opacity-0 -translate-y-2"
            >
              <p :key="currentSlide?.title" class="font-editorial italic text-2xl sm:text-3xl text-brand-primary">
                {{ currentSlide?.title }} &mdash; Banjarmasin, ID
              </p>
            </Transition>
          </div>

          <p class="text-base sm:text-lg text-brand-ink-muted leading-relaxed mb-8 max-w-xl">
            {{ t.hero.intro }}
          </p>

          <!-- Editorial Pill CTAs -->
          <div class="flex flex-wrap items-center gap-4 mb-10">
            <NuxtLink
              to="/projects"
              class="inline-flex items-center space-x-3 pl-6 pr-2.5 py-2.5 bg-brand-primary hover:bg-brand-primary-hover text-white rounded-full font-bold text-sm shadow-md transition-all hover:-translate-y-0.5"
            >
              <span>{{ t.hero.ctaPortfolio }}</span>
              <span class="w-8 h-8 rounded-full bg-brand-accent text-brand-ink flex items-center justify-center">
                <i class="fa-solid fa-arrow-right text-xs"></i>
              </span>
            </NuxtLink>

            <NuxtLink
              to="/contact"
              class="inline-flex items-center space-x-3 pl-6 pr-2.5 py-2.5 bg-white hover:bg-brand-surface-muted text-brand-ink rounded-full font-bold text-sm shadow-sm transition-all hover:-translate-y-0.5"
            >
              <span>{{ t.hero.ctaWork }}</span>
              <span class="w-8 h-8 rounded-full bg-brand-accent/70 text-brand-ink flex items-center justify-center">
                <i class="fa-solid fa-paper-plane text-xs"></i>
              </span>
            </NuxtLink>
          </div>

          <!-- Compact Hub Quick-Links + Metrics -->
          <div class="flex flex-wrap items-center gap-3 pt-6 border-t border-brand-ink/10">
            <NuxtLink
              v-for="hub in hubLinks"
              :key="hub.to"
              :to="hub.to"
              class="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white hover:bg-brand-primary hover:text-white text-brand-ink text-xs font-bold shadow-sm transition-colors"
            >
              <i :class="hub.icon" class="text-[11px]"></i>
              <span>{{ hub.title }}</span>
            </NuxtLink>

            <div class="hidden sm:block h-5 w-px bg-brand-ink/15 mx-1"></div>

            <span class="text-xs font-bold text-brand-ink-muted">
              <strong class="text-brand-ink font-black">{{ years }}+</strong> {{ t.hero.yearsExperience.replace('\n', ' ') }}
            </span>
            <span class="text-brand-ink/25">&bull;</span>
            <span class="text-xs font-bold text-brand-ink-muted">
              <strong class="text-brand-ink font-black">30+</strong> {{ t.hero.projectsCompleted.replace('\n', ' ') }}
            </span>
          </div>
        </div>

        <!-- Right Column: Arch-Framed Portrait + Service Badges -->
        <div class="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end">
          <div class="relative w-full max-w-[330px] sm:max-w-[380px] lg:max-w-[420px]">
            <!-- Subtle Tech Blueprint Grid Accent behind Arch -->
            <div class="absolute -top-5 -right-5 w-28 h-28 rounded-3xl border border-dashed border-brand-primary/25 pointer-events-none"></div>

            <!-- Arch Frame -->
            <div class="relative aspect-[4/4.3] w-full rounded-t-full rounded-b-[36px] overflow-hidden border-[6px] border-white shadow-[0_24px_60px_rgba(17,57,45,0.14)] bg-brand-primary">
              <NuxtImg
                src="/img/junaidi-new.jpg"
                alt="Junaidi Abdul Rahman"
                width="968"
                height="968"
                class="w-full h-full object-cover object-top"
              />
            </div>

            <!-- Floating Service Badges (Tablet & Desktop) -->
            <div class="hidden sm:flex absolute top-12 -left-6 px-4 py-2 rounded-full bg-white shadow-lg items-center space-x-2">
              <i class="fa-solid fa-globe text-brand-primary text-xs"></i>
              <span class="text-xs font-extrabold text-brand-ink">{{ t.hero.badges.webApp }}</span>
            </div>

            <div class="hidden sm:flex absolute top-1/2 -right-6 px-4 py-2 rounded-full bg-brand-accent shadow-lg items-center space-x-2">
              <i class="fa-solid fa-layer-group text-brand-ink text-xs"></i>
              <span class="text-xs font-extrabold text-brand-ink">{{ t.hero.badges.customSystem }}</span>
            </div>

            <div class="hidden sm:flex absolute -bottom-3 left-6 px-4 py-2 rounded-full bg-brand-primary text-white shadow-lg items-center space-x-2">
              <i class="fa-solid fa-chart-line text-brand-accent text-xs"></i>
              <span class="text-xs font-extrabold">{{ t.hero.badges.dashboard }}</span>
            </div>

            <!-- Inline Service Badges below Portrait (Mobile) -->
            <div class="flex sm:hidden flex-wrap items-center justify-center gap-2 mt-4">
              <span class="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-white shadow-sm text-[11px] font-extrabold text-brand-ink">
                <i class="fa-solid fa-globe text-brand-primary text-[10px]"></i>
                <span>{{ t.hero.badges.webApp }}</span>
              </span>
              <span class="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-brand-accent shadow-sm text-[11px] font-extrabold text-brand-ink">
                <i class="fa-solid fa-layer-group text-brand-ink text-[10px]"></i>
                <span>{{ t.hero.badges.customSystem }}</span>
              </span>
              <span class="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-brand-primary shadow-sm text-[11px] font-extrabold text-white">
                <i class="fa-solid fa-chart-line text-brand-accent text-[10px]"></i>
                <span>{{ t.hero.badges.dashboard }}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
