<script setup lang="ts">
import { formatTimer } from '~/utils/generalTools'

const { t } = useLang()

type TimerMode = 'focus' | 'short' | 'long' | 'custom'

const customMinutes = ref(45)
const mode = ref<TimerMode>('focus')
const remaining = ref(25 * 60)
const isRunning = ref(false)
const completedSessions = ref(0)
const isFullscreen = ref(false)

let intervalId: ReturnType<typeof setInterval> | null = null

const currentDuration = computed(() => {
  if (mode.value === 'focus') return 25 * 60
  if (mode.value === 'short') return 5 * 60
  if (mode.value === 'long') return 15 * 60
  return Math.max(1, Math.min(180, customMinutes.value)) * 60
})

const progress = computed(() => {
  const total = currentDuration.value
  if (total <= 0) return 0
  return ((total - remaining.value) / total) * 100
})

const circumference = 2 * Math.PI * 84
const dashOffset = computed(() => circumference - (progress.value / 100) * circumference)

const playChime = () => {
  if (!import.meta.client) return
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    const ctx = new AudioCtx()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(660, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15)
    gain.gain.setValueAtTime(0.12, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + 0.5)
  } catch {
    // Audio playback optional
  }
}

const stopInterval = () => {
  if (intervalId) {
    clearInterval(intervalId)
    intervalId = null
  }
  isRunning.value = false
}

const switchMode = (nextMode: TimerMode) => {
  stopInterval()
  mode.value = nextMode
  remaining.value = currentDuration.value
}

const adjustCustomMinutes = (delta: number) => {
  const next = Math.max(1, Math.min(180, customMinutes.value + delta))
  customMinutes.value = next
  if (mode.value === 'custom') {
    stopInterval()
    remaining.value = next * 60
  }
}

watch(customMinutes, (val) => {
  if (mode.value === 'custom' && !isRunning.value) {
    const clamped = Math.max(1, Math.min(180, Number(val) || 1))
    remaining.value = clamped * 60
  }
})

const toggleTimer = () => {
  if (isRunning.value) {
    stopInterval()
    return
  }

  isRunning.value = true
  intervalId = setInterval(() => {
    if (remaining.value > 0) {
      remaining.value--
    } else {
      stopInterval()
      playChime()
      if (mode.value === 'focus' || mode.value === 'custom') {
        completedSessions.value++
      }
      remaining.value = currentDuration.value
    }
  }, 1000)
}

const resetTimer = () => {
  stopInterval()
  remaining.value = currentDuration.value
}

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && isFullscreen.value) {
    isFullscreen.value = false
  }
}

watch(isFullscreen, (val) => {
  if (!import.meta.client) return
  document.body.style.overflow = val ? 'hidden' : ''
})

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  stopInterval()
  window.removeEventListener('keydown', handleKeydown)
  if (import.meta.client) {
    document.body.style.overflow = ''
  }
})
</script>

