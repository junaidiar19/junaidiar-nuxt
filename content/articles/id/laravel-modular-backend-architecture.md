---
title: "Modular Backend Architecture in Laravel: Lessons from Production"
description: "Catatan merancang arsitektur Modular Monolith di Laravel supaya codebase tetap rapi dan tim tetap gesit, tanpa harus buru-buru lompat ke microservices."
date: "2026-12-23"
category: "Laravel"
readTime: "8 min read"
lang: "id"
translationKey: "laravel-modular-backend"
tags: ["Laravel", "Architecture", "Backend"]
published: true
---

Kalau kamu pernah pegang *real project* Laravel yang fiturnya terus nambah—entah itu aplikasi SaaS, platform order & billing, atau sistem operasional bisnis—pasti pernah ngerasain momen di mana folder `app/Http/Controllers` dan `app/Models` mulai penuh sesak dan susah dicari.

Biasanya, reaksi pertama banyak tim adalah: *"Udah, pecah aja jadi microservices!"*

Padahal kalau dilihat dari pengalaman di production, langsung lompat ke microservices dengan tim kecil sampai menengah justru sering bikin PR baru: deployment makin ribet, debugging lintas server makan waktu, dan jaga konsistensi transaksi database jauh lebih pusing.

Jalan tengah yang jauh lebih masuk akal dan enak dirawat adalah **Modular Monolith**.

## Satu Aplikasi, Tapi Tiap Modul Punya Batasnya Sendiri

Konsepnya simpel: aplikasi tetap satu repo, satu deployment, dan satu database. Bedanya, kode tidak lagi dicampur berdasarkan jenis file (*Controllers*, *Models*, *Services*), tapi dikelompokkan berdasarkan **domain bisnisnya**—misalnya `CRM`, `Billing`, dan `Operations`.

Aturan mainnya cuma satu: tiap modul ngurusin dapurnya sendiri. Modul `CRM` nggak boleh seenaknya ngubah tabel milik `Billing`. Kalau ada sesuatu yang perlu diketahui modul lain, komunikasinya lewat jalur yang rapi: **Event** atau **Contract/DTO**.

![Arsitektur Modular Monolith di Laravel](/img/articles/laravel-modular-monolith.svg)

## Struktur Folder yang Realistis

Nggak perlu bikin arsitektur yang terlalu ribet dengan belasan layer. Struktur seperti ini sudah cukup banget buat mayoritas proyek:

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

## Pelajaran 1: Jaga Batas Komunikasi Antar Modul

Kesalahan yang paling sering kejadian pas baru mulai pakai struktur modul adalah tetap manggil Model internal modul lain secara langsung di mana-mana.

### Before (Saling Nempel / Tight Coupling)
```php
// Di dalam Modules/CRM/Actions/MarkDealWonAction.php
use App\Modules\Billing\Models\Invoice;

Invoice::create([
    'deal_id' => $deal->id,
    'amount' => $deal->amount,
    'status' => 'draft',
]);
```

Kelihatannya praktis, tapi besok kalau aturan bikin invoice berubah (misalnya wajib ada kode pajak atau format nomor baru), modul `CRM` ikut kena imbasnya.

### After (Dipisah Lewat Domain Event)
```php
// Di Modules/CRM: cukup trigger event waktu deal-nya sudah closing
event(new DealWon(
    tenantId: $deal->tenant_id,
    dealId: $deal->id,
    customerId: $deal->customer_id,
    amount: $deal->amount,
));
```

```php
// Di Modules/Billing: urusan bikin invoice ditangani di rumahnya sendiri
final class CreateDraftInvoiceListener
{
    public function handle(DealWon $event): void
    {
        $this->createInvoice->execute(CreateInvoiceData::fromDeal($event));
    }
}
```

## Pelajaran 2: Taruh Urusan Multi-Tenancy di Shared Kernel

Di aplikasi multi-tenant yang satu database-nya dipakai banyak klien (`tenant_id`), ngandelin `->where('tenant_id', ...)` secara manual di tiap query itu rawan banget lupa.

Lebih aman taruh **Global Scope** dan trait `BelongsToTenant` di `app/Shared/`. Jadi tiap Model di modul mana pun yang pakai trait itu otomatis aman dan data antar-tenant nggak bakal ketukar atau bocor.

## Pelajaran 3: Kapan Baru Masuk Akal Pecah ke Microservice?

Jangan pecah service cuma karena ikut-ikutan tren. Baru pertimbangkan pisah service kalau memang sudah ketemu kondisi seperti ini:
1. Ada satu modul dengan beban CPU/trafik yang beda jauh dari lainnya (misalnya engine render PDF besar atau pemrosesan video).
2. Ada tim terpisah yang memang butuh jadwal rilis sendiri-sendiri.
3. Ada kebutuhan regulasi atau *compliance* yang mewajibkan servernya dipisah secara fisik.

Selama belum sampai titik itu, Modular Monolith kasih kamu kecepatan ngoding ala monolith sekaligus kerapian batas domain ala microservices.

## Tiga Jebakan yang Sering Kejadian

- **Over-engineering sejak hari pertama**: Bikin 15 interface dan repository cuma buat CRUD simpel justru bikin tim jalan di tempat.
- **Side-effect nahan transaksi database**: Listener yang manggil pihak ketiga (kirim email, WhatsApp, generate PDF) sebaiknya jalan pakai `ShouldQueue` atau `afterCommit()`, jangan sampai bikin transaksi utama ikut timeout.
- **Bikin modul "tempat sampah"**: Hindari bikin folder `General` atau `Misc`, karena lama-lama semua kode yang bingung mau ditaruh mana bakal numpuk di situ.

## Intinya

Mulai aja dari 3 sampai 5 domain utama yang paling jelas di aplikasimu. Taruh hal yang benar-benar dipakai bersama di `Shared/`, pisahkan komunikasi lintas modul lewat Event atau Contract, dan jangan buru-buru pecah server sebelum skalanya memang minta.
