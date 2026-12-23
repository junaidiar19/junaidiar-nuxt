---
title: "Maintainable Component & Composable Patterns in Vue 3"
description: "Best practices for separating UI components, reactive composables, and pure utility functions in Vue 3 so your codebase scales cleanly."
date: "2026-12-18"
category: "Vue"
readTime: "5 min read"
lang: "en"
translationKey: "vue-best-practice"
tags: ["Vue", "Best Practice", "TypeScript"]
published: true
---

When adopting Vue 3's Composition API, it's tempting to drop everything into a single `.vue` file: API calls, filter state, form validation, date formatting, and 500 lines of template markup. Eventually, that file becomes tough to read and impossible to reuse.

## A Simple Analogy: UI, Engine, and Pure Tools

![Component, composable, and pure utils separation in Vue 3](/img/articles/vue-composable-pattern.svg)

- **Component (`.vue`)**: Draws UI, accepts typed `props`, emits clear events.
- **Composable (`use*.ts`)**: Holds reactive state (`ref`, `computed`), API calls, and lifecycle hooks.
- **Pure Utils (`.ts`)**: Stateless helper functions (formatting, calculations, validation) that are trivial to unit test.

## Typed Props & Emits

```vue
<script setup lang="ts">
import type { Project } from '~/types/portfolio'

defineProps<{
  project: Project
  selected?: boolean
}>()

const emit = defineEmits<{
  select: [project: Project]
}>()
</script>
```

## `computed` vs `watch`

- Reach for **`computed`** when deriving a value from existing state (e.g. `filteredProjects`).
- Reserve **`watch`** for side effects (saving to `localStorage`, resetting pagination, fetching data on ID change).

## Vue 3 Best Practice Checklist

- [ ] Always type `defineProps` and `defineEmits` with TypeScript.
- [ ] Extract reusable reactive logic into `composables/use*.ts`.
- [ ] Keep formatting and calculation helpers in `utils/*.ts` for easy unit testing.
- [ ] Prefer `computed` over `watch` for derived data.
- [ ] Keep each `.vue` file focused on a single UI responsibility.
