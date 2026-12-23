<script setup lang="ts">
import type { ContactInfo } from '~/types/portfolio'

defineProps<{
  contact: Pick<ContactInfo, 'github' | 'linkedin' | 'instagram'>
}>()

const { t } = useLang()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="py-24 bg-[#1a202c] relative overflow-hidden">
    <!-- Decorative background elements -->
    <div class="absolute top-0 left-1/4 w-96 h-96 bg-[#FF2D20]/5 blur-[120px] rounded-full"></div>
    <div class="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/5 blur-[120px] rounded-full"></div>

    <div class="max-w-7xl mx-auto px-6 relative z-10">
      <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-16 gap-12">
        <!-- Brand -->
        <div>
          <NuxtLink to="/" class="flex items-center space-x-3 mb-6 group">
            <div class="w-10 h-10 rounded-xl overflow-hidden shadow-lg shadow-red-900/40 group-hover:rotate-12 transition-transform">
              <img src="/favicon.png" alt="Junaidi" class="w-full h-full object-cover">
            </div>
            <span class="text-2xl font-black text-white tracking-tight">Junaidi<span class="text-[#FF2D20]">.</span></span>
          </NuxtLink>
          <p class="text-gray-500 max-w-xs text-sm leading-relaxed">
            {{ t.footer.tagline }}
          </p>
        </div>

        <!-- Navigation Links -->
        <nav class="flex flex-wrap gap-x-12 gap-y-4 text-xs font-black text-gray-400 uppercase tracking-[0.2em]">
          <NuxtLink to="/about" class="hover:text-white transition-colors">{{ t.footer.nav.about }}</NuxtLink>
          <NuxtLink to="/projects" class="hover:text-white transition-colors">{{ t.footer.nav.projects }}</NuxtLink>
          <NuxtLink to="/tools" class="hover:text-white transition-colors">{{ t.footer.nav.tools }}</NuxtLink>
          <NuxtLink to="/articles" class="hover:text-white transition-colors">{{ t.footer.nav.articles }}</NuxtLink>
          <NuxtLink to="/contact" class="hover:text-white transition-colors">{{ t.footer.nav.contact }}</NuxtLink>
        </nav>

        <!-- Social Links -->
        <div class="flex items-center space-x-4">
          <a
            :href="contact.github"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            class="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-[#FF2D20] hover:text-white hover:border-[#FF2D20] hover:-translate-y-1 transition-all duration-300"
          >
            <i class="fa-brands fa-github text-xl"></i>
          </a>
          <a
            :href="contact.linkedin"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            class="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-[#0077B5] hover:text-white hover:border-[#0077B5] hover:-translate-y-1 transition-all duration-300"
          >
            <i class="fa-brands fa-linkedin-in text-xl"></i>
          </a>
          <a
            :href="contact.instagram"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            class="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-gradient-to-tr hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7] hover:text-white hover:border-transparent hover:-translate-y-1 transition-all duration-300"
          >
            <i class="fa-brands fa-instagram text-xl"></i>
          </a>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <div class="flex flex-col md:flex-row items-center gap-2 md:gap-6">
          <p class="text-gray-500 text-sm font-medium">&copy; {{ year }} Junaidi Abdul Rahman</p>
          <div class="hidden md:block w-1 h-1 bg-white/10 rounded-full"></div>
          <p class="text-gray-500 text-sm font-medium">{{ t.footer.rightsReserved }}</p>
        </div>

        <div class="flex items-center space-x-2 text-gray-500 text-sm font-medium bg-white/5 px-4 py-2 rounded-full border border-white/5">
          <span>{{ t.footer.craftedWith }}</span>
          <span class="text-white font-black tracking-tight">Nuxt</span>
          <span class="text-red-500 animate-pulse">❤️</span>
        </div>
      </div>
    </div>
  </footer>
</template>
