---
title: "Kode Laravel yang Tetap Rapi Saat Proyek Membesar"
description: "Best practice merapikan Controller yang membengkak dengan FormRequest, Action Class, DB Transaction, dan API Resource agar mudah dirawat tim."
date: "2026-12-21"
category: "Laravel"
readTime: "5 min read"
lang: "id"
translationKey: "laravel-best-practice"
tags: ["Laravel", "Best Practice", "Clean Code"]
published: true
---

Di awal proyek, menulis semua validasi, logika bisnis, dan format JSON di dalam Controller terasa super cepat. Tapi enam bulan kemudian—ketika satu method Controller sudah mencapai 300 baris—setiap perubahan kecil terasa seperti menjinakkan bom.

## Analogi Sederhana: Dapur Restoran

Di restoran yang rapi:
- **FormRequest** itu kasir yang memastikan pesanan pelanggan lengkap dan masuk akal.
- **Controller** itu manajer yang menerima pesanan dan meneruskannya ke chef.
- **Action / Service** itu chef yang benar-benar memasak logika bisnis.
- **API Resource** itu *plating* agar makanan disajikan konsisten ke meja pelanggan.

![Arsitektur layer Laravel yang bersih](/img/articles/laravel-clean-architecture.svg)

## Before: Fat Controller yang Sulit Dirawat

```php
public function store(Request $request)
{
    $request->validate(['items' => 'required|array']);
    // 80 baris hitung diskon, cek stok, buat invoice, kirim WA...
    return response()->json(['data' => $order]);
}
```

Kalau fitur yang sama nanti dipakai di Artisan Command atau Queue Job, logika di atas bakal di-copy-paste ke mana-mana.

## After: Skinny Controller + Action Class

```php
// 1. Controller tetap ringkas dan mudah dibaca
public function store(StoreOrderRequest $request, CreateOrderAction $action)
{
    $order = $action->execute($request->user(), $request->validated());
    return new OrderResource($order);
}
```

```php
// 2. Action Class fokus pada satu tugas bisnis
final class CreateOrderAction
{
    public function execute(User $user, array $data): Order
    {
        return DB::transaction(function () use ($user, $data) {
            $order = $user->orders()->create($data);
            // Potong stok & catat riwayat dengan aman
            return $order;
        });
    }
}
```

## Checklist Best Practice Laravel

- [ ] Pindahkan seluruh validasi ke `FormRequest`.
- [ ] Bungkus operasi tulis multi-tabel dengan `DB::transaction()`.
- [ ] Gunakan `Action` atau `Service` untuk logika bisnis yang dipakai ulang.
- [ ] Gunakan `API Resource` agar struktur JSON tidak bocor atau berubah mendadak.
- [ ] Tulis nama method yang jelas dari sisi bisnis (`ApproveQuotationAction`, bukan `Helper::process()`).
