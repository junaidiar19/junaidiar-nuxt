---
title: "Modular Backend Architecture in Laravel: Lessons from Production"
description: "Pelajaran nyata merancang arsitektur Modular Monolith di Laravel untuk sistem ERP, LMS, dan after-sales agar tim cepat bergerak tanpa harus buru-buru ke microservices."
date: "2026-12-23"
category: "Laravel"
readTime: "9 min read"
lang: "id"
translationKey: "laravel-modular-backend"
tags: ["Laravel", "Architecture", "Backend"]
published: true
---

Kalau kamu pernah membangun sistem bisnis yang terus bertambah fitur—seperti **ERP multi-perusahaan**, **LMS kampus**, atau **portal after-sales**—pasti pernah merasakan momen di mana folder `app/Http/Controllers` dan `app/Models` berubah menjadi labirin raksasa.

Biasanya reaksi pertama banyak tim adalah: *"Yuk pecah jadi microservices!"*

Padahal dari pengalaman nyata di production, langsung melompat ke microservices dengan tim kecil-menengah justru sering menambah beban baru: deployment makin rumit, debugging lintas server makan waktu, dan konsistensi transaksi database jadi jauh lebih sulit.

Jalan tengah yang paling sehat dan terbukti efektif di banyak proyekku adalah **Modular Monolith**.

## Analogi Sederhana: Mal dengan Tenant yang Jelas

Bayangkan aplikasi kita seperti satu gedung mal besar (**monolith** — satu server, satu deployment, satu database):
- Setiap **modul** (CRM, Billing, Operations) itu seperti toko dengan pintu masuk, kasir, dan aturan internal sendiri.
- Toko **CRM** tidak boleh sembarangan masuk ke gudang toko **Billing** untuk mengubah stok barang.
- Kalau ada kesepakatan baru, mereka berkomunikasi lewat jalur resmi (**Event** atau **Public Contract/DTO**).

![Arsitektur Modular Monolith di Laravel](/img/articles/laravel-modular-monolith.svg)

## Struktur Folder yang Realistis di Production

Kita tidak perlu arsitektur yang terlalu ribet. Cukup kelompokkan kode berdasarkan **domain bisnis**, bukan sekadar jenis file:

```text
app/
├── Shared/                # Shared kernel (Tenancy, Base DTO, Helpers)
└── Modules/
    ├── CRM/
    │   ├── Actions/
    │   ├── Events/
    │   ├── Http/
    │   └── Models/
    ├── Billing/
    │   ├── Actions/
    │   ├── Contracts/     # Interface publik untuk modul lain
    │   ├── Listeners/
    │   └── Models/
    └── Operations/
        ├── Actions/
        └── Jobs/
```

## Pelajaran 1: Pisahkan Batas Komunikasi Antar Modul

Kesalahan paling sering saat mulai memakai struktur modul adalah tetap memanggil Model internal modul lain secara langsung di mana-mana.

### Before (Coupling Erat Antar Modul)
```php
// Di dalam Modules/CRM/Actions/MarkDealWonAction.php
use App\Modules\Billing\Models\Invoice;

Invoice::create([
    'deal_id' => $deal->id,
    'amount' => $deal->amount,
    'status' => 'draft',
]);
```

Kalau besok aturan pembuatan invoice berubah (misalnya wajib ada kode pajak), modul `CRM` ikut rusak.

### After (Longgar Lewat Domain Event)
```php
// Di Modules/CRM: cukup umumkan fakta bisnis yang terjadi
event(new DealWon(
    tenantId: $deal->tenant_id,
    dealId: $deal->id,
    customerId: $deal->customer_id,
    amount: $deal->amount,
));
```

```php
// Di Modules/Billing: Listener menangani urusan invoice sendiri
final class CreateDraftInvoiceListener
{
    public function handle(DealWon $event): void
    {
        $this->createInvoice->execute(CreateInvoiceData::fromDeal($event));
    }
}
```

## Pelajaran 2: Jaga Isolasi Data (Multi-Tenancy) di Shared Kernel

Di sistem seperti **Spinotek ERP**, satu database melayani banyak unit perusahaan (`tenant_id`). Mengandalkan `->where('tenant_id', ...)` secara manual di setiap query itu sangat rawan lupa.

Solusinya: tempatkan **Global Scope** dan trait `BelongsToTenant` di `app/Shared/` sehingga setiap modul yang memakainya otomatis aman dari kebocoran data lintas perusahaan.

## Pelajaran 3: Kapan Modul Baru Harus Dipecah ke Microservice?

Jangan memecah modul hanya karena tren. Pertimbangkan pemisahan service **hanya jika**:
1. Salah satu modul punya beban trafik/CPU yang sangat berbeda (misalnya engine export PDF atau streaming video).
2. Ada tim terpisah yang benar-benar butuh siklus rilis independen.
3. Sudah ada kebutuhan kepatuhan keamanan yang mengharuskan isolasi fisik server.

Selama belum memenuhi syarat di atas, Modular Monolith memberi kita **kecepatan development monolith** sekaligus **kerapian batas domain microservices**.

## Common Pitfalls dari Pengalaman Nyata

1. **Over-engineering di hari pertama**: Membuat 15 layer interface untuk CRUD sederhana justru memperlambat tim.
2. **Database transaction lintas event**: Pastikan listener yang bersifat *side-effect* (seperti kirim email/WA) berjalan `ShouldQueue` atau `afterCommit()`, bukan menahan transaksi database utama.
3. **Nama folder generik**: Hindari membuat modul bernama `General` atau `Misc` karena lambat laun akan jadi tempat sampah semua kode baru.

## Checklist Memulai Modular Backend di Laravel

- [ ] Identifikasi 3–5 domain bisnis utama (misal `CRM`, `Billing`, `Operations`).
- [ ] Pastikan `Shared/` hanya berisi hal yang benar-benar lintas domain (auth/tenancy/base helper).
- [ ] Gunakan **Domain Event** atau **Contract + DTO** untuk komunikasi lintas modul.
- [ ] Jalankan listener eksternal (email, WhatsApp, PDF) secara *async* setelah database `commit`.
- [ ] Evaluasi ulang arsitektur seiring pertumbuhan tim—pecah jadi service terpisah hanya saat benar-benar perlu.
