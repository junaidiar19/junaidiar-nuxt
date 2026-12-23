<script setup lang="ts">
import type { Experience } from '~/types/portfolio'

defineProps<{
  experiences: Experience[]
}>()

const { t, localize } = useLang()
</script>

<template>
  <section id="experiences" class="py-24 lg:py-28 bg-white relative">
    <div class="max-w-6xl mx-auto px-6">
      <div class="max-w-2xl mb-16 text-outfit">
        <UiSectionBadge :label="t.experiences.badge" variant="primary" class="mb-5" />
        <h2 class="text-4xl lg:text-5xl font-black text-brand-ink mb-4 tracking-tight">
          {{ t.experiences.title }}
        </h2>
        <p class="text-brand-ink-muted text-lg">
          {{ t.experiences.subtitle }}
        </p>
      </div>

      <!-- Vertical Career Timeline -->
      <div class="relative space-y-8 before:hidden md:before:block before:absolute before:left-[27px] before:top-4 before:bottom-4 before:w-px before:bg-brand-ink/10">
        <div
          v-for="(exp, index) in experiences"
          :key="`${exp.company}-${exp.period}`"
          class="relative md:pl-20 group"
        >
          <!-- Timeline Node -->
          <div
            class="hidden md:flex absolute left-0 top-7 w-14 h-14 rounded-2xl items-center justify-center font-mono text-xs font-black transition-all duration-300 shadow-sm"
            :class="index === 0 ? 'bg-brand-primary text-brand-accent ring-4 ring-brand-accent/30' : 'bg-brand-surface text-brand-ink-muted group-hover:bg-brand-primary group-hover:text-white'"
          >
            {{ String(index + 1).padStart(2, '0') }}
          </div>

          <!-- Experience Card -->
          <div class="bg-brand-surface rounded-[32px] p-7 sm:p-9 border border-brand-ink/5 hover:bg-white hover:border-brand-primary/25 hover:shadow-xl transition-all duration-300">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div class="flex items-center space-x-4">
                <div v-if="exp.logo" class="w-14 h-14 shrink-0 bg-white rounded-2xl border border-brand-ink/5 p-2 flex items-center justify-center shadow-sm">
                  <NuxtImg :src="exp.logo" :alt="exp.company" loading="lazy" class="max-w-full max-h-full object-contain" />
                </div>
                <div v-else class="w-14 h-14 shrink-0 bg-brand-surface-muted rounded-2xl flex items-center justify-center text-brand-ink-muted">
                  <i class="fa-solid fa-building text-xl"></i>
                </div>

                <div>
                  <h3 class="text-xl sm:text-2xl font-black text-brand-ink tracking-tight group-hover:text-brand-primary transition-colors">
                    {{ exp.title }}
                  </h3>
                  <p class="text-sm font-bold text-brand-primary">
                    {{ exp.company }}
                    <span class="text-brand-ink-muted font-medium">&bull; {{ localize(exp.companyDesc) }}</span>
                  </p>
                </div>
              </div>

              <div class="flex items-center gap-2 self-start sm:self-center shrink-0">
                <span
                  v-if="index === 0"
                  class="px-3 py-1 rounded-full bg-brand-primary text-brand-accent text-[10px] font-black uppercase tracking-widest"
                >
                  {{ t.experiences.presentLabel }}
                </span>
                <span class="px-3.5 py-1.5 rounded-full bg-brand-accent/40 text-brand-ink text-[11px] font-bold tracking-wide">
                  {{ exp.period }}
                </span>
              </div>
            </div>

            <ul class="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5 pt-5 border-t border-brand-ink/10">
              <li
                v-for="(point, pIdx) in localize(exp.points)"
                :key="pIdx"
                class="flex items-start space-x-2.5 text-brand-ink-muted text-sm leading-relaxed"
              >
                <span class="mt-2 w-1.5 h-1.5 rounded-full bg-brand-primary shrink-0"></span>
                <span>{{ point }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
