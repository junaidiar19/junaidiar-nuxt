---
title: "Bikin Laravel Ngebut: Berantas N+1 Query, Indexing, hingga Caching"
description: "Langkah praktis mempercepat aplikasi Laravel di production tanpa langsung upgrade server—mulai dari eager loading, database indexing, sampai strategi cache."
date: "2026-12-22"
category: "Laravel"
readTime: "6 min read"
lang: "id"
translationKey: "laravel-optimization"
tags: ["Laravel", "Performance", "Database"]
published: true
---

Aplikasi Laravel yang terasa cepat saat data masih 50 baris sering tiba-tiba melambat begitu data di production menembus puluhan ribu baris. Biasanya pelakunya bukan server yang kurang kencang, melainkan **cara kita mengambil data dari database**.

## Analogi Sederhana: Belanja ke Minimarket

Bayangkan kamu butuh 100 bumbu dapur.
- **N+1 Query** itu seperti bolak-balik ke minimarket 100 kali—satu kali berangkat cuma beli 1 barang.
- **Eager Loading** itu seperti menulis daftar belanja dulu, lalu berangkat sekali saja untuk mengambil semuanya.

![Perbandingan N+1 Query vs Eager Loading](/img/articles/laravel-n-plus-one.svg)

## 1. Berantas N+1 Query dengan Eager Loading

### Before (101 Queries untuk 100 Order)
```php
$orders = Order::all();
foreach ($orders as $order) {
    echo $order->customer->name; // Memicu 1 query per baris!
}
```

### After (Hanya 2 Queries)
```php
$orders = Order::query()
    ->select(['id', 'customer_id', 'total', 'created_at'])
    ->with('customer:id,name')
    ->latest()
    ->paginate(20);
```

> **Tips**: Aktifkan `Model::preventLazyLoading(! app()->isProduction());` di `AppServiceProvider` agar N+1 langsung ketahuan saat development.

## 2. Tambahkan Index di Kolom yang Sering Di-filter

Jika kamu sering menjalankan `WHERE status = 'paid' AND tenant_id = 3 ORDER BY created_at DESC`, pastikan kolom tersebut memiliki **composite index** di migration:

```php
$table->index(['tenant_id', 'status', 'created_at']);
```

Tanpa index, database terpaksa melakukan *full table scan*—membaca seluruh baris satu per satu setiap kali halaman dibuka.

## 3. Gunakan `Cache::remember()` untuk Data Jarang Berubah

Untuk statistik dashboard, daftar kategori, atau pengaturan situs yang dibaca ribuan kali:

```php
$categories = Cache::remember('catalog.categories', now()->addMinutes(30), function () {
    return Category::query()
        ->select(['id', 'name', 'slug'])
        ->orderBy('name')
        ->get();
});
```

## 4. Lempar Proses Berat ke Queue

Jangan biarkan user menunggu loading 8 detik hanya karena sistem sedang mengirim email, membuat PDF, atau memanggil API WhatsApp. Gunakan **Queue Job** agar response API tetap instan.

## Checklist Optimasi Cepat

- [ ] Aktifkan `Model::preventLazyLoading()` di local/staging.
- [ ] Hindari `SELECT *` untuk tabel dengan kolom teks besar; pilih kolom yang dibutuhkan saja.
- [ ] Pastikan foreign key dan kolom filter/sort sudah punya index.
- [ ] Pakai `paginate()` atau `cursor()` untuk dataset besar.
- [ ] Cache query berat yang jarang berubah dan pindahkan export/notifikasi ke Queue.
