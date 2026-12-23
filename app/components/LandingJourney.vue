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
  <section id="about" class="py-32 bg-white relative overflow-hidden">
    <!-- Background Decor -->
    <div class="absolute top-0 right-0 w-1/2 h-full bg-gray-50 -skew-x-12 translate-x-32 hidden lg:block"></div>

    <div class="max-w-7xl mx-auto px-6 relative z-10">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">

        <!-- Left: Visual Story -->
        <div class="lg:col-span-5 order-2 lg:order-1">
          <div class="relative">
            <div class="space-y-0">
              <!-- Origin Card -->
              <div class="relative group">
                <div class="flex items-center space-x-6">
                  <div class="w-20 h-20 shrink-0 bg-[#FF2D20] rounded-2xl flex items-center justify-center text-white shadow-xl shadow-red-200 group-hover:rotate-12 transition-transform duration-500">
                    <i class="fa-solid fa-map-location-dot text-2xl"></i>
                  </div>
                  <div>
                    <p class="text-xs font-black text-[#FF2D20] uppercase tracking-widest mb-1">{{ t.journey.originLabel }}</p>
                    <h4 class="text-2xl font-black text-[#1a202c]">Banjarmasin, ID</h4>
                  </div>
                </div>
                <div class="flex justify-center mt-2 mb-0">
                  <div class="w-px h-16 border-l-2 border-dashed border-gray-300"></div>
                </div>
              </div>

              <!-- Growth Indicator -->
              <div class="flex justify-center">
                <div class="px-6 py-2 bg-gray-100 rounded-full text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] z-10 relative">
                  {{ t.journey.evolvingLabel }}
                </div>
              </div>

              <div class="flex justify-center mt-0 mb-2">
                <div class="w-px h-16 border-l-2 border-dashed border-gray-300"></div>
              </div>

              <!-- Current Base Card -->
              <div class="relative group">
                <div class="flex items-center space-x-6">
                  <div class="w-20 h-20 shrink-0 bg-[#1a202c] rounded-2xl flex items-center justify-center text-white shadow-xl group-hover:-rotate-12 transition-transform duration-500">
                    <i class="fa-solid fa-house-laptop text-2xl"></i>
                  </div>
                  <div>
                    <p class="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">{{ t.journey.nowBaseLabel }}</p>
                    <h4 class="text-2xl font-black text-[#1a202c]">Yogyakarta, ID</h4>
                  </div>
                </div>
              </div>
            </div>

            <!-- Decorative Circle -->
            <div class="absolute -top-10 -left-10 w-32 h-32 bg-[#FF2D20]/5 rounded-full blur-3xl"></div>
          </div>
        </div>

        <!-- Right: Content -->
        <div class="lg:col-span-7 order-1 lg:order-2">
          <div class="text-outfit">
            <UiSectionBadge :label="t.journey.badge" variant="gray" class="mb-6" />
            <h2 class="text-5xl lg:text-6xl font-black text-[#1a202c] mb-10 tracking-tight leading-tight">
              {{ t.journey.title }}
            </h2>

            <div class="space-y-8 text-lg lg:text-xl text-gray-600 leading-relaxed font-medium">
              <p>{{ t.journey.paragraph1 }}</p>
              <p>{{ t.journey.paragraph2 }}</p>

              <div class="pt-8 border-t border-gray-100 mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div class="flex items-center space-x-4">
                  <div class="w-12 h-1 bg-[#FF2D20]"></div>
                  <p class="text-[#1a202c] font-black italic text-2xl tracking-tight">
                    {{ t.journey.quote }}
                  </p>
                </div>

                <NuxtLink
                  v-if="showReadMore"
                  to="/about"
                  class="inline-flex items-center space-x-2 text-xs font-black uppercase tracking-[0.2em] text-[#FF2D20] hover:text-[#1a202c] transition-colors shrink-0"
                >
                  <span>{{ t.journey.readMore }}</span>
                  <i class="fa-solid fa-arrow-right text-[10px]"></i>
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
