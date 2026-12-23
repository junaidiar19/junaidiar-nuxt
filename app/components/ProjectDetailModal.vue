<script setup lang="ts">
import type { Project } from '~/types/portfolio'
import { getHostname } from '~/utils/url'

const props = defineProps<{
  project: Project | null
}>()

const emit = defineEmits<{
  close: []
}>()

const { t, localize } = useLang()

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && props.project) {
    emit('close')
  }
}

watch(
  () => props.project,
  (val) => {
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
        <!-- Backdrop (no blur for smooth scrolling) -->
        <div
          class="modal-backdrop fixed inset-0 bg-brand-ink/60"
          aria-hidden="true"
          @click="emit('close')"
        ></div>

        <!-- Dialog Panel (Full-page on mobile, centered card on sm+) -->
        <div class="modal-panel relative z-10 w-full h-[100dvh] sm:h-auto sm:max-w-2xl sm:max-h-[88dvh] flex flex-col bg-brand-surface rounded-none sm:rounded-[28px] overflow-hidden shadow-2xl text-outfit">
          <!-- Header Image -->
          <div class="relative h-44 sm:h-60 shrink-0 bg-brand-surface-muted overflow-hidden">
            <NuxtImg
              v-if="project.image"
              :src="project.image"
              :alt="project.title"
              class="w-full h-full object-cover"
            />
            <div v-else class="absolute inset-0 flex items-center justify-center">
              <i class="devicon-laravel-plain text-[72px] sm:text-[88px] text-brand-primary/15"></i>
            </div>

            <span class="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 px-3 py-1 rounded-full bg-brand-accent text-brand-ink text-[10px] font-black tracking-widest uppercase shadow-sm">
              {{ project.tag }}
            </span>

            <button
              type="button"
              :aria-label="t.projects.closeLabel"
              class="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 w-9 h-9 rounded-full bg-white/95 hover:bg-brand-primary text-brand-ink hover:text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
              @click="emit('close')"
            >
              <i class="fa-solid fa-xmark text-sm"></i>
            </button>
          </div>

          <!-- Scrollable Modal Body -->
          <div class="flex-1 min-h-0 overflow-y-auto overscroll-contain p-5 sm:p-8 space-y-5">
            <h3 class="text-xl sm:text-3xl font-black text-brand-ink tracking-tight leading-tight">
              {{ project.title }}
            </h3>

            <!-- Challenge -->
            <div class="space-y-1.5">
              <span class="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-white text-brand-ink-muted font-mono text-[10px] font-black uppercase tracking-widest">
                <i class="fa-solid fa-bullseye text-[9px]"></i>
                <span>{{ t.projects.challengeLabel }}</span>
              </span>
              <p class="text-brand-ink-muted text-sm sm:text-[15px] leading-relaxed">
                {{ localize(project.problem) }}
              </p>
            </div>

            <!-- Solution -->
            <div class="space-y-1.5">
              <span class="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-brand-primary/10 text-brand-primary font-mono text-[10px] font-black uppercase tracking-widest">
                <i class="fa-solid fa-code-commit text-[9px]"></i>
                <span>{{ t.projects.solutionLabel }}</span>
              </span>
              <p class="text-brand-ink text-sm sm:text-[15px] leading-relaxed font-medium">
                {{ localize(project.solution) }}
              </p>
            </div>

            <!-- Impact -->
            <div v-if="localize(project.impact).length" class="bg-brand-primary text-white rounded-2xl p-4 sm:p-5">
              <h4 class="font-mono text-[10px] font-black text-brand-accent uppercase tracking-widest mb-2.5">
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

          <!-- Modal Footer -->
          <div class="shrink-0 px-5 sm:px-8 py-3.5 sm:py-4 bg-white/90 flex flex-wrap items-center justify-between gap-3">
            <a
              v-if="project.url"
              :href="project.url"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center space-x-3 pl-4 sm:pl-5 pr-2 py-1.5 sm:py-2 rounded-full bg-brand-primary hover:bg-brand-ink text-white transition-colors"
            >
              <span class="text-xs font-extrabold tracking-tight">{{ getHostname(project.url) }}</span>
              <span class="w-7 h-7 rounded-full bg-brand-accent text-brand-ink flex items-center justify-center">
                <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
              </span>
            </a>
            <span v-else></span>

            <button
              type="button"
              class="px-5 py-2 sm:py-2.5 rounded-full bg-brand-surface hover:bg-brand-primary text-brand-ink hover:text-white text-xs font-bold transition-colors cursor-pointer"
              @click="emit('close')"
            >
              {{ t.projects.closeLabel }}
            </button>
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
