<script setup lang="ts">
withDefaults(
  defineProps<{
    badge: string
    badgeVariant?: 'primary' | 'accent' | 'muted' | 'dark'
    titlePrefix: string
    titleHighlight: string
    subtitle: string
    subtitleEditorial?: boolean
    ornamentText?: string
    ornamentIcon?: string
    maxWidthClass?: string
    bottomPaddingClass?: string
  }>(),
  {
    badgeVariant: 'muted',
    subtitleEditorial: false,
    ornamentText: '',
    ornamentIcon: 'fa-solid fa-terminal',
    maxWidthClass: 'max-w-7xl',
    bottomPaddingClass: 'pb-16 lg:pb-24',
  },
)
</script>

<template>
  <section class="pt-24 lg:pt-28 relative overflow-hidden" :class="bottomPaddingClass">
    <!-- Subtle Tech Monospace Ornament -->
    <div
      v-if="ornamentText"
      class="hidden lg:flex items-center space-x-2 absolute top-24 right-12 font-mono text-xs text-brand-primary/25 select-none pointer-events-none"
    >
      <i :class="[ornamentIcon, 'text-[10px]']"></i>
      <span>{{ ornamentText }}</span>
    </div>

    <div data-aos="fade-up" class="mx-auto px-6 relative z-10" :class="maxWidthClass">
      <div
        class="mb-10"
        :class="$slots.right ? 'flex flex-col lg:flex-row lg:items-end justify-between gap-8 lg:gap-12' : 'max-w-3xl'"
      >
        <div class="text-outfit" :class="$slots.right ? 'lg:w-7/12' : ''">
          <UiSectionBadge :label="badge" :variant="badgeVariant" class="mb-5" />
          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-black text-brand-ink tracking-tight leading-[1.08] mb-5">
            {{ titlePrefix }}<span class="editorial-highlight">{{ titleHighlight }}</span>
          </h1>
          <p
            v-if="subtitleEditorial"
            class="font-editorial italic text-2xl sm:text-3xl text-brand-primary leading-snug"
          >
            {{ subtitle }}
          </p>
          <p v-else class="text-base sm:text-lg text-brand-ink-muted leading-relaxed max-w-2xl">
            {{ subtitle }}
          </p>
        </div>

        <slot name="right" />
      </div>

      <slot name="bottom" />
    </div>
  </section>
</template>
