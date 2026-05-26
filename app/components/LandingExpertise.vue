<script setup lang="ts">
defineProps<{ years: number }>()
const { lang } = useLang()
</script>

<template>
  <section id="expertise" class="py-32 bg-white relative">
    <div class="max-w-7xl mx-auto px-6">
      <div class="flex flex-col lg:flex-row gap-20">

        <!-- Left Header Section -->
        <div class="lg:w-1/3">
          <div class="sticky top-32">
            <span class="inline-block px-4 py-2 bg-red-50 text-[#FF2D20] rounded-lg text-xs font-black uppercase tracking-widest mb-6">
              {{ lang === 'id' ? 'KEAHLIAN SAYA' : 'MY EXPERTISE' }}
            </span>
            <h2 class="text-5xl lg:text-6xl font-black text-[#1a202c] mb-8 tracking-tight leading-tight">
              {{ lang === 'id' ? 'Tiga Pilar Cara Saya Bekerja' : 'Three Pillars of How I Work' }}
            </h2>
            <p class="text-gray-500 text-lg leading-relaxed mb-12">
              {{ lang === 'id' ? 'Saya berfokus pada tiga hal utama: membangun software yang andal, bekerja lebih cepat dengan AI, dan membantu tim teknis bergerak lebih terarah.' : 'I focus on three core areas: building reliable software, working faster with AI, and helping technical teams move with better direction.' }}
            </p>

            <!-- Stats -->
            <div class="grid grid-cols-2 gap-6">
              <div class="p-6 bg-gray-50 rounded-3xl border border-gray-100">
                <p class="text-3xl font-black text-[#1a202c] mb-1">{{ years }}+</p>
                <p class="text-xs font-bold text-gray-400 uppercase tracking-widest">{{ lang === 'id' ? 'Tahun Pengalaman' : 'Years Experience' }}</p>
              </div>
              <div class="p-6 bg-gray-50 rounded-3xl border border-gray-100">
                <p class="text-3xl font-black text-[#1a202c] mb-1">30+</p>
                <p class="text-xs font-bold text-gray-400 uppercase tracking-widest">{{ lang === 'id' ? 'Proyek Selesai' : 'Projects Delivered' }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Content: Pillars -->
        <div class="lg:w-2/3 space-y-8 text-outfit">

          <!-- Pillar 1: Backend Engineering -->
          <div class="group p-8 lg:p-12 bg-white rounded-[48px] border-2 border-gray-50 hover:border-[#FF2D20] transition-all duration-500 hover:shadow-2xl hover:shadow-orange-100/30">
            <div class="flex flex-col md:flex-row md:items-start gap-8">
              <div class="w-20 h-20 shrink-0 rounded-3xl bg-red-50 flex items-center justify-center text-[#FF2D20] group-hover:scale-110 transition-transform duration-500">
                <i class="devicon-laravel-plain text-4xl"></i>
              </div>
              <div>
                <h3 class="text-3xl font-black text-[#1a202c] mb-4 tracking-tight group-hover:text-[#FF2D20] transition-colors">Backend Engineering</h3>
                <p class="text-gray-600 text-lg leading-relaxed mb-8">
                  {{ lang === 'id' ? 'Membangun backend, API, dan fondasi sistem yang andal, aman, dan tetap nyaman dirawat seiring bertambahnya kompleksitas produk.' : 'Building backend systems and APIs that stay reliable, secure, and maintainable as products grow in complexity.' }}
                </p>
                <div class="flex flex-wrap gap-3">
                  <span v-for="tag in ['PHP 8.x', 'Laravel', 'MySQL', 'Redis']" :key="tag" class="px-5 py-2 bg-gray-50 rounded-full text-xs font-bold text-gray-500 uppercase tracking-widest">{{ tag }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Pillar 2: System Architecture -->
          <div class="group p-8 lg:p-12 bg-white rounded-[48px] border-2 border-gray-50 hover:border-[#4F46E5] transition-all duration-500 hover:shadow-2xl hover:shadow-indigo-100/30">
            <div class="flex flex-col md:flex-row md:items-start gap-8">
              <div class="w-20 h-20 shrink-0 rounded-3xl bg-indigo-50 flex items-center justify-center text-[#4F46E5] group-hover:scale-110 transition-transform duration-500">
                <i class="fa-solid fa-sitemap text-3xl"></i>
              </div>
              <div>
                <h3 class="text-3xl font-black text-[#1a202c] mb-4 tracking-tight group-hover:text-[#4F46E5] transition-colors">System Architecture</h3>
                <p class="text-gray-600 text-lg leading-relaxed mb-8">
                  {{ lang === 'id' ? 'Menyusun struktur sistem yang modular, terintegrasi, dan skalabel agar kebutuhan bisnis hari ini tetap siap berkembang di tahap berikutnya.' : "Designing modular, integrated, and scalable system structures so today's business needs remain ready for the next stage of growth." }}
                </p>
                <div class="flex flex-wrap gap-3">
                  <span v-for="tag in ['SSO Systems', 'Modular Design', 'API Design']" :key="tag" class="px-5 py-2 bg-gray-50 rounded-full text-xs font-bold text-gray-500 uppercase tracking-widest">{{ tag }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Pillar 3: Frontend Mastery -->
          <div class="group p-8 lg:p-12 bg-white rounded-[48px] border-2 border-gray-50 hover:border-[#10B981] transition-all duration-500 hover:shadow-2xl hover:shadow-emerald-100/30">
            <div class="flex flex-col md:flex-row md:items-start gap-8">
              <div class="w-20 h-20 shrink-0 rounded-3xl bg-emerald-50 flex items-center justify-center text-[#10B981] group-hover:scale-110 transition-transform duration-500">
                <i class="devicon-vuejs-plain text-4xl"></i>
              </div>
              <div>
                <h3 class="text-3xl font-black text-[#1a202c] mb-4 tracking-tight group-hover:text-[#10B981] transition-colors">Modern Frontend</h3>
                <p class="text-gray-600 text-lg leading-relaxed mb-8">
                  {{ lang === 'id' ? 'Membangun antarmuka yang rapi, responsif, dan mudah digunakan agar pengalaman pengguna terasa jelas sejak interaksi pertama.' : 'Creating interfaces that are clean, responsive, and easy to use so the user experience feels clear from the first interaction.' }}
                </p>
                <div class="flex flex-wrap gap-3">
                  <span v-for="tag in ['Vue.js', 'Nuxt.js', 'Livewire', 'Tailwind']" :key="tag" class="px-5 py-2 bg-gray-50 rounded-full text-xs font-bold text-gray-500 uppercase tracking-widest">{{ tag }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Pillar 4: Engineering Leadership -->
          <div class="group p-8 lg:p-12 bg-white rounded-[48px] border-2 border-gray-50 hover:border-[#F59E0B] transition-all duration-500 hover:shadow-2xl hover:shadow-amber-100/30">
            <div class="flex flex-col md:flex-row md:items-start gap-8">
              <div class="w-20 h-20 shrink-0 rounded-3xl bg-amber-50 flex items-center justify-center text-[#F59E0B] group-hover:scale-110 transition-transform duration-500">
                <i class="fa-solid fa-users-gear text-3xl"></i>
              </div>
              <div>
                <h3 class="text-3xl font-black text-[#1a202c] mb-4 tracking-tight group-hover:text-[#F59E0B] transition-colors">Engineering Leadership</h3>
                <p class="text-gray-600 text-lg leading-relaxed mb-8">
                  {{ lang === 'id' ? 'Membantu tim teknis bekerja lebih terarah lewat mentoring, code review, perencanaan, SOP, dan keputusan engineering yang lebih konsisten.' : 'Helping technical teams work with better direction through mentoring, code review, planning, SOPs, and more consistent engineering decisions.' }}
                </p>
                <div class="flex flex-wrap gap-3">
                  <span v-for="tag in ['Team Management', 'Scrum/Agile', 'Strategic Planning']" :key="tag" class="px-5 py-2 bg-gray-50 rounded-full text-xs font-bold text-gray-500 uppercase tracking-widest">{{ tag }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Pillar 5: AI-Native Development -->
          <div class="group p-8 lg:p-12 bg-[#1a202c] rounded-[48px] border-2 border-transparent hover:border-[#FF2D20] transition-all duration-500 shadow-2xl shadow-gray-200/50">
            <div class="flex flex-col md:flex-row md:items-start gap-8">
              <div class="w-20 h-20 shrink-0 rounded-3xl bg-white/5 flex items-center justify-center text-[#FF2D20] group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                <i class="fa-solid fa-microchip text-3xl"></i>
              </div>
              <div>
                <h3 class="text-3xl font-black text-white mb-4 tracking-tight group-hover:text-[#FF2D20] transition-colors">AI-Native Development</h3>
                <p class="text-gray-400 text-lg leading-relaxed mb-8">
                  {{ lang === 'id' ? 'Saya menggunakan AI sebagai bagian natural dari workflow development untuk mempercepat riset, coding, debugging, dokumentasi, dan review tanpa melepas kontrol engineering.' : 'I use AI as a natural part of the development workflow to accelerate research, coding, debugging, documentation, and review without losing engineering control.' }}
                </p>
                <div class="flex items-center space-x-2 text-[#FF2D20] font-black uppercase tracking-[0.2em] text-[10px]">
                  <span>{{ lang === 'id' ? 'Lihat Cara Saya Bekerja dengan AI' : 'How I Work with AI' }}</span>
                  <i class="fa-solid fa-arrow-down animate-bounce ml-2"></i>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  </section>
</template>
