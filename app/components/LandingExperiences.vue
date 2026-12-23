<script setup lang="ts">
import type { Award, Experience } from '~/types/portfolio'

const props = withDefaults(
  defineProps<{
    experiences: Experience[]
    awards?: Award[]
  }>(),
  {
    awards: () => [],
  },
)

const { lang, t, localize } = useLang()

const selectedCompanyIndex = ref(0)
const selectedRoleIndex = ref(0)

const activeCompany = computed(() => props.experiences[selectedCompanyIndex.value] ?? props.experiences[0])

const activeRole = computed(() => {
  const company = activeCompany.value
  if (!company) return null
  return company.roles[selectedRoleIndex.value] ?? company.roles[0] ?? null
})

const selectCompany = (index: number) => {
  selectedCompanyIndex.value = index
  selectedRoleIndex.value = 0
}

const prevCompany = () => {
  const total = props.experiences.length
  if (!total) return
  selectCompany((selectedCompanyIndex.value - 1 + total) % total)
}

const nextCompany = () => {
  const total = props.experiences.length
  if (!total) return
  selectCompany((selectedCompanyIndex.value + 1) % total)
}

const formatYearRange = (periodText: string): string => {
  const years = periodText.match(/\d{4}/g)
  if (!years || years.length === 0) return periodText
  if (years.length === 1 || years[0] === years[1]) return years[0]!
  return `${years[0]} – ${years[1]}`
}
</script>

