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
    <div data-aos="fade-up" class="max-w-7xl mx-auto px-6">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 text-outfit">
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

      <!-- Casual Color-Blocked Bento Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <!-- Card 1: Backend & Languages -->
        <div class="lg:col-span-7 relative overflow-hidden rounded-[28px] bg-brand-primary text-white p-6 sm:p-8 shadow-[0_14px_38px_rgba(17,57,45,0.12)] hover:-translate-y-0.5 transition-transform duration-300">
          <div
            class="absolute inset-0 opacity-[0.07] pointer-events-none"
            style="background-image: radial-gradient(rgba(255, 255, 255, 0.55) 1px, transparent 1px); background-size: 22px 22px;"
          ></div>

          <div class="relative z-10 flex items-center justify-between gap-4 mb-5">
            <div>
              <p class="font-mono text-[10px] font-bold uppercase tracking-widest text-brand-accent mb-1">
                &lt;core_engine /&gt;
              </p>
              <h3 class="text-xl sm:text-2xl font-black tracking-tight">
                {{ lang === 'id' ? 'Backend & Bahasa' : 'Backend & Languages' }}
              </h3>
            </div>
            <span class="w-9 h-9 rounded-2xl bg-white/10 text-brand-accent flex items-center justify-center shrink-0">
              <i class="fa-solid fa-server text-sm"></i>
            </span>
          </div>

          <div class="relative z-10 flex flex-wrap gap-2">
            <div
              v-for="item in backendItems"
              :key="item.name"
              class="inline-flex items-center space-x-2 pl-2 pr-3.5 py-1.5 rounded-full bg-white/12 hover:bg-white/20 transition-colors"
            >
              <span class="w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0 shadow-xs">
                <img v-if="item.image" :src="item.image" :alt="item.name" class="w-3.5 h-3.5 object-contain">
                <i v-else :class="item.icon" class="text-xs"></i>
              </span>
              <span class="text-xs font-semibold text-white">{{ item.name }}</span>
            </div>
          </div>
        </div>

        <!-- Card 2: Frontend & UI -->
        <div class="lg:col-span-5 rounded-[28px] bg-brand-accent/35 p-6 sm:p-8 flex flex-col justify-between hover:-translate-y-0.5 transition-transform duration-300">
          <div class="flex items-center justify-between gap-4 mb-5">
            <div>
              <p class="font-mono text-[10px] font-bold uppercase tracking-widest text-brand-primary/80 mb-1">
                &lt;interface /&gt;
              </p>
              <h3 class="text-xl sm:text-2xl font-black text-brand-ink tracking-tight">
                Frontend &amp; UI
              </h3>
            </div>
            <span class="w-9 h-9 rounded-2xl bg-white/75 text-brand-primary flex items-center justify-center shrink-0">
              <i class="fa-solid fa-palette text-sm"></i>
            </span>
          </div>

          <div class="flex flex-wrap gap-2">
            <div
              v-for="item in frontendItems"
              :key="item.name"
              class="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/90 hover:bg-white shadow-2xs transition-colors"
            >
              <i :class="item.icon" class="text-sm shrink-0"></i>
              <span class="text-xs font-semibold text-brand-ink">{{ item.name }}</span>
            </div>
          </div>
        </div>

        <!-- Card 3: Database & Caching -->
        <div class="lg:col-span-6 rounded-[28px] bg-white p-6 sm:p-7 shadow-xs hover:-translate-y-0.5 transition-transform duration-300">
          <div class="flex items-center justify-between gap-4 mb-5">
            <div>
              <p class="font-mono text-[10px] font-bold uppercase tracking-widest text-brand-primary/70 mb-1">
                &lt;data_layer /&gt;
              </p>
              <h3 class="text-xl font-black text-brand-ink tracking-tight">
                {{ lang === 'id' ? 'Database & Cache' : 'Database & Caching' }}
              </h3>
            </div>
            <span class="w-9 h-9 rounded-2xl bg-brand-surface text-brand-primary flex items-center justify-center shrink-0">
              <i class="fa-solid fa-database text-sm"></i>
            </span>
          </div>

          <div class="flex flex-wrap gap-2">
            <div
              v-for="item in databaseItems"
              :key="item.name"
              class="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-brand-surface hover:bg-brand-accent/30 transition-colors"
            >
              <i :class="item.icon" class="text-base shrink-0"></i>
              <span class="text-xs font-semibold text-brand-ink">{{ item.name }}</span>
            </div>
          </div>
        </div>

        <!-- Card 4: Cloud & DevOps -->
        <div class="lg:col-span-6 rounded-[28px] bg-white p-6 sm:p-7 shadow-xs hover:-translate-y-0.5 transition-transform duration-300">
          <div class="flex items-center justify-between gap-4 mb-5">
            <div>
              <p class="font-mono text-[10px] font-bold uppercase tracking-widest text-brand-primary/70 mb-1">
                &lt;infrastructure /&gt;
              </p>
              <h3 class="text-xl font-black text-brand-ink tracking-tight">
                Cloud &amp; DevOps
              </h3>
            </div>
            <span class="w-9 h-9 rounded-2xl bg-brand-surface text-brand-primary flex items-center justify-center shrink-0">
              <i class="fa-solid fa-cloud text-sm"></i>
            </span>
          </div>

          <div class="flex flex-wrap gap-2">
            <div
              v-for="item in devopsItems"
              :key="item.name"
              class="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-brand-surface hover:bg-brand-accent/30 transition-colors"
            >
              <i :class="item.icon" class="text-base shrink-0"></i>
              <span class="text-xs font-semibold text-brand-ink">{{ item.name }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
