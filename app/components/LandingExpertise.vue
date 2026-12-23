<script setup lang="ts">
defineProps<{ years: number }>()
const { t } = useLang()

const pillars = computed(() => [
  {
    key: 'backend',
    num: '01',
    data: t.value.expertise.backend,
    cardClass: 'bg-brand-primary text-white shadow-[0_18px_45px_rgba(17,57,45,0.14)]',
    iconClass: 'bg-brand-accent text-brand-ink',
    numClass: 'text-brand-accent/70',
    titleClass: 'text-white',
    descClass: 'text-white/80',
    tagClass: 'bg-white/10 text-white/90',
    icon: 'devicon-laravel-plain text-2xl',
  },
  {
    key: 'architecture',
    num: '02',
    data: t.value.expertise.architecture,
    cardClass: 'bg-brand-surface text-brand-ink',
    iconClass: 'bg-white text-brand-primary shadow-xs',
    numClass: 'text-brand-ink/25',
    titleClass: 'text-brand-ink',
    descClass: 'text-brand-ink-muted',
    tagClass: 'bg-white text-brand-ink-muted',
    icon: 'fa-solid fa-sitemap text-xl',
  },
  {
    key: 'frontend',
    num: '03',
    data: t.value.expertise.frontend,
    cardClass: 'bg-brand-surface text-brand-ink',
    iconClass: 'bg-white text-brand-primary shadow-xs',
    numClass: 'text-brand-ink/25',
    titleClass: 'text-brand-ink',
    descClass: 'text-brand-ink-muted',
    tagClass: 'bg-white text-brand-ink-muted',
    icon: 'devicon-vuejs-plain text-2xl',
  },
  {
    key: 'leadership',
    num: '04',
    data: t.value.expertise.leadership,
    cardClass: 'bg-brand-accent/35 text-brand-ink',
    iconClass: 'bg-brand-primary text-brand-accent',
    numClass: 'text-brand-primary/40',
    titleClass: 'text-brand-ink',
    descClass: 'text-brand-ink/80',
    tagClass: 'bg-white/85 text-brand-ink',
    icon: 'fa-solid fa-users-gear text-xl',
  },
])
</script>

<template>
  <section id="expertise" class="py-24 lg:py-28 bg-white relative overflow-hidden">
    <!-- Subtle Tech Monospace Ornament -->
    <div class="hidden lg:flex items-center space-x-2 absolute top-10 right-12 font-mono text-xs text-brand-primary/25 select-none pointer-events-none">
      <i class="fa-solid fa-cubes text-[10px]"></i>
      <span>&lt;four_pillars /&gt;</span>
    </div>

    <div data-aos="fade-up" class="max-w-7xl mx-auto px-6 relative z-10">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
        <!-- Left Sticky Header -->
        <div class="lg:col-span-4 lg:sticky lg:top-28">
          <UiSectionBadge :label="t.expertise.badge" variant="primary" class="mb-5" />
          <h2 class="text-4xl lg:text-5xl font-black text-brand-ink mb-5 tracking-tight leading-tight">
            {{ t.expertise.title }}
          </h2>
          <p class="text-brand-ink-muted text-base sm:text-lg leading-relaxed mb-8">
            {{ t.expertise.subtitle }}
          </p>

          <!-- Compact Stats -->
          <div class="grid grid-cols-2 gap-4 mb-6">
            <div class="p-5 bg-brand-surface rounded-3xl">
              <p class="text-3xl font-black text-brand-primary mb-1">{{ years }}+</p>
              <p class="text-[11px] font-bold text-brand-ink-muted uppercase tracking-widest">{{ t.expertise.yearsLabel }}</p>
            </div>
            <div class="p-5 bg-brand-surface rounded-3xl">
              <p class="text-3xl font-black text-brand-primary mb-1">30+</p>
              <p class="text-[11px] font-bold text-brand-ink-muted uppercase tracking-widest">{{ t.expertise.projectsLabel }}</p>
            </div>
          </div>

          <div class="inline-flex items-center space-x-2.5 px-4 py-2 rounded-full bg-brand-surface-muted/70 font-mono text-[11px] font-bold text-brand-primary/70">
            <i class="fa-solid fa-terminal text-[10px]"></i>
            <span>architecture.clean === true</span>
          </div>
        </div>

        <!-- Right: 2x2 Bento Grid -->
        <div class="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-5 text-outfit">
          <div
            v-for="pillar in pillars"
            :key="pillar.key"
            class="group relative overflow-hidden rounded-[32px] p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            :class="pillar.cardClass"
          >
            <!-- Subtle Tech Watermark Icon -->
            <div
              class="absolute -right-4 -bottom-4 opacity-[0.06] pointer-events-none select-none transition-transform duration-500 group-hover:scale-110"
              :class="pillar.key === 'backend' ? 'text-white opacity-[0.08]' : 'text-brand-primary'"
            >
              <i :class="pillar.icon" class="!text-[7rem]"></i>
            </div>

            <div class="relative z-10">
              <div class="flex items-center justify-between gap-4 mb-6">
                <div
                  class="w-13 h-13 rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform duration-300"
                  :class="pillar.iconClass"
                >
                  <i :class="pillar.icon"></i>
                </div>
                <span class="font-mono text-2xl font-black" :class="pillar.numClass">
                  {{ pillar.num }}
                </span>
              </div>

              <h3 class="text-2xl font-black mb-3 tracking-tight" :class="pillar.titleClass">
                {{ pillar.data.title }}
              </h3>
              <p class="text-sm sm:text-[15px] leading-relaxed mb-6" :class="pillar.descClass">
                {{ pillar.data.description }}
              </p>
            </div>

            <div class="relative z-10 flex flex-wrap gap-2">
              <span
                v-for="tag in pillar.data.tags"
                :key="tag"
                class="px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider"
                :class="pillar.tagClass"
              >
                {{ tag }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
