<script setup lang="ts">
import type { Project } from '~/types/portfolio'
import { formatProjectDate } from '~/utils/date'
import { getStackIcon } from '~/utils/stackIcons'
import { getHostname } from '~/utils/url'

const props = defineProps<{
  project: Project | null
  hasPrev?: boolean
  hasNext?: boolean
}>()

const emit = defineEmits<{
  close: []
  prev: []
  next: []
}>()

const { t, lang, localize } = useLang()

const activeImageIndex = ref(0)

const gallery = computed(() => {
  if (!props.project) return []
  if (props.project.images?.length) return props.project.images
  return props.project.image ? [props.project.image] : []
})

const currentImage = computed(() => gallery.value[activeImageIndex.value] ?? '')

const prevImage = () => {
  if (gallery.value.length <= 1) return
  activeImageIndex.value = (activeImageIndex.value - 1 + gallery.value.length) % gallery.value.length
}

const nextImage = () => {
  if (gallery.value.length <= 1) return
  activeImageIndex.value = (activeImageIndex.value + 1) % gallery.value.length
}

const handleKeydown = (e: KeyboardEvent) => {
  if (!props.project) return
  if (e.key === 'Escape') {
    emit('close')
  } else if (e.key === 'ArrowLeft') {
    prevImage()
  } else if (e.key === 'ArrowRight') {
    nextImage()
  }
}

watch(
  () => props.project,
  (val) => {
    activeImageIndex.value = 0
    if (!import.meta.client) return
    document.body.style.overflow = val ? 'hidden' : ''
  },
)

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
  if (import.meta.client) {
    document.body.style.overflow = ''
  }
})
</script>

