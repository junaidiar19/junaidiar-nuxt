---
title: "Optimasi Performa Vue 3 & Nuxt: Bundle Ringan & Rendering Anti-Lag"
description: "Tips praktis mempercepat rendering dan mengecilkan ukuran bundle di aplikasi Vue 3 serta Nuxt agar mulus di laptop maupun HP."
date: "2026-12-19"
category: "Vue"
readTime: "5 min read"
lang: "id"
translationKey: "vue-optimization"
tags: ["Vue", "Nuxt", "Performance"]
published: true
---

Pernah buka halaman web Vue yang sebenarnya tampilannya simpel, tapi scroll-nya terasa patah-patah atau loading awalnya lambat di HP? Biasanya masalahnya ada pada **ukuran bundle yang membengkak** atau **reaktivitas yang bekerja berlebihan**.

![3 pilar optimasi performa di Vue 3 dan Nuxt](/img/articles/vue-perf-pipeline.svg)

## 1. Lazy Load Komponen Berat

Jangan memuat komponen modal besar, editor teks, atau library chart saat halaman baru pertama dibuka jika user belum tentu membutuhkannya.

```ts
const HeavyChartModal = defineAsyncComponent(
  () => import('~/components/HeavyChartModal.vue'),
)
```

Di Nuxt, kamu bahkan cukup menambahkan prefix `Lazy` pada nama komponen: `<LazyProjectDetailModal />`.

## 2. Gunakan `computed` Bukan Method di Template

`computed` menyimpan hasil perhitungan (*cache*) dan hanya dihitung ulang jika dependensinya berubah, sedangkan method biasa dijalankan ulang di setiap render.

## 3. Gunakan `shallowRef` untuk Dataset Besar

Saat menampilkan ratusan atau ribuan baris data statis (seperti log atau arsip produk), `ref()` membuat setiap properti di dalamnya jadi reaktif secara mendalam. Menggunakan `shallowRef()` memangkas beban memori dan membuat scroll terasa jauh lebih ringan.

## 4. Debounce Input Pencarian & Optimasi Gambar

- Beri jeda *debounce* `250–300ms` pada input search yang memanggil API.
- Kompres gambar ke format **WebP** dan selalu tambahkan `loading="lazy"` untuk gambar di bawah lipatan layar.

## Checklist Performa Vue & Nuxt

- [ ] Lazy load modal, chart, dan editor dengan `defineAsyncComponent` / `<Lazy*>`.
- [ ] Ganti perhitungan berulang di template menjadi `computed`.
- [ ] Pertimbangkan `shallowRef` untuk list data besar yang hanya diganti utuh.
- [ ] Debounce input search yang memicu fetch API.
- [ ] Gunakan gambar `.webp` terkompresi dengan rasio konsisten.
