<script setup lang="ts">
interface StackItem {
  name: string
  category: string
  icon?: string
  image?: string
}

const { t } = useLang()

const isHovered = ref(false)

const stackRow1: StackItem[] = [
  { name: 'Laravel', category: 'Backend', icon: 'devicon-laravel-original colored' },
  { name: 'PHP 8.x', category: 'Language', icon: 'devicon-php-plain colored' },
  { name: 'Python', category: 'Language', icon: 'devicon-python-plain colored' },
  { name: 'Java', category: 'Language', icon: 'devicon-java-plain colored' },
  { name: 'Rust', category: 'Systems', icon: 'devicon-rust-original colored' },
  { name: 'CodeIgniter', category: 'Backend', icon: 'devicon-codeigniter-plain colored' },
  { name: 'Livewire', category: 'Fullstack', icon: 'devicon-livewire-plain colored' },
  { name: 'Inertia.js', category: 'Fullstack', image: '/img/logo/inertia.png' },
  { name: 'Vue.js', category: 'Frontend', icon: 'devicon-vuejs-plain colored' },
  { name: 'Nuxt.js', category: 'Frontend', icon: 'devicon-nuxtjs-plain colored' },
  { name: 'React', category: 'Frontend', icon: 'devicon-react-original colored' },
  { name: 'Next.js', category: 'Frontend', icon: 'devicon-nextjs-plain colored' },
]

const stackRow2: StackItem[] = [
  { name: 'Tailwind CSS', category: 'Styling', icon: 'devicon-tailwindcss-original colored' },
  { name: 'Alpine.js', category: 'Frontend', icon: 'devicon-alpinejs-original colored' },
  { name: 'Bootstrap', category: 'UI', icon: 'devicon-bootstrap-plain colored' },
  { name: 'MySQL', category: 'Database', icon: 'devicon-mysql-original colored' },
  { name: 'PostgreSQL', category: 'Database', icon: 'devicon-postgresql-plain colored' },
  { name: 'MongoDB', category: 'NoSQL', icon: 'devicon-mongodb-plain colored' },
  { name: 'Redis', category: 'Cache', icon: 'devicon-redis-plain colored' },
  { name: 'Google Cloud', category: 'Cloud', icon: 'devicon-googlecloud-plain colored' },
  { name: 'AWS', category: 'Cloud', icon: 'devicon-amazonwebservices-plain-wordmark colored' },
  { name: 'Docker', category: 'DevOps', icon: 'devicon-docker-plain colored' },
  { name: 'GitHub Actions', category: 'CI/CD', icon: 'devicon-githubactions-plain colored' },
]
</script>

<template>
  <section id="tech-stack" class="py-16 lg:py-20 bg-brand-surface-muted/60 overflow-hidden">
    <div class="max-w-6xl mx-auto px-6 mb-10 text-outfit">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <UiSectionBadge :label="t.aboutPage.techStackBadge" variant="primary" class="mb-3" />
          <h2 class="text-2xl sm:text-3xl lg:text-4xl font-black text-brand-ink tracking-tight">
            {{ t.aboutPage.techStackTitle }}
          </h2>
        </div>
        <p class="text-sm text-brand-ink-muted max-w-md">
          {{ t.aboutPage.techStackSubtitle }}
        </p>
      </div>
    </div>

    <!-- 2-Row Full-Width Devicon Marquee -->
    <div
      class="relative space-y-4 overflow-hidden"
      @mouseenter="isHovered = true"
      @mouseleave="isHovered = false"
    >
      <div class="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-brand-surface to-transparent z-10"></div>
      <div class="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-brand-surface to-transparent z-10"></div>

      <!-- Row 1 -->
      <div class="flex">
        <div
          class="flex shrink-0 animate-marquee-left"
          :style="{ animationPlayState: isHovered ? 'paused' : 'running' }"
        >
          <div
            v-for="(item, idx) in [...stackRow1, ...stackRow1]"
            :key="`r1-${idx}-${item.name}`"
            class="pr-4 shrink-0"
          >
            <div class="flex items-center space-x-3.5 px-5 py-3.5 rounded-2xl bg-white shadow-xs min-w-[180px]">
              <img v-if="item.image" :src="item.image" :alt="item.name" class="w-6 h-6 object-contain shrink-0">
              <i v-else :class="item.icon" class="text-2xl shrink-0"></i>
              <div>
                <p class="text-sm font-extrabold text-brand-ink leading-tight">{{ item.name }}</p>
                <p class="font-mono text-[10px] text-brand-ink-muted uppercase tracking-wider">{{ item.category }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Row 2 -->
      <div class="flex">
        <div
          class="flex shrink-0 animate-marquee-right"
          :style="{ animationPlayState: isHovered ? 'paused' : 'running' }"
        >
          <div
            v-for="(item, idx) in [...stackRow2, ...stackRow2]"
            :key="`r2-${idx}-${item.name}`"
            class="pr-4 shrink-0"
          >
            <div class="flex items-center space-x-3.5 px-5 py-3.5 rounded-2xl bg-white shadow-xs min-w-[180px]">
              <img v-if="item.image" :src="item.image" :alt="item.name" class="w-6 h-6 object-contain shrink-0">
              <i v-else :class="item.icon" class="text-2xl shrink-0"></i>
              <div>
                <p class="text-sm font-extrabold text-brand-ink leading-tight">{{ item.name }}</p>
                <p class="font-mono text-[10px] text-brand-ink-muted uppercase tracking-wider">{{ item.category }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
