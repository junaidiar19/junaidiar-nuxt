---
title: "Pola Komponen & Composable di Vue 3 yang Nyaman Dirawat"
description: "Best practice memisahkan UI component, composable reaktif, dan pure utility function di Vue 3 agar kode bersih dan mudah di-test."
date: "2026-12-18"
category: "Vue"
readTime: "5 min read"
lang: "id"
translationKey: "vue-best-practice"
tags: ["Vue", "Best Practice", "TypeScript"]
published: true
---

Saat baru pindah ke Composition API di Vue 3, banyak developer tanpa sadar menumpuk semua hal di satu file `.vue`: fetch API, state filter, validasi form, formatting tanggal, sampai markup HTML 500 baris. Hasilnya, komponen jadi sulit dibaca dan susah dipakai ulang.

## Analogi Sederhana: Pisahkan Tampilan, Mesin, dan Alat Bantu

![Pemisahan komponen, composable, dan pure utils di Vue 3](/img/articles/vue-composable-pattern.svg)

- **Component (`.vue`)**: Fokus menggambar UI, menerima `props`, dan memancarkan `emits`.
- **Composable (`use*.ts`)**: Menyimpan state reaktif (`ref`, `computed`), panggilan API, dan *lifecycle*.
- **Pure Utils (`.ts`)**: Fungsi murni (format tanggal, hitung harga, validasi) tanpa ketergantungan Vue — super gampang di-unit test!

## Contoh Praktis: Typed Props & Emits

### After (Jelas & Type-Safe)
```vue
<script setup lang="ts">
import type { Project } from '~/types/portfolio'

defineProps<{
  project: Project
  selected?: boolean
}>()

const emit = defineEmits<{
  select: [project: Project]
}>()
</script>
```

## Kapan Pakai `computed` vs `watch`?

- Gunakan **`computed`** saat kamu hanya ingin *menghitung nilai turunan* dari state lain (misal `filteredProjects` dari `projects` + `searchQuery`).
- Gunakan **`watch`** hanya untuk *side-effect* (misal menyimpan preferensi ke `localStorage`, memanggil API saat ID berubah, atau me-reset pagination).

## Checklist Best Practice Vue 3

- [ ] Selalu beri tipe TypeScript pada `defineProps` dan `defineEmits`.
- [ ] Ekstrak logika reaktif yang berulang ke dalam `composables/use*.ts`.
- [ ] Simpan fungsi formatting/kalkulasi murni di `utils/*.ts` agar mudah di-unit test.
- [ ] Pilih `computed` sebelum `watch` untuk nilai turunan.
- [ ] Jaga satu file `.vue` tetap ringkas dan punya satu fokus UI.
