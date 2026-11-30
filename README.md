# Dokedu Icons

2,000+ line icons on a 16px grid with a 1.25 stroke, drawn in code. Use them as React or Vue components, through a
Nuxt layer, or as plain SVGs.

## Use

```jsonc
// package.json
"@dokedu/icons": "github:dokedu/icons#v0.2.3"
```

**Vue** (any Vue 3 app with a .vue build step, like Vite):

```vue
<script setup>
import { IconSearch } from "@dokedu/icons/vue"
</script>

<template><IconSearch class="size-4" /></template>
```

**React**:

```tsx
import { IconSearch } from "@dokedu/icons/react"

;<IconSearch className="size-4" />
```

**Nuxt** (apps on `@dokedu/ui` get this through the kit):

```ts
// nuxt.config.ts
export default defineNuxtConfig({ extends: ["@dokedu/icons/nuxt"] })
```

```vue
<d-icon-search class="size-4" />
```

**SVG**: `@dokedu/icons/svg/search.svg`.

- Icons draw with `currentColor` at 16px. In Nuxt, chevrons and carets are `<d-chevron-*>` and `<d-caret-*>`.
- Names follow Lucide's object-modifier style (`folder-plus`, `user-circle-check`). In Vue and React they're `Icon` + the
  name in PascalCase (`IconFolderPlus`).
- One package, one entry per platform (`/vue`, `/react`, `/nuxt`, `/svg`). New platforms are added as new entries, so
  existing imports never change.

## Work on the set

- `src/`: the engine (`engine.ts`, `kit.ts`), one file per topic, `rules.md` for how icons are drawn, plus
  `categories.ts` (groups) and `keywords.ts` (search words).
- `mise run icon` writes `vue/`, `react/`, `nuxt/components/`, `svg/` and `data/` (manifest and SVGs for a gallery). Never
  edit those by hand.
- `mise run icon:check` checks the rules that can be measured. Keep it at 0 errors.
- Every version is a GitHub Release (`gh release create v0.2.3`), installed by its tag. Versions stay on 0.x, never 1.0: a breaking change (renamed or removed icon) bumps
  the minor, everything else the patch. Generated files are committed, since git installs don't run a build.

## License

MIT, see [LICENSE](LICENSE).
