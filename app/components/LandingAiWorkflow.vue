<script setup lang="ts">
const { lang } = useLang()
</script>

<template>
  <section id="ai-workflow" class="py-32 bg-[#1a202c] relative overflow-hidden text-white">
    <!-- AI Background Glows -->
    <div class="absolute top-1/4 -left-20 w-96 h-96 bg-[#FF2D20]/10 rounded-full blur-[120px]"></div>
    <div class="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]"></div>

    <div class="max-w-7xl mx-auto px-6 relative z-10">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

        <!-- Left: Impact -->
        <div class="text-outfit">
          <div class="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-8">
            <span class="w-2 h-2 rounded-full bg-[#FF2D20] animate-pulse"></span>
            <span class="text-xs font-bold tracking-widest uppercase text-gray-400">{{ lang === 'id' ? 'Workflow Masa Depan' : 'Next-Gen Workflow' }}</span>
          </div>

          <h2 class="text-4xl lg:text-6xl font-black mb-8 leading-tight">
            <span>{{ lang === 'id' ? 'Membangun Lebih Cepat, ' : 'Build Faster, ' }}</span>
            <span class="text-[#FF2D20]">{{ lang === 'id' ? 'Lebih Cerdas ' : 'Smarter ' }}</span>
            <span>{{ lang === 'id' ? 'dengan AI.' : 'with AI.' }}</span>
          </h2>

          <p class="text-lg text-gray-400 leading-relaxed max-w-xl mb-12">
            <span v-if="lang === 'id'">Saya memanfaatkan AI tidak hanya sebagai pembantu, tetapi sebagai katalisator untuk produktivitas. Coding menjadi lebih rapi, terdokumentasi, dan proses belajar teknologi baru menjadi jauh lebih instan.</span>
            <span v-else>I leverage AI not just as an assistant, but as a catalyst for productivity. Code becomes cleaner, better documented, and the process of learning new technologies becomes instant.</span>
          </p>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="bg-white/5 p-6 rounded-2xl border border-white/5">
              <i class="fa-solid fa-bolt-lightning text-[#FF2D20] text-xl mb-4"></i>
              <h4 class="font-bold text-sm mb-2">{{ lang === 'id' ? 'Produktivitas' : 'Productivity' }}</h4>
              <p class="text-xs text-gray-500">{{ lang === 'id' ? 'Penyelesaian tugas 2x lebih cepat.' : 'Tasks completed 2x faster.' }}</p>
            </div>
            <div class="bg-white/5 p-6 rounded-2xl border border-white/5">
              <i class="fa-solid fa-wand-magic-sparkles text-[#FF2D20] text-xl mb-4"></i>
              <h4 class="font-bold text-sm mb-2">{{ lang === 'id' ? 'Kode Rapi' : 'Clean Code' }}</h4>
              <p class="text-xs text-gray-500">{{ lang === 'id' ? 'Konsistensi gaya dan dokumentasi.' : 'Style and documentation consistency.' }}</p>
            </div>
            <div class="bg-white/5 p-6 rounded-2xl border border-white/5">
              <i class="fa-solid fa-graduation-cap text-[#FF2D20] text-xl mb-4"></i>
              <h4 class="font-bold text-sm mb-2">{{ lang === 'id' ? 'Pembelajar Cepat' : 'Fast Learner' }}</h4>
              <p class="text-xs text-gray-500">{{ lang === 'id' ? 'Adopsi teknologi baru dalam hitungan jam.' : 'Adopt new tech in hours.' }}</p>
            </div>
          </div>
        </div>

        <!-- Right: The 3 Pillars of Truth -->
        <div class="bg-white/[0.02] border border-white/10 p-10 lg:p-16 rounded-[40px] backdrop-blur-xl relative group">
          <div class="absolute -top-6 left-10 py-2 px-6 bg-[#FF2D20] text-white text-xs font-bold rounded-xl shadow-xl">
            {{ lang === 'id' ? 'Prinsip Anti-Blind-Trust' : 'Human-in-the-Loop Principles' }}
          </div>

          <p class="text-gray-400 mb-10 text-sm italic border-l-2 border-[#FF2D20] pl-6">
            {{ lang === 'id' ? 'AI menghasilkan saran, tapi Engineer yang memegang kendali penuh. Saya tidak pernah percaya 100% tanpa verifikasi ketat.' : 'AI generates suggestions, but the Engineer holds full control. I never trust 100% without rigorous verification.' }}
          </p>

          <div class="space-y-8">
            <div class="flex items-start space-x-6">
              <div class="w-12 h-12 shrink-0 bg-white/5 rounded-xl flex items-center justify-center text-[#FF2D20]">
                <span class="font-black">01</span>
              </div>
              <div>
                <h4 class="text-xl font-bold mb-2 tracking-tight">{{ lang === 'id' ? 'Keamanan (Security)' : 'Security' }}</h4>
                <p class="text-sm text-gray-500 leading-relaxed">{{ lang === 'id' ? 'Memastikan kode bebas dari celah keamanan, injeksi, dan kebocoran kredensial.' : 'Ensuring code is free from security vulnerabilities, injections, and credential leaks.' }}</p>
              </div>
            </div>

            <div class="flex items-start space-x-6">
              <div class="w-12 h-12 shrink-0 bg-white/5 rounded-xl flex items-center justify-center text-[#FF2D20]">
                <span class="font-black">02</span>
              </div>
              <div>
                <h4 class="text-xl font-bold mb-2 tracking-tight">Best Practice</h4>
                <p class="text-sm text-gray-500 leading-relaxed">{{ lang === 'id' ? 'Memvalidasi prinsip DRY, SOLID, dan Clean Architecture tetap terjaga dengan baik.' : 'Validating that DRY, SOLID, and Clean Architecture principles are strictly maintained.' }}</p>
              </div>
            </div>

            <div class="flex items-start space-x-6">
              <div class="w-12 h-12 shrink-0 bg-white/5 rounded-xl flex items-center justify-center text-[#FF2D20]">
                <span class="font-black">03</span>
              </div>
              <div>
                <h4 class="text-xl font-bold mb-2 tracking-tight">{{ lang === 'id' ? 'Optimasi (Optimization)' : 'Optimization' }}</h4>
                <p class="text-sm text-gray-500 leading-relaxed">{{ lang === 'id' ? 'Melakukan audit pada query database, performa frontend, dan efisiensi logika algoritma.' : 'Auditing database queries, frontend performance, and algorithm logic efficiency.' }}</p>
              </div>
            </div>
          </div>

          <div class="mt-12 pt-10 border-t border-white/5 flex items-center space-x-4">
            <div class="flex -space-x-2">
              <div class="w-10 h-10 rounded-full border-2 border-[#1a202c] bg-gray-700 overflow-hidden">
                <img src="/img/photo-profile.png" class="w-full h-full object-cover" alt="Profile">
              </div>
            </div>
            <p class="text-xs text-gray-400 font-medium">
              {{ lang === 'id' ? 'Selalu melakukan Code Review manual pada setiap baris kode hasil AI.' : 'Always performing manual Code Reviews on every line of AI-generated code.' }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
