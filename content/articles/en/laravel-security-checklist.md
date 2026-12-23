---
title: "7 Laravel Security Pitfalls That Sneak Into Production"
description: "A practical guide to closing the most common Laravel security gaps—mass assignment, raw SQL injection, IDOR, and rate limiting."
date: "2026-12-23"
category: "Laravel"
readTime: "6 min read"
lang: "en"
translationKey: "laravel-security"
tags: ["Laravel", "Security", "Backend"]
published: true
---

Have you ever assumed a Laravel app was safe simply because it uses Eloquent and Blade, only to discover a regular user could promote themselves to `admin` or open another customer's invoice by changing an ID in the URL?

Relax—it happens all the time in real projects. The good news is that most of these gaps are easy to close once you think in security layers.

## A Simple Analogy: Building Security

Think of your app like an office building:
- **Rate Limiter** is the front-gate guard stopping someone from knocking 100 times a second.
- **Auth & CSRF** is the employee badge verifying identity and request origin.
- **Policy / Gate** is the door lock for each room—having a building badge doesn't mean you can walk into someone else's office.
- **FormRequest Validation** is the bag check before anyone enters.

![Laravel defense-in-depth request lifecycle](/img/articles/laravel-security-layers.svg)

## 1. Overly Permissive Mass Assignment

### Before (Risky)
```php
// A user can inject role=admin or balance=999999!
User::create($request->all());
```

### After (Safe)
```php
$user = User::create($request->validated());
```

Always declare `$fillable` explicitly on your Models and avoid `$guarded = []` on endpoints that receive raw request input.

## 2. Raw SQL Injection

Eloquent uses prepared statements by default, but the moment you interpolate strings inside `whereRaw` or `DB::select`, you re-open SQL injection.

### Before (Risky)
```php
$users = DB::select("SELECT * FROM users WHERE email = '{$request->email}'");
```

### After (Safe)
```php
$users = DB::select('SELECT * FROM users WHERE email = ?', [$request->email]);
```

## 3. Missing Ownership Checks (IDOR)

A classic SaaS bug: `/invoices/102` checks `auth`, but never checks whether invoice `102` actually belongs to the signed-in user.

```php
public function show(Invoice $invoice)
{
    $this->authorize('view', $invoice);
    return new InvoiceResource($invoice);
}
```

## 4. Rate Limiting Sensitive Endpoints

Protect login, OTP, and password reset endpoints from brute-force attacks:

```php
Route::post('/login', [AuthController::class, 'login'])
    ->middleware('throttle:5,1');
```

## Common Pitfalls

1. Leaving `APP_DEBUG=true` in production (stack traces can leak `.env` secrets).
2. Accepting file uploads without verifying MIME type and extension on the server.
3. Hiding a button in Vue and assuming the backend API is protected.

## Pre-Deploy Security Checklist

- [ ] `APP_DEBUG=false` and `APP_ENV=production`.
- [ ] Zero `$request->all()` passed straight into `create()` or `update()`.
- [ ] All raw SQL queries use parameter bindings (`?`).
- [ ] Every detail/edit/delete endpoint enforces a **Policy**.
- [ ] Login, registration, and OTP routes are throttled.
