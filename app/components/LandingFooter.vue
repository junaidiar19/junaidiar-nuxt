<script setup lang="ts">
import type { ContactInfo } from '~/types/portfolio'

defineProps<{
  contact: Pick<ContactInfo, 'github' | 'linkedin' | 'instagram'>
}>()

const { t } = useLang()
const year = new Date().getFullYear()
const footerLinks = computed(() => t.value.nav.items.filter(item => item.to !== '/'))

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <footer class="pt-14 pb-8 bg-brand-surface relative overflow-hidden">
    <!-- Subtle Tech Monospace Ornament -->
    <div class="hidden lg:flex items-center space-x-2 absolute top-6 right-10 font-mono text-xs text-brand-primary/25 select-none pointer-events-none">
      <i class="fa-solid fa-terminal text-[10px]"></i>
      <span>&lt;footer /&gt;</span>
    </div>

    <!-- Subtle Blueprint Dot Grid -->
    <div
      class="hidden sm:block absolute bottom-6 left-6 w-24 h-24 opacity-20 pointer-events-none"
      style="background-image: radial-gradient(var(--color-brand-primary) 1.5px, transparent 1.5px); background-size: 10px 10px;"
    ></div>

    <div class="max-w-7xl mx-auto px-6 relative z-10">
      <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 gap-8">
        <!-- Brand & Location -->
        <div>
          <div class="flex flex-wrap items-center gap-3 mb-3">
            <NuxtLink to="/" class="flex items-center space-x-2.5 group">
              <div class="w-9 h-9 rounded-xl overflow-hidden bg-brand-primary p-1.5 shadow-sm group-hover:scale-105 transition-transform">
                <img src="/favicon.png" alt="Junaidi" class="w-full h-full object-contain rounded">
              </div>
              <span class="text-xl font-black text-brand-ink tracking-tight">
                Junaidi<span class="text-brand-primary">.</span>
              </span>
            </NuxtLink>

            <span class="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white text-[11px] font-mono font-bold text-brand-ink-muted shadow-xs">
              <span class="w-1.5 h-1.5 rounded-full bg-brand-primary animate-pulse"></span>
              <span>Banjarmasin, ID</span>
            </span>
          </div>

          <p class="text-brand-ink-muted max-w-xs text-sm leading-relaxed">
            {{ t.footer.tagline }}
          </p>
        </div>

        <!-- Navigation Links -->
        <nav class="flex flex-wrap gap-x-7 gap-y-3 text-xs font-bold text-brand-ink-muted uppercase tracking-[0.16em]">
          <NuxtLink
            v-for="item in footerLinks"
            :key="item.to"
            :to="item.to"
            class="hover:text-brand-primary transition-colors"
          >
            {{ item.label }}
          </NuxtLink>
        </nav>

        <!-- Social Links + Back to Top -->
        <div class="flex items-center space-x-2.5">
          <a
            :href="contact.github"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            class="w-10 h-10 rounded-full bg-white text-brand-ink-muted shadow-sm flex items-center justify-center hover:bg-brand-primary hover:text-white transition-all duration-300"
          >
            <i class="fa-brands fa-github text-base"></i>
          </a>
          <a
            :href="contact.linkedin"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            class="w-10 h-10 rounded-full bg-white text-brand-ink-muted shadow-sm flex items-center justify-center hover:bg-brand-primary hover:text-white transition-all duration-300"
          >
            <i class="fa-brands fa-linkedin-in text-base"></i>
          </a>
          <a
            :href="contact.instagram"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            class="w-10 h-10 rounded-full bg-white text-brand-ink-muted shadow-sm flex items-center justify-center hover:bg-brand-primary hover:text-white transition-all duration-300"
          >
            <i class="fa-brands fa-instagram text-base"></i>
          </a>

          <button
            type="button"
            aria-label="Back to top"
            class="ml-2 w-10 h-10 rounded-full bg-brand-accent text-brand-ink shadow-sm flex items-center justify-center hover:bg-brand-primary hover:text-white transition-all duration-300 cursor-pointer"
            @click="scrollToTop"
          >
            <i class="fa-solid fa-arrow-up text-xs"></i>
          </button>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-brand-ink-muted mb-6">
        <div class="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
          <p class="font-medium">&copy; {{ year }} Junaidi Abdul Rahman</p>
          <span class="hidden sm:inline text-brand-ink/25">&bull;</span>
          <p class="font-medium">{{ t.footer.rightsReserved }}</p>
        </div>

        <div class="inline-flex items-center space-x-2 text-xs font-bold bg-white px-4 py-2 rounded-full shadow-sm">
          <span>{{ t.footer.craftedWith }}</span>
          <span class="text-brand-primary font-black tracking-tight">Nuxt</span>
        </div>
      </div>
    </div>

    <!-- Oversized Watermark -->
    <div
      aria-hidden="true"
      class="w-full text-center select-none pointer-events-none font-black uppercase tracking-tighter leading-[0.85] text-brand-primary/[0.045] text-[clamp(2.1rem,8.4vw,7.5rem)] whitespace-nowrap overflow-hidden pt-2"
    >
      FULL STACK DEVELOPER
    </div>
  </footer>
</template>
