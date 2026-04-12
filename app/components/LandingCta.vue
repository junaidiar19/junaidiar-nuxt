<script setup lang="ts">
defineProps<{
  contact: {
    email: string
    whatsapp_url: string
  }
}>()

const { lang } = useLang()
</script>

<template>
  <section id="contact" class="bg-[#1a202c] overflow-hidden relative">
    <div class="flex flex-col lg:flex-row items-stretch min-h-[600px]">
      <!-- Left: Illustration -->
      <div class="lg:w-1/2 relative min-h-[400px] lg:min-h-full">
        <img src="/img/cta-illustration.png" alt="Collaboration Illustration" class="absolute inset-0 w-full h-full object-cover">
        <div class="absolute inset-0 bg-gradient-to-r from-transparent to-[#1a202c] hidden lg:block"></div>
        <div class="absolute inset-0 bg-gradient-to-t from-[#1a202c] to-transparent lg:hidden"></div>
        <div class="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#1a202c] to-transparent z-10 pointer-events-none"></div>
      </div>

      <!-- Right: CTA Content -->
      <div class="lg:w-1/2 flex items-center p-12 lg:p-24 relative z-10">
        <div class="max-w-xl">
          <span class="text-[#FF2D20] font-bold tracking-[0.2em] uppercase text-sm mb-6 block">{{ lang === 'id' ? 'MULAI KOLABORASI' : 'START COLLABORATION' }}</span>
          <h2 class="text-4xl lg:text-6xl font-extrabold text-white mb-8 tracking-tight leading-tight">
            {{ lang === 'id' ? 'Siap Membangun Sistem yang Berdampak?' : 'Ready to Build an Impactful System?' }}
          </h2>
          <p class="text-lg lg:text-xl text-gray-400 mb-12 max-w-2xl font-medium leading-relaxed">
            {{ lang === 'id' ? 'Saya selalu terbuka untuk mendiskusikan tantangan bisnis Anda dan bagaimana teknologi dapat menyelesaikannya secara elegan dan terukur.' : "I'm always open to discussing your business challenges and how technology can solve them elegantly and scalably." }}
          </p>

          <div class="flex flex-col sm:flex-row items-center gap-6 mb-16 sm:mb-4">
            <a :href="`mailto:${contact.email}`" class="w-full sm:w-auto px-10 py-5 bg-[#FF2D20] text-white rounded-2xl font-bold hover:bg-[#e02a1d] transition-all shadow-lg shadow-red-900/20 flex items-center justify-center space-x-3">
              <i class="fa-solid fa-envelope text-xl"></i>
              <span>{{ lang === 'id' ? 'Email Saya' : 'Email Me' }}</span>
            </a>
            <a :href="contact.whatsapp_url" target="_blank" class="w-full sm:w-auto px-10 py-5 bg-white/5 text-white border border-white/10 rounded-2xl font-bold hover:bg-white/10 transition-all flex items-center justify-center space-x-3 text-outfit">
              <i class="fa-brands fa-whatsapp text-xl text-[#25D366]"></i>
              <span>{{ lang === 'id' ? 'Hubungi WhatsApp' : 'Contact WhatsApp' }}</span>
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- Global Bottom Fade -->
    <div class="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#1a202c] via-[#1a202c]/80 to-transparent z-30 pointer-events-none"></div>
  </section>
</template>
