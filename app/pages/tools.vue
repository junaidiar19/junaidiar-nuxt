<script setup lang="ts">
import { decodeJwt, formatJson, toCamelCase, toSlug, toSnakeCase } from '~/utils/devTools'

const { t } = useLang()
const { contact } = usePortfolio()

const activeTab = ref<'json' | 'jwt' | 'case'>('json')

// JSON Formatter state
const jsonInput = ref('{"name":"Junaidi Abdul Rahman","role":"Backend Developer","stack":["Laravel","Nuxt","MySQL"]}')
const jsonIndent = ref(2)
const jsonResult = computed(() => formatJson(jsonInput.value, jsonIndent.value))
const copiedJson = ref(false)

const copyText = async (text: string, onCopied?: () => void) => {
  if (!text || !import.meta.client) return
  await navigator.clipboard.writeText(text)
  onCopied?.()
}

const copyJsonOutput = () => {
  copyText(jsonResult.value.output, () => {
    copiedJson.value = true
    setTimeout(() => {
      copiedJson.value = false
    }, 1500)
  })
}

// JWT Decoder state
const sampleJwt =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6Ikp1bmFpZGkgQWJkdWwgUmFobWFuIiwicm9sZSI6IkJhY2tlbmQgRGV2ZWxvcGVyIn0.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c'
const jwtInput = ref(sampleJwt)
const jwtResult = computed(() => decodeJwt(jwtInput.value))

// Case & Slug Converter state
const caseInput = ref('Modular Backend Architecture in Laravel')
const slugOutput = computed(() => toSlug(caseInput.value))
const snakeOutput = computed(() => toSnakeCase(caseInput.value))
const camelOutput = computed(() => toCamelCase(caseInput.value))

useSeoMeta({
  title: () => t.value.toolsPage.seoTitle,
  description: () => t.value.toolsPage.seoDescription,
  ogTitle: () => t.value.toolsPage.seoTitle,
  ogDescription: () => t.value.toolsPage.seoDescription,
  ogImage: '/img/og-image.jpeg',
})
</script>

