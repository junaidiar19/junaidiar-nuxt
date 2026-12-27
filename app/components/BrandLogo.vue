<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    size?: 'sm' | 'md' | 'lg'
    showText?: boolean
    inverted?: boolean
  }>(),
  {
    size: 'md',
    showText: true,
    inverted: false,
  },
)

const boxSizeClass = computed(() => {
  if (props.size === 'sm') return 'w-8 h-8 rounded-lg'
  if (props.size === 'lg') return 'w-16 h-16 rounded-2xl'
  return 'w-9 h-9 rounded-xl'
})

const textSizeClass = computed(() => {
  if (props.size === 'sm') return 'text-lg'
  if (props.size === 'lg') return 'text-2xl'
  return 'text-xl'
})
</script>

<template>
  <span class="inline-flex items-center space-x-2.5 group select-none">
    <!-- Abstract Line Silhouette (1-color dynamic SVG, follows Theme Switcher) -->
    <span
      :class="[
        boxSizeClass,
        inverted ? 'bg-white text-brand-primary' : 'bg-brand-primary text-white',
      ]"
      class="relative shrink-0 shadow-sm group-hover:scale-105 transition-transform duration-300 flex items-center justify-center overflow-hidden"
    >
      <svg
        viewBox="0 0 256 256"
        class="w-full h-full"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M 74 109 L 72 86 C 70 72 72 56 81 46 C 87 39 98 35 109 31 C 120 27 137 26 151 31 C 159 34 166 40 170 47 C 177 48 184 53 185 60 C 186 67 185 78 182 91 L 179 109 C 175 102 172 92 169 82 C 167 74 163 66 157 61 C 149 56 138 58 127 59 C 113 60 100 62 93 70 C 88 76 85 88 83 97 C 80 103 77 107 74 109 Z"
          fill="currentColor"
        />
        <path
          d="M 76 109 C 66 108 64 119 67 130 C 70 140 75 145 79 144"
          stroke="currentColor"
          stroke-width="8"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M 179 109 C 189 108 191 119 188 130 C 185 140 180 145 176 144"
          stroke="currentColor"
          stroke-width="8"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M 79 142 C 80 154 84 166 95 175 C 105 184 117 189 128 189 C 139 189 151 184 161 175 C 172 166 176 154 177 142"
          stroke="currentColor"
          stroke-width="8"
          stroke-linecap="round"
        />
        <path d="M 96 179 L 94 201" stroke="currentColor" stroke-width="8" stroke-linecap="round" />
        <path d="M 160 179 L 162 201" stroke="currentColor" stroke-width="8" stroke-linecap="round" />
        <path
          d="M 86 201 C 103 218 153 218 170 201"
          stroke="currentColor"
          stroke-width="8.5"
          stroke-linecap="round"
        />
        <path
          d="M 8 256 C 18 229 44 214 86 201"
          stroke="currentColor"
          stroke-width="8.5"
          stroke-linecap="round"
        />
        <path
          d="M 248 256 C 238 229 212 214 170 201"
          stroke="currentColor"
          stroke-width="8.5"
          stroke-linecap="round"
        />
      </svg>
    </span>

    <span
      v-if="showText"
      :class="[
        textSizeClass,
        inverted ? 'text-white' : 'text-brand-ink',
      ]"
      class="font-bold tracking-tight transition-colors leading-none"
    >
      Junaidi<span class="text-brand-primary">.</span>
    </span>
  </span>
</template>