<template>
  <Teleport to="body">
    <Transition name="modal" :duration="{ enter: 150, leave: 100 }">
      <div
        v-if="project"
        role="dialog"
        aria-modal="true"
        :aria-label="project.title"
        class="fixed inset-0 z-[120] flex items-stretch sm:items-center justify-center p-0 sm:p-6 overflow-hidden"
      >
        <!-- Backdrop -->
        <div
          class="modal-backdrop fixed inset-0 bg-brand-ink/60 backdrop-blur-sm"
          aria-hidden="true"
          @click="emit('close')"
        ></div>

        <!-- Dialog Panel (Full-page on mobile, centered card on sm+) -->
        <div class="modal-panel relative z-10 w-full h-[100dvh] sm:h-auto sm:max-w-3xl sm:max-h-[90dvh] flex flex-col bg-brand-surface rounded-none sm:rounded-[28px] overflow-hidden shadow-2xl text-outfit">
          <!-- Floating Close Button -->
          <button
            type="button"
            :aria-label="t.projects.closeLabel"
            class="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-20 w-9 h-9 rounded-full bg-white/95 hover:bg-brand-primary text-brand-ink hover:text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
            @click="emit('close')"
          >
            <i class="fa-solid fa-xmark text-sm"></i>
          </button>

          <!-- Unified Scrollable Body (Gallery + Details) -->
          <div class="flex-1 min-h-0 overflow-y-auto overscroll-contain">
            <!-- Header Image / Multi-Image Gallery (uncropped) -->
            <div class="relative w-full aspect-[16/10] bg-brand-surface-muted overflow-hidden flex items-center justify-center">
              <NuxtImg
                v-if="currentImage"
                :src="currentImage"
                :alt="`${project.title}${gallery.length > 1 ? ` (${activeImageIndex + 1}/${gallery.length})` : ''}`"
                class="w-full h-full object-contain"
              />
              <div
                v-else
                class="absolute inset-0 bg-brand-primary flex flex-col items-center justify-center p-6 text-center overflow-hidden"
              >
                <div
                  class="absolute inset-0 opacity-15 pointer-events-none"
                  style="background-image: radial-gradient(var(--color-brand-accent) 1.5px, transparent 1.5px); background-size: 16px 16px;"
                ></div>
                <div class="relative z-10 flex items-center justify-center gap-3 mb-3">
                  <span
                    v-for="tech in (project.stack ?? []).slice(0, 5)"
                    :key="tech"
                    class="w-11 h-11 rounded-2xl bg-white/12 text-brand-accent flex items-center justify-center text-xl"
                  >
                    <i :class="getStackIcon(tech)"></i>
                  </span>
                </div>
                <span class="relative z-10 font-black text-white text-lg tracking-tight">
                  {{ project.title }}
                </span>
              </div>

              <!-- Tag badge moved to details header -->

              <!-- Gallery Prev / Next Controls -->
              <template v-if="gallery.length > 1">
                <button
                  type="button"
                  aria-label="Previous image"
                  class="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-brand-primary text-brand-ink hover:text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
                  @click="prevImage"
                >
                  <i class="fa-solid fa-chevron-left text-xs"></i>
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  class="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-brand-primary text-brand-ink hover:text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
                  @click="nextImage"
                >
                  <i class="fa-solid fa-chevron-right text-xs"></i>
                </button>
                <span class="absolute bottom-3 right-3 px-2.5 py-0.5 rounded-full bg-brand-ink/75 text-white text-[11px] font-semibold backdrop-blur-xs">
                  {{ activeImageIndex + 1 }} / {{ gallery.length }}
                </span>
              </template>
            </div>

            <!-- Thumbnail Strip (Multi-image) -->
            <div
              v-if="gallery.length > 1"
              class="bg-white/80 border-b border-brand-primary/10 px-5 sm:px-8 py-2.5 flex items-center gap-2 overflow-x-auto"
            >
              <button
                v-for="(imgSrc, idx) in gallery"
                :key="imgSrc"
                type="button"
                :aria-label="`View image ${idx + 1}`"
                class="relative w-16 aspect-[16/10] rounded-lg overflow-hidden shrink-0 border-2 transition-all cursor-pointer bg-brand-surface-muted"
                :class="
                  idx === activeImageIndex
                    ? 'border-brand-primary ring-2 ring-brand-primary/20 scale-[1.03]'
                    : 'border-transparent opacity-65 hover:opacity-100'
                "
                @click="activeImageIndex = idx"
              >
                <NuxtImg :src="imgSrc" :alt="`${project.title} ${idx + 1}`" class="w-full h-full object-contain" />
              </button>
            </div>

            <!-- Details Content -->
            <div class="p-5 sm:p-8 space-y-5">
            <div>
              <div class="flex flex-wrap items-center gap-2 mb-2.5">
                <span class="px-3 py-1 rounded-full bg-brand-accent/70 text-brand-ink text-[10px] font-bold tracking-widest uppercase">
                  {{ project.tag }}
                </span>
                <span
                  v-if="project.date || project.year"
                  class="px-2.5 py-0.5 rounded-full bg-white text-xs font-bold text-brand-primary shadow-2xs"
                >
                  {{ project.date ? formatProjectDate(project.date, lang) : project.year }}
                </span>
              </div>
              <div class="flex flex-wrap items-center gap-2.5 mb-2">
                <h3 class="text-xl sm:text-3xl font-black text-brand-ink tracking-tight leading-tight">
                  {{ project.title }}
                </h3>
              </div>

              <div v-if="project.stack?.length" class="flex flex-wrap gap-1.5 mt-3">
                <span
                  v-for="tech in project.stack"
                  :key="tech"
                  class="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white text-xs font-bold text-brand-ink-muted shadow-2xs"
                >
                  <i :class="[getStackIcon(tech), 'text-xs text-brand-primary']"></i>
                  <span>{{ tech }}</span>
                </span>
              </div>
            </div>

            <!-- Challenge -->
            <div class="space-y-1.5">
              <span class="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-white text-brand-ink-muted text-[10px] font-black uppercase tracking-widest">
                <i class="fa-solid fa-bullseye text-[9px]"></i>
                <span>{{ t.projects.challengeLabel }}</span>
              </span>
              <p class="text-brand-ink-muted text-sm sm:text-[15px] leading-relaxed">
                {{ localize(project.problem) }}
              </p>
            </div>

            <!-- Solution -->
            <div class="space-y-1.5">
              <span class="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-brand-primary/10 text-brand-primary text-[10px] font-black uppercase tracking-widest">
                <i class="fa-solid fa-code-commit text-[9px]"></i>
                <span>{{ t.projects.solutionLabel }}</span>
              </span>
              <p class="text-brand-ink text-sm sm:text-[15px] leading-relaxed font-medium">
                {{ localize(project.solution) }}
              </p>
            </div>

            <!-- Impact -->
            <div v-if="localize(project.impact).length" class="bg-brand-primary text-white rounded-2xl p-4 sm:p-5">
              <h4 class="text-[10px] font-black text-brand-accent uppercase tracking-widest mb-2.5">
                {{ t.projects.impactLabel }}
              </h4>
              <ul class="space-y-2">
                <li
                  v-for="(item, idx) in localize(project.impact)"
                  :key="idx"
                  class="flex items-start space-x-2.5 text-white/90 text-xs sm:text-sm leading-relaxed"
                >
                  <i class="fa-solid fa-circle-check text-brand-accent mt-1 text-[11px] shrink-0"></i>
                  <span>{{ item }}</span>
                </li>
              </ul>
            </div>
            </div>
          </div>

          <!-- Modal Footer -->
          <div class="shrink-0 px-5 sm:px-8 py-3.5 sm:py-4 bg-white/90 border-t border-brand-primary/10 flex flex-wrap items-center justify-between gap-3">
            <a
              v-if="project.url"
              :href="project.url"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center space-x-3 pl-4 sm:pl-5 pr-2 py-1.5 sm:py-2 rounded-full bg-brand-primary hover:bg-brand-ink text-white transition-colors"
            >
              <span class="text-xs font-semibold tracking-tight">{{ getHostname(project.url) }}</span>
              <span class="w-7 h-7 rounded-full bg-brand-accent text-brand-ink flex items-center justify-center">
                <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
              </span>
            </a>
            <span v-else></span>

            <div class="flex items-center gap-2 ml-auto">
              <div v-if="hasPrev || hasNext" class="inline-flex items-center gap-1.5 mr-1">
                <button
                  type="button"
                  :disabled="!hasPrev"
                  :aria-label="t.projectsPage.prevProject"
                  class="px-3.5 py-2 rounded-full bg-brand-surface text-brand-ink text-xs font-semibold transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed hover:bg-brand-primary hover:text-white inline-flex items-center gap-1.5"
                  @click="emit('prev')"
                >
                  <i class="fa-solid fa-arrow-left text-[10px]"></i>
                  <span class="hidden sm:inline">{{ t.projectsPage.prevProject }}</span>
                </button>
                <button
                  type="button"
                  :disabled="!hasNext"
                  :aria-label="t.projectsPage.nextProject"
                  class="px-3.5 py-2 rounded-full bg-brand-surface text-brand-ink text-xs font-semibold transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed hover:bg-brand-primary hover:text-white inline-flex items-center gap-1.5"
                  @click="emit('next')"
                >
                  <span class="hidden sm:inline">{{ t.projectsPage.nextProject }}</span>
                  <i class="fa-solid fa-arrow-right text-[10px]"></i>
                </button>
              </div>

              <button
                type="button"
                class="px-5 py-2 sm:py-2.5 rounded-full bg-brand-surface hover:bg-brand-primary text-brand-ink hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                @click="emit('close')"
              >
                {{ t.projects.closeLabel }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-enter-active .modal-backdrop {
  transition: opacity 150ms ease-out;
}
.modal-leave-active .modal-backdrop {
  transition: opacity 100ms ease-in;
}
.modal-enter-from .modal-backdrop,
.modal-leave-to .modal-backdrop {
  opacity: 0;
}

.modal-enter-active .modal-panel {
  transition: opacity 150ms ease-out, transform 150ms ease-out;
}
.modal-leave-active .modal-panel {
  transition: opacity 100ms ease-in, transform 100ms ease-in;
}
.modal-enter-from .modal-panel,
.modal-leave-to .modal-panel {
  opacity: 0;
  transform: translateY(1.5rem);
}

@media (min-width: 640px) {
  .modal-enter-from .modal-panel,
  .modal-leave-to .modal-panel {
    transform: translateY(0) scale(0.95);
  }
}
</style>