<template>
  <section id="experiences" class="py-24 lg:py-28 bg-white relative overflow-hidden">
    <div data-aos="fade-up" class="max-w-6xl mx-auto px-6">
      <!-- Header -->
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 text-outfit">
        <div class="max-w-2xl">
          <UiSectionBadge :label="t.experiences.badge" variant="primary" class="mb-4" />
          <h2 class="text-4xl lg:text-5xl font-black text-brand-ink mb-3 tracking-tight">
            {{ t.experiences.title }}
          </h2>
          <p class="text-brand-ink-muted text-lg">
            {{ t.experiences.subtitle }}
          </p>
        </div>

        <div class="flex items-center space-x-2 shrink-0">
          <span class="font-mono text-xs font-bold text-brand-ink-muted mr-2">
            {{ String(selectedCompanyIndex + 1).padStart(2, '0') }} / {{ String(experiences.length).padStart(2, '0') }}
          </span>
          <button
            type="button"
            aria-label="Previous company"
            class="w-10 h-10 rounded-full bg-brand-surface hover:bg-brand-primary hover:text-white text-brand-ink flex items-center justify-center transition-colors"
            @click="prevCompany"
          >
            <i class="fa-solid fa-chevron-left text-xs"></i>
          </button>
          <button
            type="button"
            aria-label="Next company"
            class="w-10 h-10 rounded-full bg-brand-surface hover:bg-brand-primary hover:text-white text-brand-ink flex items-center justify-center transition-colors"
            @click="nextCompany"
          >
            <i class="fa-solid fa-chevron-right text-xs"></i>
          </button>
        </div>
      </div>

      <!-- Master-Detail Split Explorer -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <!-- Left: Interactive Company Selector List -->
        <div class="lg:col-span-5 flex lg:flex-col overflow-x-auto lg:overflow-visible gap-2.5 pb-2 lg:pb-0 no-scrollbar">
          <button
            v-for="(exp, index) in experiences"
            :key="exp.company"
            type="button"
            class="shrink-0 w-[260px] sm:w-[290px] lg:w-full text-left p-4 rounded-3xl transition-all duration-300 flex items-center justify-between gap-3 group"
            :class="
              selectedCompanyIndex === index
                ? 'bg-brand-primary text-white shadow-[0_14px_35px_rgba(17,57,45,0.16)]'
                : 'bg-brand-surface hover:bg-brand-surface-muted text-brand-ink'
            "
            @click="selectCompany(index)"
          >
            <div class="flex items-center space-x-3.5 min-w-0">
              <div
                class="w-11 h-11 shrink-0 rounded-2xl p-2 flex items-center justify-center"
                :class="selectedCompanyIndex === index ? 'bg-white' : 'bg-white shadow-xs'"
              >
                <NuxtImg
                  v-if="exp.logo"
                  :src="exp.logo"
                  :alt="exp.company"
                  loading="lazy"
                  class="max-w-full max-h-full object-contain"
                />
                <i v-else class="fa-solid fa-building text-brand-primary text-base"></i>
              </div>

              <div class="min-w-0">
                <p
                  class="text-sm font-black truncate"
                  :class="selectedCompanyIndex === index ? 'text-white' : 'text-brand-ink'"
                >
                  {{ exp.company }}
                </p>
                <p
                  class="text-[11px] font-medium truncate"
                  :class="selectedCompanyIndex === index ? 'text-white/75' : 'text-brand-ink-muted'"
                >
                  <span
                    class="font-mono font-bold mr-1.5"
                    :class="selectedCompanyIndex === index ? 'text-brand-accent' : 'text-brand-primary'"
                  >{{ formatYearRange(exp.period.en) }}</span>
                  &bull; {{ exp.roles[0]?.title }}
                </p>
              </div>
            </div>

            <div class="shrink-0 flex items-center space-x-2">
              <span
                v-if="exp.roles.length > 1"
                class="px-2.5 py-0.5 rounded-full text-[10px] font-black"
                :class="
                  selectedCompanyIndex === index
                    ? 'bg-brand-accent text-brand-ink'
                    : 'bg-white text-brand-primary'
                "
              >
                {{ exp.roles.length }} {{ lang === 'id' ? 'Peran' : 'Roles' }}
              </span>
              <i
                class="fa-solid fa-chevron-right text-[10px] hidden lg:block transition-transform"
                :class="
                  selectedCompanyIndex === index
                    ? 'text-brand-accent translate-x-0.5'
                    : 'text-brand-ink-muted/40 group-hover:translate-x-0.5'
                "
              ></i>
            </div>
          </button>
        </div>

        <!-- Right: Detail Panel -->
        <div class="lg:col-span-7">
          <Transition
            mode="out-in"
            enter-active-class="transition ease-out duration-200"
            enter-from-class="opacity-0 translate-y-2"
            enter-to-class="opacity-100 translate-y-0"
            leave-active-class="transition ease-in duration-150"
            leave-from-class="opacity-100 translate-y-0"
            leave-to-class="opacity-0 -translate-y-2"
          >
            <div
              v-if="activeCompany"
              :key="activeCompany.company"
              class="relative overflow-hidden bg-brand-surface rounded-[36px] p-7 sm:p-10 min-h-[420px] flex flex-col justify-between"
            >
              <!-- Subtle Corner Blueprint Dot-Grid -->
              <div
                class="absolute top-0 right-0 w-44 h-44 opacity-[0.06] pointer-events-none"
                style="background-image: radial-gradient(var(--color-brand-primary) 1.5px, transparent 1.5px); background-size: 14px 14px;"
              ></div>

              <div class="relative z-10">
                <!-- Company Detail Header -->
                <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
                  <div>
                    <div class="flex flex-wrap items-center gap-2 mb-3">
                      <span class="px-3.5 py-1 rounded-full bg-brand-accent/45 text-brand-ink text-[11px] font-extrabold">
                        {{ localize(activeCompany.period) }}
                      </span>
                      <span
                        v-if="activeCompany.location"
                        class="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white text-brand-ink-muted text-[11px] font-bold"
                      >
                        <i class="fa-solid fa-location-dot text-[10px] text-brand-primary"></i>
                        <span>{{ localize(activeCompany.location) }}</span>
                      </span>
                    </div>

                    <h3 class="text-2xl sm:text-3xl font-black text-brand-ink tracking-tight mb-1">
                      {{ activeCompany.company }}
                    </h3>
                    <p v-if="activeCompany.companyDesc" class="text-sm font-semibold text-brand-primary">
                      {{ localize(activeCompany.companyDesc) }}
                    </p>
                  </div>
                </div>

                <!-- Interactive Role Stepper / Tabs (for Multi-Role Tenures like Digitaliz) -->
                <div v-if="activeCompany.roles.length > 1" class="mb-6">
                  <p class="font-mono text-[10px] font-black uppercase tracking-widest text-brand-ink-muted mb-2.5">
                    {{ lang === 'id' ? 'Jenjang Peran (Klik untuk melihat detail):' : 'Career Progression (Click to inspect):' }}
                  </p>
                  <div class="flex flex-wrap gap-2">
                    <button
                      v-for="(role, rIdx) in activeCompany.roles"
                      :key="role.title"
                      type="button"
                      class="px-3.5 py-2 rounded-2xl text-xs font-bold transition-all inline-flex items-center space-x-2"
                      :class="
                        selectedRoleIndex === rIdx
                          ? 'bg-brand-primary text-white shadow-sm'
                          : 'bg-white text-brand-ink-muted hover:text-brand-ink'
                      "
                      @click="selectedRoleIndex = rIdx"
                    >
                      <span>{{ role.title }}</span>
                      <span
                        class="font-mono text-[10px] opacity-80"
                        :class="selectedRoleIndex === rIdx ? 'text-brand-accent' : 'text-brand-primary'"
                      >
                        {{ formatYearRange(role.period.en) }}
                      </span>
                    </button>
                  </div>
                </div>

                <!-- Active Role Details -->
                <Transition
                  mode="out-in"
                  enter-active-class="transition ease-out duration-150"
                  enter-from-class="opacity-0 translate-y-1"
                  enter-to-class="opacity-100 translate-y-0"
                  leave-active-class="transition ease-in duration-100"
                  leave-from-class="opacity-100 translate-y-0"
                  leave-to-class="opacity-0 -translate-y-1"
                >
                  <div v-if="activeRole" :key="activeRole.title" class="bg-white rounded-3xl p-6 sm:p-7 shadow-xs">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <h4 class="text-lg sm:text-xl font-black text-brand-primary">
                        {{ activeRole.title }}
                      </h4>
                      <span class="font-mono text-xs font-bold text-brand-ink-muted bg-brand-surface px-3 py-1 rounded-full">
                        {{ localize(activeRole.period) }}
                      </span>
                    </div>

                    <ul class="space-y-3">
                      <li
                        v-for="(point, pIdx) in localize(activeRole.points)"
                        :key="pIdx"
                        class="flex items-start space-x-3 text-brand-ink/80 text-sm sm:text-[15px] leading-relaxed"
                      >
                        <span class="mt-2 w-1.5 h-1.5 rounded-full bg-brand-primary shrink-0"></span>
                        <span>{{ point }}</span>
                      </li>
                    </ul>
                  </div>
                </Transition>
              </div>
            </div>
          </Transition>
        </div>
      </div>

      <!-- Exclusive Honors & Awards Showcase -->
      <div v-if="awards.length" class="mt-12">
        <div
          v-for="award in awards"
          :key="award.year"
          class="relative overflow-hidden rounded-[32px] bg-brand-primary text-white p-7 sm:p-10 shadow-[0_20px_50px_rgba(17,57,45,0.2)]"
        >
          <div class="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-brand-accent/15 blur-3xl pointer-events-none"></div>

          <div class="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div class="flex items-center space-x-5">
              <div class="w-16 h-16 shrink-0 rounded-2xl bg-brand-accent text-brand-ink flex items-center justify-center shadow-lg ring-4 ring-brand-accent/25">
                <i class="fa-solid fa-trophy text-2xl"></i>
              </div>

              <div>
                <p class="font-mono text-[10px] font-black uppercase tracking-[0.25em] text-brand-accent mb-1">
                  {{ t.experiences.awardsBadge }}
                </p>
                <h3 class="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  {{ localize(award.title) }}
                </h3>
                <p class="font-editorial italic text-xl text-white/85">
                  {{ award.issuer }}
                </p>
              </div>
            </div>

            <div class="self-start sm:self-center shrink-0 px-5 py-2.5 rounded-full bg-white/10 font-mono text-sm font-black text-brand-accent tracking-widest">
              {{ award.year }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
