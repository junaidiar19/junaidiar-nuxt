<script setup lang="ts">
import type { ContactInfo } from '~/types/portfolio'

defineProps<{
  contact: Pick<ContactInfo, 'github' | 'linkedin' | 'instagram'>
}>()

const { t } = useLang()
const year = new Date().getFullYear()
const footerLinks = computed(() => t.value.nav.items.filter(item => item.to !== '/'))
</script>

<template>
  <footer class="pt-6 pb-14 bg-brand-surface">
    <div class="max-w-7xl mx-auto px-6">
      <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 gap-8">
        <!-- Brand -->
        <div>
          <NuxtLink to="/" class="flex items-center space-x-2.5 mb-3 group">
            <div class="w-9 h-9 rounded-xl overflow-hidden bg-brand-primary p-1.5 shadow-sm group-hover:scale-105 transition-transform">
              <img src="/favicon.png" alt="Junaidi" class="w-full h-full object-contain rounded">
            </div>
            <span class="text-xl font-black text-brand-ink tracking-tight">
              Junaidi<span class="text-brand-primary">.</span>
            </span>
          </NuxtLink>
          <p class="text-brand-ink-muted max-w-xs text-sm leading-relaxed">
            {{ t.footer.tagline }}
          </p>
        </div>

        <!-- Navigation Links -->
        <nav class="flex flex-wrap gap-x-8 gap-y-3 text-xs font-bold text-brand-ink-muted uppercase tracking-[0.16em]">
          <NuxtLink
            v-for="item in footerLinks"
            :key="item.to"
            :to="item.to"
            class="hover:text-brand-primary transition-colors"
          >
            {{ item.label }}
          </NuxtLink>
        </nav>

        <!-- Social Links -->
        <div class="flex items-center space-x-3">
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
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-brand-ink-muted">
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
  </footer>
</template>
