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
  <section id="about" class="py-28 bg-brand-primary text-white relative overflow-hidden">
    <!-- Subtle Blueprint Tech Grid -->
    <div
      class="absolute inset-0 opacity-[0.08] pointer-events-none"
      style="background-image: radial-gradient(rgba(255, 255, 255, 0.5) 1px, transparent 1px); background-size: 28px 28px;"
    ></div>

    <div class="max-w-7xl mx-auto px-6 relative z-10">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-center">
        <!-- Left: Visual Story -->
        <div class="lg:col-span-5 order-2 lg:order-1">
          <div class="relative bg-white/[0.06] backdrop-blur-md rounded-[36px] p-8 sm:p-10 border border-white/10">
            <div class="space-y-0">
              <!-- Origin Card -->
              <div class="relative group">
                <div class="flex items-center space-x-5">
                  <div class="w-16 h-16 shrink-0 bg-brand-accent rounded-2xl flex items-center justify-center text-brand-ink shadow-lg group-hover:rotate-6 transition-transform duration-300">
                    <i class="fa-solid fa-map-location-dot text-xl"></i>
                  </div>
                  <div>
                    <p class="text-[11px] font-black text-brand-accent uppercase tracking-widest mb-1">{{ t.journey.originLabel }}</p>
                    <h4 class="text-2xl font-black text-white">Banjarmasin, ID</h4>
                  </div>
                </div>
                <div class="flex justify-center my-2">
                  <div class="w-px h-12 border-l-2 border-dashed border-white/25"></div>
                </div>
              </div>

              <!-- Growth Indicator -->
              <div class="flex justify-center">
                <div class="px-5 py-1.5 bg-white/10 rounded-full text-[10px] font-black text-brand-accent uppercase tracking-[0.25em]">
                  {{ t.journey.evolvingLabel }}
                </div>
              </div>

              <div class="flex justify-center my-2">
                <div class="w-px h-12 border-l-2 border-dashed border-white/25"></div>
              </div>

              <!-- Current Base Card -->
              <div class="relative group">
                <div class="flex items-center space-x-5">
                  <div class="w-16 h-16 shrink-0 bg-white rounded-2xl flex items-center justify-center text-brand-primary shadow-lg group-hover:-rotate-6 transition-transform duration-300">
                    <i class="fa-solid fa-house-laptop text-xl"></i>
                  </div>
                  <div>
                    <p class="text-[11px] font-black text-white/60 uppercase tracking-widest mb-1">{{ t.journey.nowBaseLabel }}</p>
                    <h4 class="text-2xl font-black text-white">Yogyakarta, ID</h4>
                  </div>
                </div>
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

              <div class="pt-8 border-t border-white/15 mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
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
