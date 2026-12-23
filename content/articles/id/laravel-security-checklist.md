---
title: "7 Celah Keamanan Laravel yang Sering Lolos ke Production"
description: "Panduan praktis nutup celah keamanan yang paling sering lolos di Laravel, mulai dari mass assignment, raw SQL injection, sampai IDOR dan rate limiting."
date: "2026-12-23"
category: "Laravel"
readTime: "6 min read"
lang: "id"
translationKey: "laravel-security"
tags: ["Laravel", "Security", "Backend"]
published: true
---

Pernah nggak ngerasa aplikasi Laravel kamu udah aman karena pakai Eloquent dan Blade, eh tiba-tiba ada laporan bug aneh: user biasa bisa ngubah `role` sendiri jadi `admin`, atau bisa buka invoice punya orang lain cuma modal ganti angka ID di URL?

Tenang, hal kayak gini sering banget kejadian di *real project*. Untungnya, sebagian besar celah ini gampang banget ditutup asal kita paham lapisan keamanan mana saja yang harus dipasang sepanjang alur request.

![Lapisan keamanan request lifecycle di Laravel](/img/articles/laravel-security-layers.svg)

Singkatnya, setiap request yang masuk idealnya disaring berlapis: dibatasi dulu kecepatannya lewat **Rate Limiter**, dicek identitasnya di **Auth & CSRF**, divalidasi hak akses datanya pakai **Policy**, baru terakhir dicek inputnya lewat **FormRequest**.

## 1. Mass Assignment yang Terlalu Longgar

Ini klasik banget, terutama pas lagi ngejar deadline dan pengen cepat:

### Before (Berisiko)
```php
// User bisa nyelipin field role=admin atau balance=999999 lewat request!
User::create($request->all());
```

### After (Aman)
```php
// Selalu pakai validated() dari FormRequest
$user = User::create($request->validated());
```

Di Model, biasakan tulis `$fillable` secara eksplisit. Jangan pakai `$guarded = []` kalau masih ada kebiasaan ngelempar `$request->all()` langsung ke `create()` atau `update()`.

## 2. Raw SQL Injection

Eloquent memang sudah otomatis pakai *prepared statement*, tapi begitu kita mulai nulis `whereRaw` atau `DB::select` sambil nyelipin variabel langsung di dalam string, pintu SQL Injection langsung kebuka.

### Before (Berisiko)
```php
$users = DB::select("SELECT * FROM users WHERE email = '{$request->email}'");
```

### After (Aman)
```php
$users = DB::select('SELECT * FROM users WHERE email = ?', [$request->email]);
```

## 3. Lupa Cek Kepemilikan Data (IDOR)

Celah favorit di aplikasi SaaS atau multi-user: endpoint `/invoices/102` cuma ngecek user sudah login (`auth`), tapi lupa ngecek apakah invoice `102` itu benar-benar milik user yang lagi login.

```php
// Di Controller
public function show(Invoice $invoice)
{
    $this->authorize('view', $invoice);
    return new InvoiceResource($invoice);
}
```

## 4. Endpoint Sensitif Tanpa Rate Limiting

Endpoint login, kirim OTP, sama reset password wajib dikasih batas percobaan biar nggak gampang dihajar *brute force*:

```php
Route::post('/login', [AuthController::class, 'login'])
    ->middleware('throttle:5,1'); // Maks 5 percobaan per menit
```

## 3 Hal Lain yang Sering Kelewat

1. **Kelupaan matiin `APP_DEBUG=true`** di production, karena saat ada error stack trace bisa ngebocorin isi `.env` termasuk credential database.
2. **Upload file tanpa cek MIME type & ekstensi di backend**, jadi jangan cuma ngandelin atribut `accept="..."` di input HTML.
3. **Ngira backend udah aman karena tombolnya di-hide di frontend**, padahal siapa pun tetap bisa nembak API langsung pakai Postman atau `curl`.

## Checklist Cepat Sebelum Deploy

- [ ] `APP_DEBUG=false` dan `APP_ENV=production`.
- [ ] Nggak ada lagi `$request->all()` yang langsung masuk ke `create()` atau `update()`.
- [ ] Semua raw query pakai *parameter binding* (`?`).
- [ ] Endpoint detail, edit, dan hapus sudah dijaga pakai **Policy**.
- [ ] Endpoint login, register, dan OTP sudah pakai `throttle`.
