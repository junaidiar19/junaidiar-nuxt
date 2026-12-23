<script setup lang="ts">
defineProps<{ years: number }>()
const { t } = useLang()

const standardPillars = computed(() => [
  {
    key: 'backend',
    data: t.value.expertise.backend,
    iconBg: 'bg-brand-primary/10 text-brand-primary',
    iconClass: 'devicon-laravel-plain text-3xl',
  },
  {
    key: 'architecture',
    data: t.value.expertise.architecture,
    iconBg: 'bg-brand-accent/35 text-brand-ink',
    iconClass: 'fa-solid fa-sitemap text-2xl',
  },
  {
    key: 'frontend',
    data: t.value.expertise.frontend,
    iconBg: 'bg-brand-primary/10 text-brand-primary',
    iconClass: 'devicon-vuejs-plain text-3xl',
  },
  {
    key: 'leadership',
    data: t.value.expertise.leadership,
    iconBg: 'bg-brand-accent/35 text-brand-ink',
    iconClass: 'fa-solid fa-users-gear text-2xl',
  },
])
</script>

<template>
  <section id="expertise" class="py-28 bg-white relative">
    <div class="max-w-7xl mx-auto px-6">
      <div class="flex flex-col lg:flex-row gap-16 lg:gap-20">
        <!-- Left Header Section -->
        <div class="lg:w-1/3">
          <div class="sticky top-28">
            <UiSectionBadge :label="t.expertise.badge" variant="primary" class="mb-6" />
            <h2 class="text-4xl lg:text-5xl font-black text-brand-ink mb-6 tracking-tight leading-tight">
              {{ t.expertise.title }}
            </h2>
            <p class="text-brand-ink-muted text-lg leading-relaxed mb-10">
              {{ t.expertise.subtitle }}
            </p>

            <!-- Stats -->
            <div class="grid grid-cols-2 gap-4">
              <div class="p-6 bg-brand-surface rounded-3xl">
                <p class="text-3xl font-black text-brand-primary mb-1">{{ years }}+</p>
                <p class="text-[11px] font-bold text-brand-ink-muted uppercase tracking-widest">{{ t.expertise.yearsLabel }}</p>
              </div>
              <div class="p-6 bg-brand-surface rounded-3xl">
                <p class="text-3xl font-black text-brand-primary mb-1">30+</p>
                <p class="text-[11px] font-bold text-brand-ink-muted uppercase tracking-widest">{{ t.expertise.projectsLabel }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Content: Pillars -->
        <div class="lg:w-2/3 space-y-6 text-outfit">
          <div
            v-for="pillar in standardPillars"
            :key="pillar.key"
            class="group p-8 lg:p-10 bg-brand-surface rounded-[36px] border border-brand-ink/5 hover:bg-white hover:border-brand-primary/30 transition-all duration-300 hover:shadow-xl"
          >
            <div class="flex flex-col md:flex-row md:items-start gap-6">
              <div
                class="w-16 h-16 shrink-0 rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform duration-300"
                :class="pillar.iconBg"
              >
                <i :class="pillar.iconClass"></i>
              </div>
              <div>
                <h3 class="text-2xl lg:text-3xl font-black text-brand-ink mb-3 tracking-tight group-hover:text-brand-primary transition-colors">
                  {{ pillar.data.title }}
                </h3>
                <p class="text-brand-ink-muted text-base lg:text-lg leading-relaxed mb-6">
                  {{ pillar.data.description }}
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    v-for="tag in pillar.data.tags"
                    :key="tag"
                    class="px-4 py-1.5 bg-white rounded-full text-[11px] font-bold text-brand-ink-muted uppercase tracking-wider"
                  >
                    {{ tag }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
