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
              {{ lang === 'id' ? 'Kekuatan Teknis & Strategis' : 'Technical & Strategic Power' }}
            </h2>
            <p class="text-gray-500 text-lg leading-relaxed mb-12">
              {{ lang === 'id' ? 'Fokus saya adalah mengubah kompleksitas menjadi sistem yang elegan, skalabel, dan bernilai bisnis tinggi.' : 'My focus is on turning complexity into elegant, scalable systems with high business value.' }}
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
                  {{ lang === 'id' ? 'Spesialisasi dalam ekosistem Laravel untuk membangun API yang tangguh, manajemen database yang kompleks, dan sistem yang aman.' : 'Specializing in the Laravel ecosystem to build robust APIs, complex database management, and secure systems.' }}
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
                  {{ lang === 'id' ? 'Merancang skalabilitas operasional melaui integrasi SSO, arsitektur modular, dan optimasi performa backend.' : 'Designing operational scalability through SSO integration, modular architecture, and high-performance backend optimization.' }}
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
                  {{ lang === 'id' ? 'Menciptakan pengalaman pengguna yang reaktif dan modern menggunakan ekosistem framework JS terbaru.' : 'Creating reactive and modern user experiences using the latest JS framework ecosystem.' }}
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
                  {{ lang === 'id' ? 'Memimpin tim teknis, menetapkan standar SOP, dan membimbing engineer untuk pertumbuhan maksimal.' : 'Leading technical teams, establishing SOP standards, and mentoring engineers for maximal growth.' }}
                </p>
                <div class="flex flex-wrap gap-3">
                  <span v-for="tag in ['Team Management', 'Scrum/Agile', 'Strategic Planning']" :key="tag" class="px-5 py-2 bg-gray-50 rounded-full text-xs font-bold text-gray-500 uppercase tracking-widest">{{ tag }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Pillar 5: AI-Augmented Development -->
          <div class="group p-8 lg:p-12 bg-[#1a202c] rounded-[48px] border-2 border-transparent hover:border-[#FF2D20] transition-all duration-500 shadow-2xl shadow-gray-200/50">
            <div class="flex flex-col md:flex-row md:items-start gap-8">
              <div class="w-20 h-20 shrink-0 rounded-3xl bg-white/5 flex items-center justify-center text-[#FF2D20] group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                <i class="fa-solid fa-microchip text-3xl"></i>
              </div>
              <div>
                <h3 class="text-3xl font-black text-white mb-4 tracking-tight group-hover:text-[#FF2D20] transition-colors">AI-Augmented Development</h3>
                <p class="text-gray-400 text-lg leading-relaxed mb-8">
                  {{ lang === 'id' ? 'Saya mengintegrasikan AI ke dalam siklus pengembangan untuk mempercepat coding, meminimalkan bug, dan memastikan standar arsitektur tetap terjaga dalam kecepatan tinggi.' : 'I integrate AI into the development cycle to accelerate coding, minimize bugs, and ensure architectural standards are maintained at high speed.' }}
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
