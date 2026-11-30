import { fileURLToPath } from "node:url"

const dir = (path: string) => fileURLToPath(new URL(path, import.meta.url))

// The icons as a Nuxt layer: every icon as <d-icon-name> (the plain Vue components in vue/icons), chevrons as
// <d-chevron-*> and the filled carets as <d-caret-*>. Folders are listed by path, since Nuxt resolves this layer from
// the package root. Apps on @dokedu/ui get it through the kit:
//   package.json: "@dokedu/icons": "github:dokedu/icons#v0.3.0"
//   nuxt.config.ts: extends: ["@dokedu/icons/nuxt"]
export default {
  components: [
    { path: dir("../vue/icons"), prefix: "d-icon" },
    { path: dir("./components/d-chevron"), prefix: "d-chevron" },
    { path: dir("./components/d-caret"), prefix: "d-caret" },
  ],
}
