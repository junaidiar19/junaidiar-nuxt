<script setup lang="ts">
withDefaults(
  defineProps<{
    showReadMore?: boolean
  }>(),
  {
    showReadMore: true,
  },
)

const { t } = useLang()

const corePillars = computed(() => [
  {
    num: '01',
    icon: 'fa-solid fa-server',
    ...t.value.journey.pillars.backend,
  },
  {
    num: '02',
    icon: 'fa-solid fa-sitemap',
    ...t.value.journey.pillars.architecture,
  },
  {
    num: '03',
    icon: 'fa-solid fa-layer-group',
    ...t.value.journey.pillars.fullstack,
  },
])
</script>

<template>
  <section id="about" class="py-24 lg:py-28 bg-brand-primary text-white relative overflow-hidden">
    <!-- Subtle Blueprint Tech Grid -->
    <div
      class="absolute inset-0 opacity-[0.08] pointer-events-none"
      style="background-image: radial-gradient(rgba(255, 255, 255, 0.5) 1px, transparent 1px); background-size: 28px 28px;"
    ></div>

    <div class="max-w-7xl mx-auto px-6 relative z-10">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
        <!-- Left: 3 Core Expertise Card -->
        <div class="lg:col-span-5 order-2 lg:order-1">
          <div class="relative bg-white/[0.06] backdrop-blur-md rounded-[36px] p-6 sm:p-8 space-y-3.5">
            <div class="flex items-center justify-between px-1 pb-1">
              <span class="font-mono text-xs font-bold text-brand-accent tracking-wide">
                {{ t.journey.coreTag }}
              </span>
              <span class="font-mono text-[10px] text-white/45">01 &ndash; 03</span>
            </div>

            <div
              v-for="item in corePillars"
              :key="item.num"
              class="flex items-center space-x-4 p-4 sm:p-5 rounded-2xl bg-white/[0.06] hover:bg-white/[0.11] transition-colors"
            >
              <div class="w-12 h-12 shrink-0 rounded-2xl bg-brand-accent text-brand-ink flex items-center justify-center shadow-sm">
                <i :class="item.icon" class="text-lg"></i>
              </div>
              <div class="min-w-0 flex-1">
                <div class="flex items-center justify-between gap-2">
                  <h3 class="text-base sm:text-lg font-black text-white tracking-tight">
                    {{ item.title }}
                  </h3>
                  <span class="font-mono text-[11px] font-bold text-brand-accent/70">{{ item.num }}</span>
                </div>
                <p class="text-xs sm:text-sm text-white/70 leading-snug mt-0.5">
                  {{ item.desc }}
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: Content -->
        <div class="lg:col-span-7 order-1 lg:order-2">
          <div class="text-outfit">
            <UiSectionBadge :label="t.journey.badge" variant="dark" class="mb-6" />
            <h2 class="text-4xl lg:text-6xl font-black text-white mb-8 tracking-tight leading-tight">
              {{ t.journey.title }}
            </h2>

            <div class="space-y-6 text-lg text-white/80 leading-relaxed font-medium">
              <p>{{ t.journey.paragraph1 }}</p>
              <p>{{ t.journey.paragraph2 }}</p>

              <div class="pt-6 mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div class="flex items-center space-x-4">
                  <div class="w-10 h-1 bg-brand-accent"></div>
                  <p class="font-editorial italic text-2xl sm:text-3xl text-brand-accent tracking-tight">
                    {{ t.journey.quote }}
                  </p>
                </div>

                <NuxtLink
                  v-if="showReadMore"
                  to="/about"
                  class="inline-flex items-center space-x-2.5 pl-5 pr-2 py-2 bg-white text-brand-ink rounded-full text-xs font-bold hover:bg-brand-accent transition-colors shrink-0"
                >
                  <span>{{ t.journey.readMore }}</span>
                  <span class="w-6 h-6 rounded-full bg-brand-primary text-white flex items-center justify-center">
                    <i class="fa-solid fa-arrow-right text-[9px]"></i>
                  </span>
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
