---
title: "Kode Laravel yang Tetap Rapi Saat Proyek Membesar"
description: "Cara merapikan Controller Laravel yang mulai membengkak dengan FormRequest, Action Class, DB Transaction, dan API Resource biar enak dirawat bareng tim."
date: "2026-12-21"
category: "Laravel"
readTime: "5 min read"
lang: "id"
translationKey: "laravel-best-practice"
tags: ["Laravel", "Best Practice", "Clean Code"]
published: true
---

Di awal *real project*, nulis validasi, logic bisnis, sampai format JSON langsung di dalam Controller memang terasa paling cepat. Tapi enam bulan kemudian—pas satu method Controller udah tembus 300 baris—kita jadi bingung pengen ngubah baris kode tertentu, takut ngerusak fitur yang lain.

Solusinya bukan langsung bikin arsitektur super kompleks, cukup pisahkan tanggung jawab tiap bagian biar masing-masing file punya satu fokus yang jelas.

![Arsitektur layer Laravel yang bersih](/img/articles/laravel-clean-architecture.svg)

## Awalnya: Fat Controller yang Makin Susah Dibaca

```php
public function store(Request $request)
{
    $request->validate(['items' => 'required|array']);
    // 80 baris hitung diskon, cek stok, buat invoice, kirim WA...
    return response()->json(['data' => $order]);
}
```

Masalahnya bukan cuma susah dibaca. Begitu logic yang sama dibutuhin di Artisan Command atau Queue Job, ujung-ujungnya kode di atas bakal di-copy-paste ke mana-mana.

## Langkah Merapikannya

### 1. Pindahkan Validasi ke `FormRequest`
Biar Controller nggak penuh sama aturan validasi dan custom error message.

### 2. Bungkus Logic Bisnis ke `Action` Class + `DB::transaction()`
Satu Action fokus ke satu pekerjaan bisnis yang spesifik—misalnya `CreateOrderAction` atau `ApproveQuotationAction`, bukan `Helper::process()`. Kalau ada proses tulis ke beberapa tabel sekaligus, bungkus pakai `DB::transaction()` biar datanya nggak setengah masuk saat terjadi error.

```php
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

### 3. Kembalikan Data Lewat `API Resource`
Dengan `API Resource`, struktur JSON yang keluar ke frontend tetap konsisten dan nggak ada kolom sensitif yang nggak sengaja ikut ke-return. Hasilnya, Controller jadi jauh lebih bersih dan gampang dibaca:

```php
public function store(StoreOrderRequest $request, CreateOrderAction $action)
{
    $order = $action->execute($request->user(), $request->validated());
    return new OrderResource($order);
}
```

## Tapi Jangan Over-Engineering Juga

Nggak semua endpoint wajib dipisah ke `Action` Class. Kalau cuma CRUD simpel (misal ambil daftar kategori atau update nama tag), taruh langsung di Controller + `FormRequest` sudah cukup banget. Pisahkan ke `Action` atau `Service` begitu logic-nya mulai punya banyak langkah, butuh transaksi multi-tabel, atau bakal dipakai ulang di tempat lain.
