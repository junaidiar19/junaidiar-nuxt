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
  <footer class="py-20 bg-brand-primary border-t border-white/10 relative overflow-hidden">
    <div class="max-w-7xl mx-auto px-6 relative z-10">
      <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-14 gap-10">
        <!-- Brand -->
        <div>
          <NuxtLink to="/" class="flex items-center space-x-3 mb-4 group">
            <div class="w-10 h-10 rounded-xl overflow-hidden bg-brand-accent p-1 shadow-md group-hover:rotate-6 transition-transform">
              <img src="/favicon.png" alt="Junaidi" class="w-full h-full object-contain rounded">
            </div>
            <span class="text-2xl font-black text-white tracking-tight">Junaidi<span class="text-brand-accent">.</span></span>
          </NuxtLink>
          <p class="text-white/65 max-w-xs text-sm leading-relaxed">
            {{ t.footer.tagline }}
          </p>
        </div>

        <!-- Navigation Links -->
        <nav class="flex flex-wrap gap-x-10 gap-y-4 text-xs font-bold text-white/75 uppercase tracking-[0.18em]">
          <NuxtLink
            v-for="item in footerLinks"
            :key="item.to"
            :to="item.to"
            class="hover:text-brand-accent transition-colors"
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
            class="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-white/80 hover:bg-brand-accent hover:text-brand-ink transition-all duration-300"
          >
            <i class="fa-brands fa-github text-lg"></i>
          </a>
          <a
            :href="contact.linkedin"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            class="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-white/80 hover:bg-brand-accent hover:text-brand-ink transition-all duration-300"
          >
            <i class="fa-brands fa-linkedin-in text-lg"></i>
          </a>
          <a
            :href="contact.instagram"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            class="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-white/80 hover:bg-brand-accent hover:text-brand-ink transition-all duration-300"
          >
            <i class="fa-brands fa-instagram text-lg"></i>
          </a>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
        <div class="flex flex-col md:flex-row items-center gap-2 md:gap-5">
          <p class="text-white/60 text-sm font-medium">&copy; {{ year }} Junaidi Abdul Rahman</p>
          <div class="hidden md:block w-1 h-1 bg-white/20 rounded-full"></div>
          <p class="text-white/60 text-sm font-medium">{{ t.footer.rightsReserved }}</p>
        </div>

        <div class="flex items-center space-x-2 text-white/70 text-sm font-medium bg-white/10 px-4 py-2 rounded-full">
          <span>{{ t.footer.craftedWith }}</span>
          <span class="text-brand-accent font-black tracking-tight">Nuxt</span>
        </div>
      </div>
    </div>
  </footer>
</template>
