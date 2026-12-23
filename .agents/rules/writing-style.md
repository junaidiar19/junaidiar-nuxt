---
description: Writing style rules for articles and portfolio copywriting using Teaching Mastery Framework (PCK), natural casual Indonesian/English tone, and visual diagrams.
globs:
  - "content/articles/**/*.md"
  - "app/data/portfolio.ts"
---

# Writing Style Rules (Junaidi Portfolio & Articles)

## 1. Pedagogical Content Knowledge (PCK — Teaching Mastery Framework)
Every technical article should help readers genuinely understand and apply the topic, **without forcing a rigid, identical template across every post**:
1. **Relatable Opening**: Start from a real problem or mistake developers commonly face in a *real project* (avoid forcing overly specific personal portfolio examples unless writing a dedicated case study).
2. **Clear Mental Model**: Help readers grasp *why* something matters before jumping into code. Use a quick analogy only when it feels natural—don't force an "Analogi Sederhana" heading on every article.
3. **Organic Structure**: Vary the article flow based on the topic (e.g., *engineering notes*, *troubleshooting symptom → fix*, *refactoring walkthrough*, *myth vs reality*, *quick wins*, or *pre-deploy audit checklist*).
4. **Visual Support**: Include at least 1 clear diagram/illustration (`![Alt text](/img/articles/...)`) per article where it clarifies the flow or architecture.
5. **Natural Closing**: End with whatever fits best—a short *"Intinya"*, a *"Rule of thumb"*, *"Kapan perlu & kapan nggak"*, or a checkbox checklist (reserve checklists mainly for audit/deploy topics).

## 2. Tone & Language
- **Indonesian (`id`)**:
  - Write like an Indonesian software engineer sharing notes with fellow devs: relaxed, conversational, natural (*kamu/kita/aku*, *nggak*, *lompat*, *pakai*, *bikin*, *kayak gini*).
  - Avoid stiff academic/formal Indonesian and literal English translations (e.g. avoid *"melompat"*, *"proyek nyata"*, *"di bawah lipatan layar"*, *"fakta bisnis"*, *"memancarkan emits"*, *"kebutuhan kepatuhan keamanan"*).
  - Keep familiar English dev terms naturally mixed in (e.g., *real project, production, deployment, query, caching, rate limiting, state, composable, payload, reactivity, compliance, best practice*).
- **English (`en`)**:
  - Clear, pragmatic, senior-engineer-to-peer tone — concise, direct, and free of corporate buzzwords.

## 3. Anti-AI Patterns to Avoid
When drafting or reviewing prose, watch out specifically for these three habits:
- **Dashes as universal connector**: Don't rely on em-dashes (`—`) to join clauses in every paragraph. Prefer commas, periods, or parentheses; save dashes for rare moments where a pause really helps.
- **Not-X-but-Y contrasts**: Avoid staged *"bukan X, tapi Y"* / *"not just X, but Y"* phrasing when the negative half adds nothing. State the point directly, and only keep a contrast when both halves genuinely inform the reader.
- **Forced triads**: Don't force every list or set of examples into groups of three (*A, B, and C*). Use 1, 2, or 4 examples naturally depending on what actually fits.

## 4. Code & Formatting Standards
- Use **Before vs After** code snippets where contrast helps, or step-by-step code walkthroughs where appropriate.
- Keep code examples realistic (Laravel 11/12 & Vue 3 / Nuxt style) and concise.
- Use clear `##` and `###` headings so the article Table of Contents (TOC) stays scannable.

## 5. Portfolio Copywriting (`app/data/portfolio.ts`)
- Never repeat tech stack names inside `problem`, `solution`, or `impact` prose (they are already shown in the `stack` badges).
- Focus on the real business/user problem and concrete operational outcome in plain language.
