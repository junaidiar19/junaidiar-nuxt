---
title: "7 Celah Keamanan Laravel yang Sering Lolos ke Production"
description: "Panduan praktis menutup celah keamanan paling umum di Laravel—mulai dari mass assignment, raw SQL injection, IDOR, sampai rate limiting."
date: "2026-12-23"
category: "Laravel"
readTime: "6 min read"
lang: "id"
translationKey: "laravel-security"
tags: ["Laravel", "Security", "Backend"]
published: true
---

Pernah nggak sih kamu merasa aplikasi Laravel sudah aman karena pakai Eloquent dan Blade, lalu tiba-tiba ada laporan bug aneh: user biasa bisa mengubah `role` sendiri jadi `admin`, atau membuka invoice milik orang lain cukup dengan mengganti angka di URL?

Santai, itu kejadian yang **sangat sering** terjadi di proyek nyata. Kabar baiknya, mayoritas celah tersebut sebenarnya mudah ditutup kalau kita paham cara berpikir di balik lapisan keamanan Laravel.

## Analogi Sederhana: Sistem Keamanan Gedung

Bayangkan aplikasi kita seperti gedung perkantoran:
- **Rate Limiter** itu satpam gerbang depan yang mencegah orang mengetuk pintu 100 kali per detik.
- **Auth & CSRF** itu kartu akses yang memastikan pengunjung memang karyawan resmi.
- **Policy / Gate** itu kunci tiap ruangan—punya kartu akses gedung bukan berarti boleh masuk ruangan bos.
- **FormRequest Validation** itu pengecekan barang bawaan sebelum masuk ruangan.

![Lapisan keamanan request lifecycle di Laravel](/img/articles/laravel-security-layers.svg)

## 1. Mass Assignment yang Terlalu Longgar

### Before (Berisiko)
```php
// User bisa menyisipkan field role=admin atau balance=999999 lewat request!
User::create($request->all());
```

### After (Aman)
```php
// Selalu gunakan validated() dari FormRequest
$user = User::create($request->validated());
```

Di Model, selalu definisikan `$fillable` secara eksplisit. Jangan pernah pakai `$guarded = []` kalau endpoint kamu masih menerima `$request->all()`.

## 2. Raw SQL Injection

Eloquent memang otomatis memakai *prepared statement*, tapi begitu kita mulai menulis `whereRaw` atau `DB::select` dengan interpolasi string, pintu SQL Injection langsung terbuka.

### Before (Berisiko)
```php
$users = DB::select("SELECT * FROM users WHERE email = '{$request->email}'");
```

### After (Aman)
```php
$users = DB::select('SELECT * FROM users WHERE email = ?', [$request->email]);
```

## 3. Lupa Cek Kepemilikan Data (IDOR)

Ini celah favorit di aplikasi SaaS atau multi-tenant: endpoint `/invoices/102` hanya mengecek `auth`, tapi tidak mengecek apakah invoice `102` memang milik user yang sedang login.

```php
// Di Controller atau Route
public function show(Invoice $invoice)
{
    $this->authorize('view', $invoice);
    return new InvoiceResource($invoice);
}
```

## 4. Rate Limiting di Endpoint Sensitif

Endpoint login, OTP, dan reset password wajib dibatasi agar tidak jadi sasaran *brute force*:

```php
Route::post('/login', [AuthController::class, 'login'])
    ->middleware('throttle:5,1'); // Maks 5 percobaan per menit
```

## Common Pitfalls yang Sering Terlewat

1. Membiarkan `APP_DEBUG=true` di server production (stack trace bisa membocorkan credential `.env`).
2. Upload file tanpa memvalidasi MIME type dan ekstensi di sisi server.
3. Menyembunyikan tombol di frontend (Vue) dan mengira endpoint backend sudah aman.

## Checklist Cepat Sebelum Deploy

- [ ] `APP_DEBUG=false` dan `APP_ENV=production`.
- [ ] Tidak ada `$request->all()` yang langsung masuk ke `create()` atau `update()`.
- [ ] Semua raw query memakai *parameter binding* (`?`).
- [ ] Setiap endpoint detail/edit/hapus dilindungi **Policy**.
- [ ] Endpoint login, register, dan OTP sudah memakai `throttle`.
