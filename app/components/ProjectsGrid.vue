<script setup lang="ts">
import type { Project } from '~/types/portfolio'
import { formatProjectDate } from '~/utils/date'
import { getStackIcon } from '~/utils/stackIcons'
import { getHostname } from '~/utils/url'

withDefaults(
  defineProps<{
    projects: Project[]
    sectionClass?: string
  }>(),
  {
    sectionClass: 'pt-6 pb-20 lg:pt-8 lg:pb-24 bg-brand-surface',
  },
)

const emit = defineEmits<{
  select: [project: Project]
}>()

const { t, lang, localize } = useLang()
</script>

<template>
  <section :class="sectionClass">
    <div data-aos="fade-up" class="max-w-7xl mx-auto px-6">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
        <article
          v-for="(project, index) in projects"
          :key="project.title"
          tabindex="0"
          role="button"
          class="group bg-white rounded-[24px] overflow-hidden shadow-[0_8px_30px_rgba(17,57,45,0.06)] hover:shadow-[0_18px_45px_rgba(17,57,45,0.12)] hover:-translate-y-1 transition-all duration-300 flex flex-col cursor-pointer text-outfit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
          @click="emit('select', project)"
          @keydown.enter.prevent="emit('select', project)"
          @keydown.space.prevent="emit('select', project)"
        >
          <!-- Unified Card Thumbnail -->
          <div class="relative aspect-[16/10] bg-brand-surface-muted overflow-hidden">
            <NuxtImg
              v-if="project.image || project.images?.[0]"
              :src="project.image || project.images?.[0]"
              :alt="project.title"
              loading="lazy"
              class="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-500"
            />
            <div
              v-else
              class="absolute inset-0 bg-brand-primary flex flex-col items-center justify-center p-6 text-center overflow-hidden"
            >
              <div
                class="absolute inset-0 opacity-15 pointer-events-none"
                style="background-image: radial-gradient(var(--color-brand-accent) 1.5px, transparent 1.5px); background-size: 14px 14px;"
              ></div>
              <div class="relative z-10 flex items-center justify-center gap-3 mb-3">
                <span
                  v-for="tech in (project.stack ?? []).slice(0, 4)"
                  :key="tech"
                  class="w-9 h-9 rounded-xl bg-white/12 text-brand-accent flex items-center justify-center text-base"
                >
                  <i :class="getStackIcon(tech)"></i>
                </span>
              </div>
              <span class="relative z-10 font-black text-white text-sm tracking-tight line-clamp-1 px-2">
                {{ project.title }}
              </span>
            </div>

            <span class="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/95 text-brand-ink font-black text-[11px] flex items-center justify-center shadow-sm">
              {{ String(index + 1).padStart(2, '0') }}
            </span>

            <span class="absolute bottom-3 left-3 w-7 h-7 rounded-lg bg-brand-primary/90 text-brand-accent flex items-center justify-center shadow-sm">
              <i class="fa-solid fa-terminal text-[10px]"></i>
            </span>

            <span
              v-if="project.images && project.images.length > 1"
              class="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-brand-ink/80 text-white text-[10px] font-bold shadow-sm backdrop-blur-xs"
            >
              <i class="fa-regular fa-images text-[9px]"></i>
              <span>{{ project.images.length }}</span>
            </span>
          </div>

          <!-- Unified Card Body -->
          <div class="p-5 sm:p-6 flex flex-col flex-1 justify-between">
            <div>
              <div class="flex items-center justify-between gap-2 mb-3">
                <span class="inline-block px-3 py-0.5 rounded-full bg-brand-accent/45 text-brand-ink text-[10px] font-black tracking-widest uppercase">
                  {{ project.tag }}
                </span>
                <span v-if="project.date || project.year" class="text-[11px] font-bold text-brand-primary/55">
                  {{ project.date ? formatProjectDate(project.date, lang) : project.year }}
                </span>
              </div>

              <h3 class="text-lg sm:text-xl font-black text-brand-ink mb-2 tracking-tight leading-snug group-hover:text-brand-primary transition-colors">
                {{ project.title }}
              </h3>

              <p class="text-brand-ink-muted text-sm leading-relaxed line-clamp-2 mb-4">
                {{ localize(project.solution) }}
              </p>

              <!-- Compact Stack Pills -->
              <div v-if="project.stack?.length" class="flex flex-wrap gap-1.5 mb-4">
                <span
                  v-for="tech in project.stack.slice(0, 3)"
                  :key="tech"
                  class="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-brand-surface text-[10px] font-bold text-brand-ink-muted"
                >
                  <i :class="[getStackIcon(tech), 'text-[10px] text-brand-primary/70']"></i>
                  <span>{{ tech }}</span>
                </span>
              </div>
            </div>

            <!-- Card Footer -->
            <div class="flex items-center justify-between gap-2 pt-2">
              <span class="inline-flex items-center space-x-2 text-xs font-extrabold text-brand-primary group-hover:translate-x-0.5 transition-transform">
                <span>{{ t.projects.viewDetails }}</span>
                <i class="fa-solid fa-arrow-right text-[10px]"></i>
              </span>

              <a
                v-if="project.url"
                :href="project.url"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="getHostname(project.url)"
                :title="getHostname(project.url)"
                class="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-brand-surface hover:bg-brand-primary text-brand-ink-muted hover:text-white text-[11px] font-bold transition-colors"
                @click.stop
              >
                <span class="truncate max-w-[110px]">{{ getHostname(project.url) }}</span>
                <i class="fa-solid fa-arrow-up-right-from-square text-[9px]"></i>
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
