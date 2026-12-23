<script setup lang="ts">
interface StackItem {
  name: string
  icon?: string
  image?: string
}

const { lang, t } = useLang()

const backendItems: StackItem[] = [
  { name: 'Laravel', icon: 'devicon-laravel-original colored' },
  { name: 'PHP 8.x', icon: 'devicon-php-plain colored' },
  { name: 'Python', icon: 'devicon-python-plain colored' },
  { name: 'Java', icon: 'devicon-java-plain colored' },
  { name: 'Rust', icon: 'devicon-rust-original colored' },
  { name: 'CodeIgniter', icon: 'devicon-codeigniter-plain colored' },
  { name: 'Livewire', icon: 'devicon-livewire-plain colored' },
  { name: 'Inertia.js', image: '/img/logo/inertia.png' },
]

const frontendItems: StackItem[] = [
  { name: 'Vue.js', icon: 'devicon-vuejs-plain colored' },
  { name: 'Nuxt.js', icon: 'devicon-nuxtjs-plain colored' },
  { name: 'React', icon: 'devicon-react-original colored' },
  { name: 'Next.js', icon: 'devicon-nextjs-plain colored' },
  { name: 'Tailwind CSS', icon: 'devicon-tailwindcss-original colored' },
  { name: 'Alpine.js', icon: 'devicon-alpinejs-original colored' },
  { name: 'Bootstrap', icon: 'devicon-bootstrap-plain colored' },
]

const databaseItems: StackItem[] = [
  { name: 'MySQL', icon: 'devicon-mysql-original colored' },
  { name: 'PostgreSQL', icon: 'devicon-postgresql-plain colored' },
  { name: 'MongoDB', icon: 'devicon-mongodb-plain colored' },
  { name: 'Redis', icon: 'devicon-redis-plain colored' },
]

const devopsItems: StackItem[] = [
  { name: 'Google Cloud', icon: 'devicon-googlecloud-plain colored' },
  { name: 'AWS', icon: 'devicon-amazonwebservices-plain-wordmark colored' },
  { name: 'Docker', icon: 'devicon-docker-plain colored' },
  { name: 'GitHub Actions', icon: 'devicon-githubactions-plain colored' },
]
</script>

