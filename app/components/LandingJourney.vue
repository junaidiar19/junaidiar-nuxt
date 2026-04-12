<script setup lang="ts">
const { lang } = useLang()
</script>

<template>
  <section id="about" class="py-32 bg-white relative overflow-hidden">
    <!-- Background Decor -->
    <div class="absolute top-0 right-0 w-1/2 h-full bg-gray-50 -skew-x-12 translate-x-32 hidden lg:block"></div>

    <div class="max-w-7xl mx-auto px-6 relative z-10">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">

        <!-- Left: Visual Story -->
        <div class="lg:col-span-5 order-2 lg:order-1">
          <div class="relative">
            <div class="space-y-0">
              <!-- Origin Card -->
              <div class="relative group">
                <div class="flex items-center space-x-6">
                  <div class="w-20 h-20 shrink-0 bg-[#FF2D20] rounded-2xl flex items-center justify-center text-white shadow-xl shadow-red-200 group-hover:rotate-12 transition-transform duration-500">
                    <i class="fa-solid fa-map-location-dot text-2xl"></i>
                  </div>
                  <div>
                    <p class="text-xs font-black text-[#FF2D20] uppercase tracking-widest mb-1">{{ lang === 'id' ? 'Asal' : 'Origin' }}</p>
                    <h4 class="text-2xl font-black text-[#1a202c]">Banjarmasin, ID</h4>
                  </div>
                </div>
                <!-- Garis bawah: Origin → badge -->
                <div class="flex justify-center mt-2 mb-0">
                  <div class="w-px h-16 border-l-2 border-dashed border-gray-300"></div>
                </div>
              </div>

              <!-- Growth Indicator -->
              <div class="flex justify-center">
                <div class="px-6 py-2 bg-gray-100 rounded-full text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] z-10 relative">
                  {{ lang === 'id' ? 'BERTUMBUH & BERGERAK' : 'EVOLVING & MOVING' }}
                </div>
              </div>

              <!-- Garis atas: badge → Current Base -->
              <div class="flex justify-center mt-0 mb-2">
                <div class="w-px h-16 border-l-2 border-dashed border-gray-300"></div>
              </div>

              <!-- Current Base Card -->
              <div class="relative group">
                <div class="flex items-center space-x-6">
                  <div class="w-20 h-20 shrink-0 bg-[#1a202c] rounded-2xl flex items-center justify-center text-white shadow-xl group-hover:-rotate-12 transition-transform duration-500">
                    <i class="fa-solid fa-house-laptop text-2xl"></i>
                  </div>
                  <div>
                    <p class="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">{{ lang === 'id' ? 'Saat Ini' : 'Now Base' }}</p>
                    <h4 class="text-2xl font-black text-[#1a202c]">Yogyakarta, ID</h4>
                  </div>
                </div>
              </div>
            </div>

            <!-- Decorative Circle -->
            <div class="absolute -top-10 -left-10 w-32 h-32 bg-[#FF2D20]/5 rounded-full blur-3xl"></div>
          </div>
        </div>

        <!-- Right: Content -->
        <div class="lg:col-span-7 order-1 lg:order-2">
          <div class="text-outfit">
            <span class="inline-block px-4 py-2 bg-gray-100 rounded-lg text-xs font-black text-gray-400 uppercase tracking-widest mb-6">
              {{ lang === 'id' ? 'TENTANG SAYA' : 'ABOUT ME' }}
            </span>
            <h2 class="text-5xl lg:text-6xl font-black text-[#1a202c] mb-10 tracking-tight leading-tight">
              {{ lang === 'id' ? 'Dari Baris Kode ke Solusi Bisnis.' : 'From Lines of Code to Business Solutions.' }}
            </h2>

            <div class="space-y-8 text-lg lg:text-xl text-gray-600 leading-relaxed font-medium">
              <p v-if="lang === 'id'">Perjalanan saya dimulai dari kegemaran membangun sesuatu melalui pemrograman. Seiring waktu, pandangan saya berevolusi: <span class="text-[#1a202c] font-black">software hebat bukan hanya soal kode bersih, tapi soal menjawab tantangan nyata.</span></p>
              <p v-else>My journey began with a passion for building through code. Over time, my perspective evolved: <span class="text-[#1a202c] font-black">great software isn't just about clean code, it's about solving real-world challenges.</span></p>

              <p v-if="lang === 'id'">Pengalaman memimpin tim engineering dan merancang sistem berskala besar telah mengasah insting saya. Saya tak lagi sekadar melihat barisan logika, melainkan bagaimana logika tersebut menggerakkan roda bisnis Anda.</p>
              <p v-else>Leading engineering teams and architecting large-scale systems has sharpened my instincts. I no longer just see lines of logic; I see how that logic accelerates your business growth.</p>

              <div class="pt-8 border-t border-gray-100 mt-12">
                <div class="flex items-center space-x-4">
                  <div class="w-12 h-1 bg-[#FF2D20]"></div>
                  <p class="text-[#1a202c] font-black italic text-2xl tracking-tight">
                    {{ lang === 'id' ? 'Coding dengan Hati, Merancang dengan Strategi.' : 'Code with Heart, Scale with Strategy.' }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
