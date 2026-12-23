<script setup lang="ts">
const { t } = useLang()
const { contact } = usePortfolio()

type ToolId = 'qr' | 'whatsapp' | 'password' | 'image' | 'wordCounter' | 'pomodoro'

const activeTool = ref<ToolId>('qr')
const qrInitialValue = ref('')

const toolItems = computed<{ id: ToolId; label: string; icon: string }[]>(() => [
  { id: 'qr', label: t.value.toolsPage.tabs.qr, icon: 'fa-solid fa-qrcode' },
  { id: 'whatsapp', label: t.value.toolsPage.tabs.whatsapp, icon: 'fa-brands fa-whatsapp' },
  { id: 'password', label: t.value.toolsPage.tabs.password, icon: 'fa-solid fa-key' },
  { id: 'image', label: t.value.toolsPage.tabs.image, icon: 'fa-solid fa-image' },
  { id: 'wordCounter', label: t.value.toolsPage.tabs.wordCounter, icon: 'fa-solid fa-align-left' },
  { id: 'pomodoro', label: t.value.toolsPage.tabs.pomodoro, icon: 'fa-solid fa-stopwatch' },
])

const handleMakeQrFromWa = (url: string) => {
  qrInitialValue.value = url
  activeTool.value = 'qr'
}

useSeoMeta({
  title: () => t.value.toolsPage.seoTitle,
  description: () => t.value.toolsPage.seoDescription,
  ogTitle: () => t.value.toolsPage.seoTitle,
  ogDescription: () => t.value.toolsPage.seoDescription,
  ogImage: '/img/og-image.jpeg',
})
</script>

<template>
  <main class="bg-brand-surface">
    <section class="pt-28 pb-20 lg:pt-36 lg:pb-24 relative overflow-hidden">
      <!-- Subtle Tech Monospace Ornament -->
      <div class="hidden lg:flex items-center space-x-2 absolute top-28 right-12 font-mono text-xs text-brand-primary/25 select-none pointer-events-none">
        <i class="fa-solid fa-wrench text-[10px]"></i>
        <span>&lt;tools /&gt;</span>
      </div>

      <div class="max-w-7xl mx-auto px-6 relative z-10">
        <!-- Casual Editorial Header -->
        <div class="max-w-3xl mb-10 text-outfit">
          <UiSectionBadge :label="t.toolsPage.badge" variant="muted" class="mb-5" />
          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-black text-brand-ink tracking-tight leading-[1.08] mb-4">
            {{ t.toolsPage.titlePrefix }}<span class="editorial-highlight">{{ t.toolsPage.titleHighlight }}</span>
          </h1>
          <p class="text-base sm:text-lg text-brand-ink-muted leading-relaxed">
            {{ t.toolsPage.subtitle }}
          </p>
        </div>

        <!-- Compact 6-Tool Chip Switcher -->
        <div class="flex flex-wrap gap-2.5 mb-8">
          <button
            v-for="item in toolItems"
            :key="item.id"
            type="button"
            class="inline-flex items-center space-x-2.5 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer"
            :class="
              activeTool === item.id
                ? 'bg-brand-primary text-white shadow-[0_8px_24px_rgba(17,57,45,0.16)] -translate-y-0.5'
                : 'bg-white text-brand-ink-muted hover:text-brand-ink shadow-xs'
            "
            @click="activeTool = item.id"
          >
            <i
              :class="[
                item.icon,
                'text-xs',
                activeTool === item.id ? 'text-brand-accent' : 'text-brand-primary/60',
              ]"
            ></i>
            <span>{{ item.label }}</span>
          </button>
        </div>

        <!-- Spacious Workspace -->
        <div class="bg-white rounded-[28px] sm:rounded-[32px] p-6 sm:p-8 lg:p-10 shadow-[0_12px_40px_rgba(17,57,45,0.06)]">
          <Transition
            mode="out-in"
            enter-active-class="transition duration-150 ease-out"
            enter-from-class="opacity-0 translate-y-1"
            enter-to-class="opacity-100 translate-y-0"
            leave-active-class="transition duration-100 ease-in"
            leave-from-class="opacity-100 translate-y-0"
            leave-to-class="opacity-0 -translate-y-1"
          >
            <ToolsToolQrGenerator v-if="activeTool === 'qr'" :initial-value="qrInitialValue" />
            <ToolsToolWhatsappLink v-else-if="activeTool === 'whatsapp'" @make-qr="handleMakeQrFromWa" />
            <ToolsToolPasswordGenerator v-else-if="activeTool === 'password'" />
            <ToolsToolImageCompressor v-else-if="activeTool === 'image'" />
            <ToolsToolWordCounter v-else-if="activeTool === 'wordCounter'" />
            <ToolsToolPomodoroTimer v-else-if="activeTool === 'pomodoro'" />
          </Transition>
        </div>
      </div>
    </section>

    <LandingCta :contact="contact" />
  </main>
</template>
