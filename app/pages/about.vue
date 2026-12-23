<script setup lang="ts">
const { t } = useLang()
const { yearsOfExperience, experiences, awards, activities, books, contact } = usePortfolio()

usePageSeo({
  title: () => t.value.aboutPage.seoTitle,
  description: () => t.value.aboutPage.seoDescription,
})
</script>

<template>
  <main>
    <!-- Section 1: Open Editorial Magazine About Me -->
    <section class="relative pt-24 pb-20 lg:pt-28 lg:pb-24 overflow-hidden">
      <!-- Subtle Tech Monospace Ornaments -->
      <div class="hidden lg:block absolute top-24 right-12 font-mono text-xs text-brand-primary/25 select-none pointer-events-none">
        &lt;about_me /&gt;
      </div>
      <div class="hidden lg:block absolute bottom-10 left-10 font-mono text-xs text-brand-primary/20 select-none pointer-events-none">
        { role: &quot;backend_&_leadership&quot; }
      </div>

      <div data-aos="fade-up" class="max-w-6xl mx-auto px-6 relative z-10">
        <!-- Top Row: Compact Portrait + Editorial Title & Inline Specs -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pb-14 border-b border-brand-ink/10">
          <!-- Left: Exclusive Layered Portrait Frame (junaidi-new.jpg) -->
          <div class="lg:col-span-4 flex justify-center lg:justify-start">
            <div class="relative w-full max-w-[290px] sm:max-w-[310px] group">
              <!-- Outer Blueprint Dashed Frame -->
              <div class="absolute -inset-3 rounded-[34px] border border-dashed border-brand-primary/30 rotate-3 transition-transform duration-500 group-hover:rotate-1 pointer-events-none"></div>
              <!-- Secondary Warm Amber Accent Frame -->
              <div class="absolute -inset-2 rounded-[32px] border-2 border-brand-accent/80 -rotate-2 transition-transform duration-500 group-hover:rotate-0 pointer-events-none"></div>

              <!-- Main Crisp White-Bordered Portrait -->
              <div class="relative aspect-square rounded-[28px] overflow-hidden border-4 border-white shadow-[0_24px_60px_rgba(17,57,45,0.18)] bg-brand-primary">
                <NuxtImg
                  src="/img/junaidi-new.jpg"
                  alt="Junaidi Abdul Rahman"
                  width="968"
                  height="968"
                  class="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"></div>
                <div class="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                  <span class="inline-flex items-center space-x-1.5 text-xs font-bold tracking-wide">
                    <span class="w-2 h-2 rounded-full bg-brand-accent"></span>
                    <span>Banjarmasin, ID</span>
                  </span>
                  <span class="px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-md font-mono text-[10px] font-bold text-brand-accent">
                    {{ yearsOfExperience }}+ YRS
                  </span>
                </div>
              </div>

              <!-- Subtle Tech Icon Medallions -->
              <div
                class="absolute -top-3 -left-3 w-11 h-11 rounded-2xl bg-white shadow-lg flex items-center justify-center text-brand-primary text-xl -rotate-6 group-hover:rotate-0 transition-transform duration-300"
                title="Laravel & Backend"
              >
                <i class="devicon-laravel-original"></i>
              </div>
              <div
                class="absolute -top-2 -right-3 w-10 h-10 rounded-2xl bg-brand-primary shadow-lg flex items-center justify-center text-brand-accent text-sm rotate-6 group-hover:rotate-0 transition-transform duration-300"
                title="System Architecture & CLI"
              >
                <i class="fa-solid fa-terminal"></i>
              </div>
            </div>
          </div>

          <!-- Right: Editorial Title + Minimal Typographic Meta Strip -->
          <div class="lg:col-span-8 text-outfit">
            <UiSectionBadge :label="t.aboutPage.badge" variant="primary" class="mb-4" />

            <h1 class="text-3xl sm:text-5xl font-black text-brand-ink tracking-tight leading-[1.1] mb-4">
              {{ t.aboutPage.title }}
            </h1>

            <p class="font-editorial italic text-2xl sm:text-3xl text-brand-primary leading-snug mb-8">
              {{ t.aboutPage.subtitle }}
            </p>

            <!-- Casual Minimalist Specs Pills -->
            <div class="flex flex-wrap items-center gap-3">

              <div class="inline-flex items-center space-x-2.5 bg-white px-4 py-2.5 rounded-2xl shadow-2xs">
                <i class="fa-solid fa-code text-xs text-brand-primary"></i>
                <div>
                  <p class="font-mono text-[9px] uppercase tracking-wider text-brand-ink-muted leading-none mb-0.5">
                    {{ t.aboutPage.focusLabel }}
                  </p>
                  <p class="text-xs sm:text-sm font-semibold text-brand-ink leading-tight">
                    {{ t.aboutPage.focusValue }}
                  </p>
                </div>
              </div>

              <div class="inline-flex items-center space-x-2.5 bg-white px-4 py-2.5 rounded-2xl shadow-2xs">
                <i class="fa-solid fa-rocket text-xs text-brand-primary"></i>
                <div>
                  <p class="font-mono text-[9px] uppercase tracking-wider text-brand-ink-muted leading-none mb-0.5">
                    Delivery
                  </p>
                  <p class="text-xs sm:text-sm font-semibold text-brand-ink leading-tight">
                    30+ Systems &bull; 7x MSIB Mentor
                  </p>
                </div>
              </div>

              <div class="inline-flex items-center space-x-2.5 bg-white px-4 py-2.5 rounded-2xl shadow-2xs">
                <i class="fa-solid fa-location-dot text-xs text-brand-primary"></i>
                <div>
                  <p class="font-mono text-[9px] uppercase tracking-wider text-brand-ink-muted leading-none mb-0.5">
                    {{ t.aboutPage.locationLabel }}
                  </p>
                  <p class="text-xs sm:text-sm font-semibold text-brand-ink leading-tight">
                    {{ t.aboutPage.locationValue }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Bottom Row: Open Editorial Story + Compact Manifesto Card -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-14 items-start">
          <!-- Left: Clean Narrative Directly on Canvas -->
          <div class="lg:col-span-7 text-outfit">
            <h2 class="text-2xl font-black text-brand-ink mb-6 tracking-tight flex items-center space-x-3">
              <span class="w-6 h-0.5 bg-brand-accent"></span>
              <span>{{ t.aboutPage.storyHeading }}</span>
            </h2>

            <div class="space-y-5 text-brand-ink-muted text-base sm:text-lg leading-relaxed mb-8">
              <p v-for="(paragraph, idx) in t.aboutPage.storyParagraphs" :key="idx">
                {{ paragraph }}
              </p>
            </div>

            <!-- Compact Tech Stack Icon Strip -->
            <div class="flex flex-wrap items-center gap-2.5">
              <span class="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white shadow-xs text-xs font-bold text-brand-ink">
                <i class="devicon-laravel-original text-brand-primary"></i>
                <span>Laravel</span>
              </span>
              <span class="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white shadow-xs text-xs font-bold text-brand-ink">
                <i class="devicon-php-plain text-brand-primary"></i>
                <span>PHP 8.x</span>
              </span>
              <span class="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white shadow-xs text-xs font-bold text-brand-ink">
                <i class="devicon-vuejs-plain text-brand-primary"></i>
                <span>Vue / Nuxt</span>
              </span>
              <span class="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white shadow-xs text-xs font-bold text-brand-ink">
                <i class="devicon-amazonwebservices-plain text-brand-primary"></i>
                <span>AWS</span>
              </span>
              <span class="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white shadow-xs text-xs font-bold text-brand-ink">
                <i class="devicon-mysql-original text-brand-primary"></i>
                <span>MySQL</span>
              </span>
              <span class="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white shadow-xs text-xs font-bold text-brand-ink">
                <i class="devicon-redis-plain text-brand-primary"></i>
                <span>Redis</span>
              </span>
            </div>
          </div>

          <!-- Right: Casual Focus & Action Card -->
          <div class="lg:col-span-5 bg-brand-primary text-white rounded-[28px] p-7 sm:p-8 space-y-6 shadow-[0_18px_45px_rgba(17,57,45,0.14)] lg:rotate-1 lg:hover:rotate-0 transition-transform duration-300 relative overflow-hidden">
            <div
              class="absolute -bottom-6 -right-6 w-28 h-28 opacity-15 pointer-events-none"
              style="background-image: radial-gradient(var(--color-brand-accent) 1.5px, transparent 1.5px); background-size: 10px 10px;"
            ></div>

            <div class="relative z-10">
              <span class="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/10 font-mono text-[10px] text-brand-accent mb-3">
                <i class="fa-solid fa-terminal text-[9px]"></i>
                <span>&lt;principles /&gt;</span>
              </span>
              <p class="font-editorial italic text-2xl sm:text-3xl text-white leading-snug">
                &ldquo;{{ t.journey.quote }}&rdquo;
              </p>
            </div>

            <div class="relative z-10 flex flex-wrap gap-2">
              <span class="px-3.5 py-1.5 rounded-full bg-white/12 text-white/90 text-xs font-semibold">
                Backend &amp; APIs
              </span>
              <span class="px-3.5 py-1.5 rounded-full bg-white/12 text-white/90 text-xs font-semibold">
                System Architecture
              </span>
              <span class="px-3.5 py-1.5 rounded-full bg-white/12 text-white/90 text-xs font-semibold">
                Full Stack Web
              </span>
              <span class="px-3.5 py-1.5 rounded-full bg-white/12 text-white/90 text-xs font-semibold">
                Tech Leadership
              </span>
            </div>

            <div class="relative z-10 pt-2 flex flex-wrap gap-3">
              <NuxtLink
                to="/projects"
                class="inline-flex items-center px-5 py-2.5 rounded-full bg-white/12 hover:bg-white/20 text-white text-xs font-bold transition-colors"
              >
                {{ t.aboutPage.ctaProjects }}
              </NuxtLink>
              <NuxtLink
                to="/contact"
                class="inline-flex items-center space-x-2 pl-5 pr-2 py-2 rounded-full bg-brand-accent text-brand-ink text-xs font-bold hover:bg-white transition-colors"
              >
                <span>{{ t.aboutPage.ctaContact }}</span>
                <span class="w-6 h-6 rounded-full bg-brand-primary text-white flex items-center justify-center">
                  <i class="fa-solid fa-arrow-right text-[9px]"></i>
                </span>
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 2: Tech Stack Marquee -->
    <LandingTechStack />

    <!-- Section 3: Vertical Work Experience Timeline -->
    <LandingExperiences :experiences="experiences" :awards="awards" />

    <!-- Section 3: Left Info + Right 3-Column Marquee Gallery -->
    <LandingActivities :activities="activities" />

    <!-- Section 4: Editorial Reading Grid (Self Growth) -->
    <LandingBookshelf :books="books" />

    <LandingCta :contact="contact" />
  </main>
</template>