<template>
  <section id="tech-stack" class="py-20 lg:py-24 bg-brand-surface-muted/60">
    <div data-aos="fade-up" class="max-w-6xl mx-auto px-6">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 text-outfit">
        <div>
          <UiSectionBadge :label="t.aboutPage.techStackBadge" variant="primary" class="mb-3" />
          <h2 class="text-3xl sm:text-4xl font-black text-brand-ink tracking-tight">
            {{ t.aboutPage.techStackTitle }}
          </h2>
        </div>
        <p class="text-sm sm:text-base text-brand-ink-muted max-w-md">
          {{ t.aboutPage.techStackSubtitle }}
        </p>
      </div>

      <!-- Asymmetric Color-Blocked Bento Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <!-- Card 1: Backend & Languages (Deep Forest Hero Bento) -->
        <div class="lg:col-span-7 relative overflow-hidden rounded-[36px] bg-brand-primary text-white p-7 sm:p-9 shadow-[0_18px_45px_rgba(17,57,45,0.14)]">
          <div
            class="absolute inset-0 opacity-[0.07] pointer-events-none"
            style="background-image: radial-gradient(rgba(255, 255, 255, 0.55) 1px, transparent 1px); background-size: 22px 22px;"
          ></div>

          <div class="relative z-10 flex items-start justify-between gap-4 mb-6">
            <div>
              <p class="font-mono text-[10px] font-bold uppercase tracking-widest text-brand-accent mb-1">
                &lt;core_engine /&gt;
              </p>
              <h3 class="text-2xl font-black tracking-tight">
                {{ lang === 'id' ? 'Backend & Bahasa' : 'Backend & Languages' }}
              </h3>
            </div>
            <span class="px-3 py-1 rounded-full bg-white/10 font-mono text-xs font-bold text-brand-accent">
              {{ backendItems.length }}
            </span>
          </div>

          <div class="relative z-10 flex flex-wrap gap-2.5">
            <div
              v-for="item in backendItems"
              :key="item.name"
              class="inline-flex items-center space-x-2.5 pl-2 pr-4 py-1.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <span class="w-7 h-7 rounded-full bg-white flex items-center justify-center shrink-0 shadow-xs">
                <img v-if="item.image" :src="item.image" :alt="item.name" class="w-4 h-4 object-contain">
                <i v-else :class="item.icon" class="text-sm"></i>
              </span>
              <span class="text-xs sm:text-sm font-bold text-white">{{ item.name }}</span>
            </div>
          </div>
        </div>

        <!-- Card 2: Frontend & UI (Warm Amber Tint) -->
        <div class="lg:col-span-5 rounded-[36px] bg-brand-accent/35 p-7 sm:p-9 flex flex-col justify-between">
          <div class="flex items-start justify-between gap-4 mb-6">
            <div>
              <p class="font-mono text-[10px] font-bold uppercase tracking-widest text-brand-primary/80 mb-1">
                &lt;interface /&gt;
              </p>
              <h3 class="text-2xl font-black text-brand-ink tracking-tight">
                Frontend &amp; UI
              </h3>
            </div>
            <span class="px-3 py-1 rounded-full bg-white/70 font-mono text-xs font-bold text-brand-ink">
              {{ frontendItems.length }}
            </span>
          </div>

          <div class="flex flex-wrap gap-2.5">
            <div
              v-for="item in frontendItems"
              :key="item.name"
              class="inline-flex items-center space-x-2 px-3.5 py-2 rounded-full bg-white/90 hover:bg-white shadow-xs transition-colors"
            >
              <i :class="item.icon" class="text-base shrink-0"></i>
              <span class="text-xs sm:text-sm font-bold text-brand-ink">{{ item.name }}</span>
            </div>
          </div>
        </div>

        <!-- Card 3: Database & Caching (Clean White) -->
        <div class="lg:col-span-6 rounded-[36px] bg-white p-7 sm:p-8 shadow-xs">
          <div class="flex items-start justify-between gap-4 mb-6">
            <div>
              <p class="font-mono text-[10px] font-bold uppercase tracking-widest text-brand-primary/70 mb-1">
                &lt;data_layer /&gt;
              </p>
              <h3 class="text-xl sm:text-2xl font-black text-brand-ink tracking-tight">
                {{ lang === 'id' ? 'Database & Cache' : 'Database & Caching' }}
              </h3>
            </div>
            <span class="px-3 py-1 rounded-full bg-brand-surface font-mono text-xs font-bold text-brand-primary">
              {{ databaseItems.length }}
            </span>
          </div>

          <div class="flex flex-wrap gap-2.5">
            <div
              v-for="item in databaseItems"
              :key="item.name"
              class="inline-flex items-center space-x-2.5 px-4 py-2 rounded-full bg-brand-surface hover:bg-brand-accent/30 transition-colors"
            >
              <i :class="item.icon" class="text-lg shrink-0"></i>
              <span class="text-xs sm:text-sm font-bold text-brand-ink">{{ item.name }}</span>
            </div>
          </div>
        </div>

        <!-- Card 4: Cloud & DevOps (Clean White) -->
        <div class="lg:col-span-6 rounded-[36px] bg-white p-7 sm:p-8 shadow-xs">
          <div class="flex items-start justify-between gap-4 mb-6">
            <div>
              <p class="font-mono text-[10px] font-bold uppercase tracking-widest text-brand-primary/70 mb-1">
                &lt;infrastructure /&gt;
              </p>
              <h3 class="text-xl sm:text-2xl font-black text-brand-ink tracking-tight">
                Cloud &amp; DevOps
              </h3>
            </div>
            <span class="px-3 py-1 rounded-full bg-brand-surface font-mono text-xs font-bold text-brand-primary">
              {{ devopsItems.length }}
            </span>
          </div>

          <div class="flex flex-wrap gap-2.5">
            <div
              v-for="item in devopsItems"
              :key="item.name"
              class="inline-flex items-center space-x-2.5 px-4 py-2 rounded-full bg-brand-surface hover:bg-brand-accent/30 transition-colors"
            >
              <i :class="item.icon" class="text-lg shrink-0"></i>
              <span class="text-xs sm:text-sm font-bold text-brand-ink">{{ item.name }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
