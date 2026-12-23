---
title: "Bikin Laravel Ngebut: Berantas N+1 Query, Indexing, hingga Caching"
description: "Langkah praktis mempercepat aplikasi Laravel di production tanpa langsung upgrade server—mulai dari eager loading, indexing database, sampai caching."
date: "2026-12-22"
category: "Laravel"
readTime: "6 min read"
lang: "id"
translationKey: "laravel-optimization"
tags: ["Laravel", "Performance", "Database"]
published: true
---

Aplikasi Laravel yang rasanya kenceng pas data masih 50 baris sering tiba-tiba melambat begitu data di production udah tembus puluhan ribu baris. Biasanya masalahnya bukan di spesifikasi server, tapi di **cara kita ngambil data dari database**.

Sebelum buru-buru upgrade VPS, coba cek 4 hal ini dulu—biasanya efeknya langsung kerasa.

## 1. Berantas N+1 Query dengan Eager Loading

N+1 Query itu gampangnya kayak kamu bolak-balik ke minimarket 100 kali cuma buat beli 1 barang per trip, padahal bisa sekalian ambil semuanya dalam sekali jalan. Di Laravel, ini kejadian tiap kali kita ngakses relasi di dalam loop tanpa `with()`.

![Perbandingan N+1 Query vs Eager Loading](/img/articles/laravel-n-plus-one.svg)

### Before (101 Queries untuk 100 Order)
```php
$orders = Order::all();
foreach ($orders as $order) {
    echo $order->customer->name; // Nembak 1 query baru di tiap iterasi!
}
```

### After (Cukup 2 Queries)
```php
$orders = Order::query()
    ->select(['id', 'customer_id', 'total', 'created_at'])
    ->with('customer:id,name')
    ->latest()
    ->paginate(20);
```

> **Tips**: Pasang `Model::preventLazyLoading(! app()->isProduction());` di `AppServiceProvider` biar kalau ada N+1 langsung ketahuan pas lagi ngoding di local.

## 2. Pasang Index di Kolom yang Sering Di-filter

Kalau kamu sering pakai query seperti `WHERE status = 'paid' AND tenant_id = 3 ORDER BY created_at DESC`, pastikan kolom-kolom itu punya **composite index** di migration:

```php
$table->index(['tenant_id', 'status', 'created_at']);
```

Tanpa index, database bakal melakukan *full table scan*—ngecek semua baris satu per satu tiap halaman dibuka. Pas datanya ratusan ribu, di situlah halaman mulai terasa lemot.

## 3. Pakai `Cache::remember()` untuk Data yang Jarang Berubah

Data seperti statistik dashboard, daftar kategori, atau setting aplikasi yang dibaca berkali-kali tapi jarang berubah nggak perlu selalu nembak database tiap request:

```php
$categories = Cache::remember('catalog.categories', now()->addMinutes(30), function () {
    return Category::query()
        ->select(['id', 'name', 'slug'])
        ->orderBy('name')
        ->get();
});
```

## 4. Lempar Proses Berat ke Queue

Jangan bikin user nunggu loading 8 detik cuma karena sistem lagi kirim email, generate PDF, atau nembak API WhatsApp. Pindahkan ke **Queue Job** supaya response API tetap balik dalam hitungan milidetik.

## Kebiasaan Kecil Biar Nggak Kecolongan

Nggak perlu nunggu komplain user dulu baru optimasi. Biasakan nyalain `preventLazyLoading()` di local, hindari `SELECT *` kalau tabelnya punya kolom teks panjang, selalu pakai `paginate()` untuk list data, dan biasakan cek query lewat Laravel Debugbar atau Telescope sebelum merge ke branch utama.
