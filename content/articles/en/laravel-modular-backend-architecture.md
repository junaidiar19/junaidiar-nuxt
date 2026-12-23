---
title: "Modular Backend Architecture in Laravel: Lessons from Production"
description: "Real-world lessons from building Modular Monolith Laravel backends for growing SaaS and business apps without jumping prematurely into microservices."
date: "2026-12-23"
category: "Laravel"
readTime: "9 min read"
lang: "en"
translationKey: "laravel-modular-backend"
tags: ["Laravel", "Architecture", "Backend"]
published: true
---

If you've ever maintained a growing Laravel app, whether it's a **multi-tenant SaaS** or an **internal operations system**, you know the exact moment when `app/Http/Controllers` and `app/Models` turn into a giant maze.

Many teams immediately think: *"Let's split this into microservices!"*

In production reality, jumping straight to microservices with a small or mid-sized team usually creates harder problems: complex deployments and painful cross-service debugging.

The pragmatic middle ground that has consistently worked well in production is a **Modular Monolith**.

## One App, Clear Module Boundaries

Your app stays in one repository and one deployment. Instead of grouping everything by file type, you organize code around business domains (`CRM`, `Billing`, `Operations`):
- Each **module** owns its own actions, models, and internal rules.
- `CRM` shouldn't reach into `Billing`'s tables and mutate them directly.
- Cross-module communication goes through **Domain Events** or **Public Contracts/DTOs**.

![Modular Monolith Architecture in Laravel](/img/articles/laravel-modular-monolith.svg)

## A Practical Folder Structure

You don't need 15 abstraction layers. Simply group code by **business domain**:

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
    │   ├── Contracts/     # Public interface for other modules
    │   ├── Listeners/
    │   └── Models/
    └── Operations/
        ├── Actions/
        └── Jobs/
```

## Lesson 1: Protect Module Boundaries

### Before (Tight Coupling)
```php
// Inside Modules/CRM/Actions/MarkDealWonAction.php
use App\Modules\Billing\Models\Invoice;

Invoice::create([
    'deal_id' => $deal->id,
    'amount' => $deal->amount,
    'status' => 'draft',
]);
```

### After (Decoupled via Domain Event)
```php
// In Modules/CRM: announce the business fact
event(new DealWon(
    tenantId: $deal->tenant_id,
    dealId: $deal->id,
    customerId: $deal->customer_id,
    amount: $deal->amount,
));
```

```php
// In Modules/Billing: handle invoice creation inside its own boundary
final class CreateDraftInvoiceListener
{
    public function handle(DealWon $event): void
    {
        $this->createInvoice->execute(CreateInvoiceData::fromDeal($event));
    }
}
```

## Lesson 2: Centralize Multi-Tenancy in Shared Kernel

In multi-tenant SaaS apps, one database serves multiple organizations (`tenant_id`). Relying on manual `->where('tenant_id', ...)` everywhere is an accident waiting to happen. Place a **Global Scope** and `BelongsToTenant` trait inside `app/Shared/` so every module stays isolated automatically.

## Lesson 3: When Should You Actually Split a Service?

Only extract a module into a separate service when:
1. It has radically different CPU/memory or scaling characteristics (e.g. PDF rendering or video processing).
2. A separate team truly needs an independent release lifecycle.
3. Compliance requires physical server isolation.

## Common Pitfalls

1. **Over-engineering on day one**: Avoid deep interface hierarchies for simple CRUD.
2. **Blocking transactions with side effects**: Queue external listeners (such as sending emails or generating PDFs) using `ShouldQueue` or `afterCommit()`.
3. **Catch-all module names**: Avoid creating a `General` or `Misc` module, because it quickly becomes a dumping ground.

## Modular Backend Checklist

- [ ] Identify 3–5 clear business domains (`CRM`, `Billing`, `Operations`).
- [ ] Keep `Shared/` strictly for cross-cutting concerns (auth, tenancy, helpers).
- [ ] Communicate across modules via **Events** or **Contracts + DTOs**.
- [ ] Run external side effects asynchronously after database `commit`.
- [ ] Revisit extraction only when scale, team autonomy, or compliance truly demands it.