<template>
  <main>
    <section class="pt-28 pb-16 lg:pt-36 lg:pb-24">
      <div class="max-w-6xl mx-auto px-6">
        <div class="max-w-3xl mb-12 text-outfit">
          <UiSectionBadge :label="t.toolsPage.badge" variant="red" class="mb-6" />
          <h1 class="text-4xl lg:text-6xl font-black text-brand-ink tracking-tight leading-tight mb-6">
            {{ t.toolsPage.title }}
          </h1>
          <p class="text-lg lg:text-xl text-brand-ink-muted leading-relaxed">
            {{ t.toolsPage.subtitle }}
          </p>
        </div>

        <!-- Tool Tabs -->
        <div class="inline-flex flex-wrap gap-2 p-1.5 bg-brand-surface-muted rounded-full mb-10">
          <button
            type="button"
            class="px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all"
            :class="activeTab === 'json' ? 'bg-brand-primary text-white shadow-sm' : 'text-brand-ink-muted hover:text-brand-ink'"
            @click="activeTab = 'json'"
          >
            {{ t.toolsPage.tabs.json }}
          </button>
          <button
            type="button"
            class="px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all"
            :class="activeTab === 'jwt' ? 'bg-brand-primary text-white shadow-sm' : 'text-brand-ink-muted hover:text-brand-ink'"
            @click="activeTab = 'jwt'"
          >
            {{ t.toolsPage.tabs.jwt }}
          </button>
          <button
            type="button"
            class="px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all"
            :class="activeTab === 'case' ? 'bg-brand-primary text-white shadow-sm' : 'text-brand-ink-muted hover:text-brand-ink'"
            @click="activeTab = 'case'"
          >
            {{ t.toolsPage.tabs.caseConverter }}
          </button>
        </div>

        <!-- Tool 1: JSON Formatter -->
        <div v-if="activeTab === 'json'" class="bg-white rounded-[36px] p-6 sm:p-10 shadow-sm border border-gray-100">
          <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div class="flex flex-wrap gap-2">
              <button
                type="button"
                class="px-4 py-2 rounded-full text-xs font-bold transition-colors"
                :class="jsonIndent === 2 ? 'bg-brand-primary text-white' : 'bg-brand-surface text-brand-ink-muted hover:text-brand-ink'"
                @click="jsonIndent = 2"
              >
                {{ t.toolsPage.json.formatBtn }}
              </button>
              <button
                type="button"
                class="px-4 py-2 rounded-full text-xs font-bold transition-colors"
                :class="jsonIndent === 0 ? 'bg-brand-primary text-white' : 'bg-brand-surface text-brand-ink-muted hover:text-brand-ink'"
                @click="jsonIndent = 0"
              >
                {{ t.toolsPage.json.minifyBtn }}
              </button>
              <button
                type="button"
                class="px-4 py-2 rounded-full bg-brand-surface text-brand-ink-muted hover:text-brand-ink text-xs font-bold transition-colors"
                @click="jsonInput = ''"
              >
                {{ t.toolsPage.json.clearBtn }}
              </button>
            </div>

            <button
              type="button"
              :disabled="!jsonResult.valid || !jsonResult.output"
              class="px-5 py-2 rounded-full bg-brand-accent text-brand-ink text-xs font-bold disabled:opacity-40 hover:bg-brand-primary hover:text-white transition-colors"
              @click="copyJsonOutput"
            >
              {{ copiedJson ? t.toolsPage.json.copied : t.toolsPage.json.copyBtn }}
            </button>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <label class="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2">
                {{ t.toolsPage.json.inputLabel }}
              </label>
              <textarea
                v-model="jsonInput"
                rows="12"
                class="w-full p-4 rounded-2xl bg-gray-50 border border-gray-200 font-mono text-xs text-[#1a202c] focus:outline-none focus:border-[#FF2D20]"
              ></textarea>
            </div>

            <div>
              <label class="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2">
                {{ t.toolsPage.json.outputLabel }}
              </label>
              <pre
                v-if="jsonResult.valid"
                class="w-full h-[274px] p-4 rounded-2xl bg-brand-primary text-brand-accent font-mono text-xs overflow-auto"
              >{{ jsonResult.output }}</pre>
              <div
                v-else
                class="w-full h-[274px] p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 font-mono text-xs overflow-auto"
              >
                {{ jsonResult.error }}
              </div>
            </div>
          </div>
        </div>

        <!-- Tool 2: JWT Decoder -->
        <div v-if="activeTab === 'jwt'" class="bg-white rounded-[36px] p-6 sm:p-10 shadow-sm border border-gray-100 space-y-6">
          <div class="flex items-center justify-between gap-4">
            <label class="text-xs font-black uppercase tracking-widest text-gray-400">
              {{ t.toolsPage.jwt.inputLabel }}
            </label>
            <button
              type="button"
              class="px-4 py-2 rounded-full bg-gray-100 hover:bg-gray-200 text-xs font-bold text-gray-600 transition-colors"
              @click="jwtInput = sampleJwt"
            >
              {{ t.toolsPage.jwt.sampleBtn }}
            </button>
          </div>

          <textarea
            v-model="jwtInput"
            rows="3"
            :placeholder="t.toolsPage.jwt.placeholder"
            class="w-full p-4 rounded-2xl bg-gray-50 border border-gray-200 font-mono text-xs text-[#1a202c] focus:outline-none focus:border-[#FF2D20]"
          ></textarea>

          <div v-if="jwtResult.valid" class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <p class="text-xs font-black uppercase tracking-widest text-gray-400 mb-2">
                {{ t.toolsPage.jwt.headerLabel }}
              </p>
              <pre class="p-4 rounded-2xl bg-brand-primary text-white font-mono text-xs overflow-auto min-h-[160px]">{{ jwtResult.header }}</pre>
            </div>
            <div>
              <p class="text-xs font-black uppercase tracking-widest text-gray-400 mb-2">
                {{ t.toolsPage.jwt.payloadLabel }}
              </p>
              <pre class="p-4 rounded-2xl bg-brand-primary text-brand-accent font-mono text-xs overflow-auto min-h-[160px]">{{ jwtResult.payload }}</pre>
            </div>
          </div>

          <div v-else class="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 font-mono text-xs">
            {{ jwtResult.error }}
          </div>
        </div>

        <!-- Tool 3: Case & Slug Converter -->
        <div v-if="activeTab === 'case'" class="bg-white rounded-[36px] p-6 sm:p-10 shadow-sm border border-gray-100 space-y-6">
          <div>
            <label class="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2">
              {{ t.toolsPage.caseConverter.inputLabel }}
            </label>
            <input
              v-model="caseInput"
              type="text"
              :placeholder="t.toolsPage.caseConverter.placeholder"
              class="w-full px-4 py-3.5 rounded-2xl bg-gray-50 border border-gray-200 text-sm text-[#1a202c] focus:outline-none focus:border-[#FF2D20]"
            >
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div class="p-5 rounded-2xl bg-gray-50 border border-gray-100">
              <p class="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">
                {{ t.toolsPage.caseConverter.slugLabel }}
              </p>
              <p class="font-mono text-sm text-[#1a202c] break-all mb-4">{{ slugOutput }}</p>
              <button type="button" class="text-xs font-bold text-brand-primary hover:underline" @click="copyText(slugOutput)">
                {{ t.toolsPage.caseConverter.copyBtn }}
              </button>
            </div>

            <div class="p-5 rounded-2xl bg-gray-50 border border-gray-100">
              <p class="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">
                {{ t.toolsPage.caseConverter.snakeLabel }}
              </p>
              <p class="font-mono text-sm text-[#1a202c] break-all mb-4">{{ snakeOutput }}</p>
              <button type="button" class="text-xs font-bold text-brand-primary hover:underline" @click="copyText(snakeOutput)">
                {{ t.toolsPage.caseConverter.copyBtn }}
              </button>
            </div>

            <div class="p-5 rounded-2xl bg-gray-50 border border-gray-100">
              <p class="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">
                {{ t.toolsPage.caseConverter.camelLabel }}
              </p>
              <p class="font-mono text-sm text-[#1a202c] break-all mb-4">{{ camelOutput }}</p>
              <button type="button" class="text-xs font-bold text-brand-primary hover:underline" @click="copyText(camelOutput)">
                {{ t.toolsPage.caseConverter.copyBtn }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <LandingCta :contact="contact" />
  </main>
</template>
