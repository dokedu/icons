# Dokedu Icons

2,000+ line icons on a 16px grid with a 1.25 stroke, drawn in code.

## Use

```sh
pnpm add @dokedu/icons
```

**Vue** (any Vue 3 app with a .vue build step, like Vite):

```vue
<script setup>
import { DIconSearch } from "@dokedu/icons/vue"
</script>

<template><DIconSearch class="size-4" /></template>
```

**React**:

```tsx
import { DIconSearch } from "@dokedu/icons/react"

export const Search = () => <DIconSearch className="size-4" />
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
- Names follow Lucide's object-modifier style (`folder-plus`, `user-circle-check`). In Vue and React they're `DIcon` + the
  name in PascalCase (`DIconFolderPlus`), the same name as the Nuxt tag.
- One package, one entry per platform (`/vue`, `/react`, `/nuxt`, `/svg`). New platforms are added as new entries, so
  existing imports never change.

## Work on the set

- `src/`: the engine (`engine.ts`, `kit.ts`), one file per topic, `rules.md` for how icons are drawn, plus
  `categories.ts` (groups) and `keywords.ts` (search words).
- `mise run icon` writes `vue/`, `react/`, `nuxt/components/`, `svg/` and `data/` (manifest and SVGs for a gallery). Never
  edit those by hand.
- `mise run icon:check` checks the rules that can be measured. Keep it at 0 errors.
- `site/` is the icons site, built on the Dokedu UI kit from this repo's icons. `mise run site:dev` runs it on
  localhost:3300, `mise run site:build` writes static files to `site/.output/public`.
- Atlasflow project `dokedu-icons` builds the root `Dockerfile` from `main`. It serves the static site under
  `/icons/` on port 3000. `dokedu/website` proxies `https://dokedu.com/icons/` to its stable Atlasflow domain.
- Versions stay on 0.x, never 1.0: a breaking change (renamed or removed icon) bumps the minor, everything else the
  patch. `scripts/check-version.ts` blocks any other version from being published.
- To release, bump `version` in `package.json`, commit, then `gh release create v0.x.y`. The
  [publish workflow](.github/workflows/publish.yml) checks the version and the generated files, then publishes to npm
  with trusted publishing (OIDC, no stored tokens) and provenance. Generated files are committed and there's no build
  step. `scripts/check-pack.ts` fails the publish unless the tarball holds exactly the git-tracked files listed in
  `package.json` `files`, so nothing untracked or hidden (`.env`, `.npmrc`) can be published.

## License

MIT, see [LICENSE](LICENSE).
