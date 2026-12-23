---
title: "Making Laravel Fast: Eager Loading, Indexing, and Caching"
description: "Practical steps to speed up Laravel apps in production before paying for bigger servers, from fixing N+1 queries to smart indexing and caching."
date: "2026-12-22"
category: "Laravel"
readTime: "6 min read"
lang: "en"
translationKey: "laravel-optimization"
tags: ["Laravel", "Performance", "Database"]
published: true
---

A Laravel app that feels instant with 50 rows often slows down once production tables cross tens of thousands of records. Most of the time, the bottleneck comes down to **how you query the database**.

## 1. Eliminate N+1 Queries with Eager Loading

An N+1 query is like driving to the grocery store 100 times to buy one item per trip instead of grabbing everything on a single list.

![N+1 Query vs Eager Loading comparison](/img/articles/laravel-n-plus-one.svg)

### Before (101 Queries for 100 Orders)
```php
$orders = Order::all();
foreach ($orders as $order) {
    echo $order->customer->name;
}
```

### After (Just 2 Queries)
```php
$orders = Order::query()
    ->select(['id', 'customer_id', 'total', 'created_at'])
    ->with('customer:id,name')
    ->latest()
    ->paginate(20);
```

> **Tip**: Enable `Model::preventLazyLoading(! app()->isProduction());` in `AppServiceProvider` so N+1 queries fail loudly during development.

## 2. Add Composite Indexes for Frequent Filters

If your query regularly filters by `tenant_id` and `status` sorted by `created_at`, add a composite index:

```php
$table->index(['tenant_id', 'status', 'created_at']);
```

## 3. Cache Read-Heavy Data with `Cache::remember()`

```php
$categories = Cache::remember('catalog.categories', now()->addMinutes(30), function () {
    return Category::query()
        ->select(['id', 'name', 'slug'])
        ->orderBy('name')
        ->get();
});
```

## 4. Offload Heavy Work to Queues

Never make users wait 8 seconds while your request sends emails or generates PDFs. Dispatch a Queue Job so the HTTP response stays fast.

## Quick Optimization Checklist

- [ ] Enable `Model::preventLazyLoading()` in local/staging.
- [ ] Avoid `SELECT *` on wide tables; select only needed columns.
- [ ] Index foreign keys and frequently filtered/sorted columns.
- [ ] Use `paginate()` or `cursor()` for large datasets.
- [ ] Cache expensive reads and queue emails, PDFs, and webhooks.
