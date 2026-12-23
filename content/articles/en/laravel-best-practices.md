---
title: "Keeping Laravel Code Clean as Your Project Grows"
description: "Best practices for taming bloated controllers with FormRequests, Action classes, DB transactions, and API Resources."
date: "2026-12-21"
category: "Laravel"
readTime: "5 min read"
lang: "en"
translationKey: "laravel-best-practice"
tags: ["Laravel", "Best Practice", "Clean Code"]
published: true
---

Early in a project, putting validation, business logic, and JSON formatting straight into a Controller feels fast. Six months later, that 300-line controller method feels like defusing a bomb on every small change.

## A Simple Analogy: A Well-Run Kitchen

- **FormRequest** is the cashier checking that the order is complete and valid.
- **Controller** is the manager passing the ticket to the kitchen.
- **Action / Service** is the chef executing the business logic.
- **API Resource** is the plating that keeps every response consistent.

![Clean Laravel layering diagram](/img/articles/laravel-clean-architecture.svg)

## Before: Fat Controller

```php
public function store(Request $request)
{
    $request->validate(['items' => 'required|array']);
    // 80 lines calculating discounts, checking stock, creating invoices...
    return response()->json(['data' => $order]);
}
```

## After: Skinny Controller + Action Class

```php
public function store(StoreOrderRequest $request, CreateOrderAction $action)
{
    $order = $action->execute($request->user(), $request->validated());
    return new OrderResource($order);
}
```

```php
final class CreateOrderAction
{
    public function execute(User $user, array $data): Order
    {
        return DB::transaction(function () use ($user, $data) {
            return $user->orders()->create($data);
        });
    }
}
```

## Laravel Best Practice Checklist

- [ ] Move validation and basic request authorization into `FormRequest`.
- [ ] Wrap multi-table writes in `DB::transaction()`.
- [ ] Extract reusable business logic into focused `Action` or `Service` classes.
- [ ] Return `API Resource` classes to keep response contracts predictable.
- [ ] Name classes after business intent (`ApproveQuotationAction`, not `Helper::process()`).
