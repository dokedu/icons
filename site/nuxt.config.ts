// The icons site: every icon in this repo to browse, search and copy. A static site on the Dokedu UI kit, which
// brings the icons as d-icon-* through @dokedu/icons/nuxt (pointed at this repo by the workspace override).
export default defineNuxtConfig({
  extends: ["@dokedu/ui/nuxt"],
  compatibilityDate: "2026-11-01",
  devtools: { enabled: false },
  // Its own build folder, so `nuxt prepare` never rewrites files under a running dev server
  $development: { buildDir: ".nuxt-dev" },
  ignore: [".nuxt/**", ".nuxt-dev/**"],
  app: {
    head: {
      title: "Dokedu Icons",
      htmlAttrs: { lang: "en" },
      meta: [
        { name: "description", content: "2,000+ line icons on a 16px grid, drawn in code. Free and open source." },
      ],
      // The Dokedu mark; the SVG switches to white in a dark browser theme
      link: [
        {
          rel: "icon",
          type: "image/svg+xml",
          href: `${process.env.NUXT_APP_BASE_URL || "/"}favicon.svg`,
        },
      ],
    },
  },
  typescript: {
    appTsConfig: {
      // @ts-expect-error TypeScript 7.1 content mappers are not in Nuxt's tsconfig types yet
      contentMappers: [
        {
          package: "@vue/content-mapper",
          extensions: [".vue"],
          options: { target: 3.5, languageFeatures: false, fallthroughAttributes: true },
        },
      ],
    },
  },
})