<template>
  <div>
    <!-- Inline Light Card View -->
    <div class="max-w-xl mx-auto text-center space-y-6 relative">
      <!-- Top Bar: Mode Pills + Fullscreen Toggle -->
      <div class="flex flex-wrap items-center justify-center gap-3">
        <div class="inline-flex flex-wrap justify-center gap-1.5 p-1.5 bg-brand-surface rounded-full">
          <button
            type="button"
            class="px-4 py-2 rounded-full text-xs font-black transition-all cursor-pointer"
            :class="mode === 'focus' ? 'bg-brand-primary text-white shadow-xs' : 'text-brand-ink-muted hover:text-brand-ink'"
            @click="switchMode('focus')"
          >
            {{ t.toolsPage.pomodoro.focusMode }} (25m)
          </button>
          <button
            type="button"
            class="px-4 py-2 rounded-full text-xs font-black transition-all cursor-pointer"
            :class="mode === 'short' ? 'bg-brand-primary text-white shadow-xs' : 'text-brand-ink-muted hover:text-brand-ink'"
            @click="switchMode('short')"
          >
            {{ t.toolsPage.pomodoro.shortBreak }} (5m)
          </button>
          <button
            type="button"
            class="px-4 py-2 rounded-full text-xs font-black transition-all cursor-pointer"
            :class="mode === 'long' ? 'bg-brand-primary text-white shadow-xs' : 'text-brand-ink-muted hover:text-brand-ink'"
            @click="switchMode('long')"
          >
            {{ t.toolsPage.pomodoro.longBreak }} (15m)
          </button>
          <button
            type="button"
            class="px-4 py-2 rounded-full text-xs font-black transition-all cursor-pointer"
            :class="mode === 'custom' ? 'bg-brand-primary text-white shadow-xs' : 'text-brand-ink-muted hover:text-brand-ink'"
            @click="switchMode('custom')"
          >
            Custom
          </button>
        </div>

        <button
          type="button"
          title="Fullscreen Dark Focus Mode"
          aria-label="Fullscreen Dark Focus Mode"
          class="w-10 h-10 rounded-full bg-brand-ink text-brand-accent hover:bg-brand-primary hover:text-white flex items-center justify-center transition-colors cursor-pointer shadow-xs"
          @click="isFullscreen = true"
        >
          <i class="fa-solid fa-expand text-xs"></i>
        </button>
      </div>

      <!-- Custom Minute Adjuster -->
      <div v-if="mode === 'custom'" class="inline-flex items-center space-x-2 bg-brand-surface px-4 py-2 rounded-full">
        <button
          type="button"
          class="px-2.5 py-1 rounded-full bg-white text-xs font-mono font-bold text-brand-ink hover:bg-brand-primary hover:text-white transition-colors cursor-pointer"
          @click="adjustCustomMinutes(-5)"
        >
          -5m
        </button>
        <input
          v-model.number="customMinutes"
          type="number"
          min="1"
          max="180"
          class="w-16 text-center bg-white rounded-full py-1 font-mono text-sm font-black text-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
        >
        <span class="font-mono text-xs text-brand-ink-muted">min</span>
        <button
          type="button"
          class="px-2.5 py-1 rounded-full bg-white text-xs font-mono font-bold text-brand-ink hover:bg-brand-primary hover:text-white transition-colors cursor-pointer"
          @click="adjustCustomMinutes(5)"
        >
          +5m
        </button>
      </div>

      <!-- Circular Progress Timer -->
      <div class="relative w-52 h-52 mx-auto flex items-center justify-center">
        <svg class="w-full h-full -rotate-90" viewBox="0 0 192 192">
          <circle
            cx="96"
            cy="96"
            r="84"
            fill="none"
            stroke="var(--color-brand-surface-muted)"
            stroke-width="10"
          />
          <circle
            cx="96"
            cy="96"
            r="84"
            fill="none"
            :stroke="mode === 'focus' || mode === 'custom' ? 'var(--color-brand-primary)' : 'var(--color-brand-accent)'"
            stroke-width="10"
            stroke-linecap="round"
            :stroke-dasharray="circumference"
            :stroke-dashoffset="dashOffset"
            class="transition-all duration-500"
          />
        </svg>

        <div class="absolute inset-0 flex flex-col items-center justify-center">
          <div class="font-mono text-4xl sm:text-5xl font-black text-brand-ink tracking-tight">
            {{ formatTimer(remaining) }}
          </div>
          <span class="font-mono text-[10px] uppercase tracking-widest text-brand-ink-muted mt-1">
            {{ mode === 'focus' ? t.toolsPage.pomodoro.focusMode : mode === 'short' ? t.toolsPage.pomodoro.shortBreak : mode === 'long' ? t.toolsPage.pomodoro.longBreak : `${customMinutes}m custom` }}
          </span>
        </div>
      </div>

      <!-- Controls -->
      <div class="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          class="inline-flex items-center space-x-2.5 px-7 py-3 rounded-full bg-brand-primary hover:bg-brand-ink text-white text-xs font-black tracking-wide transition-colors cursor-pointer"
          @click="toggleTimer"
        >
          <i class="fa-solid text-[11px]" :class="isRunning ? 'fa-pause' : 'fa-play'"></i>
          <span>{{ isRunning ? t.toolsPage.pomodoro.pauseBtn : t.toolsPage.pomodoro.startBtn }}</span>
        </button>

        <button
          type="button"
          class="inline-flex items-center space-x-2 px-5 py-3 rounded-full bg-brand-surface hover:bg-brand-accent/45 text-brand-ink text-xs font-bold transition-colors cursor-pointer"
          @click="resetTimer"
        >
          <i class="fa-solid fa-rotate-left text-[11px]"></i>
          <span>{{ t.toolsPage.pomodoro.resetBtn }}</span>
        </button>
      </div>

      <!-- Sessions Counter -->
      <div class="inline-flex items-center space-x-3 px-4 py-2 rounded-full bg-brand-surface text-xs font-bold text-brand-ink-muted">
        <span>{{ t.toolsPage.pomodoro.sessionsLabel }}:</span>
        <span class="font-mono font-black text-brand-primary">{{ completedSessions }}</span>
        <span class="text-brand-ink-muted/60">• {{ t.toolsPage.pomodoro.readyHint }}</span>
      </div>
    </div>

    <!-- Fullscreen Dark Focus Mode -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="isFullscreen"
          class="fixed inset-0 z-[130] bg-[#0B1210] text-white flex flex-col justify-between p-6 sm:p-10 overflow-y-auto text-outfit"
        >
          <!-- Ambient Glow -->
          <div class="pointer-events-none fixed inset-0 overflow-hidden">
            <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-brand-primary/25 blur-3xl"></div>
          </div>

          <!-- Top Bar -->
          <div class="relative z-10 flex items-center justify-between max-w-5xl w-full mx-auto">
            <span class="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/8 font-mono text-xs text-brand-accent">
              <span class="w-2 h-2 rounded-full bg-brand-accent animate-pulse"></span>
              <span>DEEP FOCUS MODE</span>
            </span>

            <button
              type="button"
              class="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors cursor-pointer"
              @click="isFullscreen = false"
            >
              <i class="fa-solid fa-compress text-[11px]"></i>
              <span>Exit</span>
            </button>
          </div>

          <!-- Center Timer -->
          <div class="relative z-10 flex flex-col items-center justify-center my-auto py-8 space-y-8">
            <div class="inline-flex flex-wrap justify-center gap-2 p-1.5 bg-white/8 rounded-full">
              <button
                type="button"
                class="px-4 py-2 rounded-full text-xs font-black transition-all cursor-pointer"
                :class="mode === 'focus' ? 'bg-brand-accent text-brand-ink' : 'text-white/70 hover:text-white'"
                @click="switchMode('focus')"
              >
                {{ t.toolsPage.pomodoro.focusMode }} (25m)
              </button>
              <button
                type="button"
                class="px-4 py-2 rounded-full text-xs font-black transition-all cursor-pointer"
                :class="mode === 'short' ? 'bg-brand-accent text-brand-ink' : 'text-white/70 hover:text-white'"
                @click="switchMode('short')"
              >
                {{ t.toolsPage.pomodoro.shortBreak }} (5m)
              </button>
              <button
                type="button"
                class="px-4 py-2 rounded-full text-xs font-black transition-all cursor-pointer"
                :class="mode === 'long' ? 'bg-brand-accent text-brand-ink' : 'text-white/70 hover:text-white'"
                @click="switchMode('long')"
              >
                {{ t.toolsPage.pomodoro.longBreak }} (15m)
              </button>
              <button
                type="button"
                class="px-4 py-2 rounded-full text-xs font-black transition-all cursor-pointer"
                :class="mode === 'custom' ? 'bg-brand-accent text-brand-ink' : 'text-white/70 hover:text-white'"
                @click="switchMode('custom')"
              >
                Custom
              </button>
            </div>

            <div v-if="mode === 'custom'" class="inline-flex items-center space-x-2 bg-white/8 px-4 py-2 rounded-full">
              <button
                type="button"
                class="px-2.5 py-1 rounded-full bg-white/10 text-xs font-mono font-bold hover:bg-brand-accent hover:text-brand-ink transition-colors cursor-pointer"
                @click="adjustCustomMinutes(-5)"
              >
                -5m
              </button>
              <input
                v-model.number="customMinutes"
                type="number"
                min="1"
                max="180"
                class="w-16 text-center bg-white/10 rounded-full py-1 font-mono text-sm font-black text-brand-accent focus:outline-none"
              >
              <span class="font-mono text-xs text-white/60">min</span>
              <button
                type="button"
                class="px-2.5 py-1 rounded-full bg-white/10 text-xs font-mono font-bold hover:bg-brand-accent hover:text-brand-ink transition-colors cursor-pointer"
                @click="adjustCustomMinutes(5)"
              >
                +5m
              </button>
            </div>

            <div class="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
              <svg class="w-full h-full -rotate-90" viewBox="0 0 192 192">
                <circle
                  cx="96"
                  cy="96"
                  r="84"
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  stroke-width="8"
                />
                <circle
                  cx="96"
                  cy="96"
                  r="84"
                  fill="none"
                  stroke="var(--color-brand-accent)"
                  stroke-width="8"
                  stroke-linecap="round"
                  :stroke-dasharray="circumference"
                  :stroke-dashoffset="dashOffset"
                  class="transition-all duration-500"
                />
              </svg>

              <div class="absolute inset-0 flex flex-col items-center justify-center">
                <div class="font-mono text-5xl sm:text-6xl font-black text-white tracking-tight">
                  {{ formatTimer(remaining) }}
                </div>
                <span class="font-mono text-[11px] uppercase tracking-widest text-white/50 mt-2">
                  {{ mode === 'focus' ? t.toolsPage.pomodoro.focusMode : mode === 'short' ? t.toolsPage.pomodoro.shortBreak : mode === 'long' ? t.toolsPage.pomodoro.longBreak : `${customMinutes}m custom` }}
                </span>
              </div>
            </div>

            <div class="flex items-center gap-4">
              <button
                type="button"
                class="inline-flex items-center space-x-3 px-8 py-3.5 rounded-full bg-brand-accent hover:bg-white text-brand-ink text-sm font-black tracking-wide transition-colors cursor-pointer"
                @click="toggleTimer"
              >
                <i class="fa-solid text-xs" :class="isRunning ? 'fa-pause' : 'fa-play'"></i>
                <span>{{ isRunning ? t.toolsPage.pomodoro.pauseBtn : t.toolsPage.pomodoro.startBtn }}</span>
              </button>

              <button
                type="button"
                class="inline-flex items-center space-x-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-bold transition-colors cursor-pointer"
                @click="resetTimer"
              >
                <i class="fa-solid fa-rotate-left text-xs"></i>
                <span>{{ t.toolsPage.pomodoro.resetBtn }}</span>
              </button>
            </div>
          </div>

          <!-- Bottom Session Counter -->
          <div class="relative z-10 text-center">
            <span class="inline-flex items-center space-x-2.5 px-4 py-2 rounded-full bg-white/8 text-xs font-bold text-white/70">
              <span>{{ t.toolsPage.pomodoro.sessionsLabel }}:</span>
              <span class="font-mono font-black text-brand-accent">{{ completedSessions }}</span>
            </span>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
