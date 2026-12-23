---
description: Writing style rules for articles and portfolio copywriting using Teaching Mastery Framework (PCK), casual Indonesian/English tone, and visual diagrams.
globs:
  - "content/articles/**/*.md"
  - "app/data/portfolio.ts"
---

# Writing Style Rules (Junaidi Portfolio & Articles)

## 1. Pedagogical Content Knowledge (PCK — Teaching Mastery Framework)
Every technical article must go beyond dry theory and follow PCK principles so readers truly understand and can apply the material:
1. **Hook & Real-World Context**: Start from a relatable problem or mistake that actually happens in production.
2. **Analogy & Mental Model**: Explain abstract technical concepts using simple, everyday analogies before showing code.
3. **Scaffolding (Step-by-Step)**: Progress naturally from *why it matters* → *visual/diagram* → *Before vs After code* → *common pitfalls*.
4. **Visual Support**: Include at least 1 clear diagram/illustration (`![Alt text](/img/articles/...)`) per article to reinforce the mental model.
5. **Actionable Reflection / Checklist**: End every article with a short, practical checklist readers can immediately apply to their codebase.

## 2. Tone & Language
- **Indonesian (`id`)**:
  - Use relaxed, conversational, modern Indonesian (*aku/kita/kamu*, natural flow, not stiff academic or government-formal Indonesian).
  - Keep familiar English technical terms as-is (e.g., *deployment, query, caching, rate limiting, state, composable, payload, best practice*) instead of forcing awkward translations.
- **English (`en`)**:
  - Clear, pragmatic, senior-engineer-to-peer tone — concise, direct, and free of corporate buzzwords.

## 3. Code & Formatting Standards
- Prefer **Before (Problem) vs After (Solution)** code snippets so the contrast is immediately obvious.
- Keep code examples realistic (Laravel 11/12 & Vue 3 / Nuxt style) and concise.
- Use clear `##` and `###` headings so the article Table of Contents (TOC) stays scannable.

## 4. Portfolio Copywriting (`app/data/portfolio.ts`)
- Never repeat tech stack names inside `problem`, `solution`, or `impact` prose (they are already shown in the `stack` badges).
- Focus on the real business/user problem and concrete operational outcome in plain language.
