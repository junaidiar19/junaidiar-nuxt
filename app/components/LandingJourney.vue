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
</script>

<template>
  <section id="about" class="py-24 lg:py-28 bg-brand-primary text-white relative overflow-hidden">
    <!-- Subtle Blueprint Tech Grid -->
    <div
      class="absolute inset-0 opacity-[0.08] pointer-events-none"
      style="background-image: radial-gradient(rgba(255, 255, 255, 0.5) 1px, transparent 1px); background-size: 28px 28px;"
    ></div>

    <div data-aos="fade-up" class="max-w-7xl mx-auto px-6 relative z-10">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
        <!-- Left: Staggered Casual 3 Expertise with Dashed Connectors -->
        <div class="lg:col-span-5 order-2 lg:order-1">
          <div class="relative max-w-md mx-auto lg:mx-0 flex flex-col">
            <!-- Node 1: Backend Engineering (Left) -->
            <div class="self-start w-[88%] sm:w-[82%] bg-white/[0.09] backdrop-blur-md rounded-3xl p-5 flex items-center space-x-4 shadow-lg -rotate-1 hover:rotate-0 transition-transform duration-300">
              <div class="w-12 h-12 shrink-0 rounded-2xl bg-brand-accent text-brand-ink flex items-center justify-center shadow-sm">
                <i class="fa-solid fa-server text-lg"></i>
              </div>
              <div class="min-w-0">
                <h3 class="text-base font-black text-white tracking-tight">
                  {{ t.journey.pillars.backend.title }}
                </h3>
                <p class="text-xs text-white/75 leading-snug mt-0.5">
                  {{ t.journey.pillars.backend.desc }}
                </p>
              </div>
            </div>

            <!-- Connector 1 -> 2 -->
            <div class="h-12 w-full relative pointer-events-none" aria-hidden="true">
              <svg class="w-full h-full overflow-visible" viewBox="0 0 360 48" fill="none">
                <path
                  d="M 110 0 L 110 18 Q 110 24 118 24 L 242 24 Q 250 24 250 30 L 250 48"
                  stroke="var(--color-brand-accent)"
                  stroke-opacity="0.55"
                  stroke-width="2"
                  stroke-dasharray="5 5"
                  stroke-linecap="round"
                />
                <circle cx="180" cy="24" r="3.5" fill="var(--color-brand-accent)" />
              </svg>
            </div>

            <!-- Node 2: System Architecture (Right) -->
            <div class="self-end w-[88%] sm:w-[82%] bg-white text-brand-ink rounded-3xl p-5 flex items-center space-x-4 shadow-xl rotate-1 hover:rotate-0 transition-transform duration-300">
              <div class="w-12 h-12 shrink-0 rounded-2xl bg-brand-primary text-brand-accent flex items-center justify-center">
                <i class="fa-solid fa-sitemap text-lg"></i>
              </div>
              <div class="min-w-0">
                <h3 class="text-base font-black text-brand-ink tracking-tight">
                  {{ t.journey.pillars.architecture.title }}
                </h3>
                <p class="text-xs text-brand-ink-muted leading-snug mt-0.5">
                  {{ t.journey.pillars.architecture.desc }}
                </p>
              </div>
            </div>

            <!-- Connector 2 -> 3 -->
            <div class="h-12 w-full relative pointer-events-none" aria-hidden="true">
              <svg class="w-full h-full overflow-visible" viewBox="0 0 360 48" fill="none">
                <path
                  d="M 250 0 L 250 18 Q 250 24 242 24 L 118 24 Q 110 24 110 30 L 110 48"
                  stroke="var(--color-brand-accent)"
                  stroke-opacity="0.55"
                  stroke-width="2"
                  stroke-dasharray="5 5"
                  stroke-linecap="round"
                />
                <circle cx="180" cy="24" r="3.5" fill="var(--color-brand-accent)" />
              </svg>
            </div>

            <!-- Node 3: Full Stack Developer (Left) -->
            <div class="self-start w-[88%] sm:w-[82%] bg-brand-accent text-brand-ink rounded-3xl p-5 flex items-center space-x-4 shadow-xl -rotate-1 hover:rotate-0 transition-transform duration-300">
              <div class="w-12 h-12 shrink-0 rounded-2xl bg-brand-primary text-white flex items-center justify-center">
                <i class="fa-solid fa-layer-group text-lg"></i>
              </div>
              <div class="min-w-0">
                <h3 class="text-base font-black text-brand-ink tracking-tight">
                  {{ t.journey.pillars.fullstack.title }}
                </h3>
                <p class="text-xs text-brand-ink/80 leading-snug mt-0.5">
                  {{ t.journey.pillars.fullstack.desc }}
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: Content -->
        <div class="lg:col-span-7 order-1 lg:order-2">
          <div class="text-outfit">
            <UiSectionBadge :label="t.journey.badge" variant="dark" class="mb-6" />
            <h2 class="text-4xl lg:text-5xl font-black text-white mb-8 tracking-tight leading-[1.15]">
              <span>{{ t.journey.titlePrefix }}</span>
              <span class="editorial-highlight">{{ t.journey.titleHighlight }}</span>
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
