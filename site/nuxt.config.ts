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
        // Link previews: the site is served at dokedu.com/icons through the website's proxy, and crawlers need
        // absolute image URLs, so these point at the public address (og.png lives in public/)
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: "Dokedu" },
        { property: "og:title", content: "Dokedu Icons" },
        { property: "og:description", content: "Line icons on a 16px grid, drawn in code." },
        { property: "og:url", content: "https://dokedu.com/icons" },
        { property: "og:image", content: "https://dokedu.com/icons/og.png" },
        { property: "og:image:width", content: "2400" },
        { property: "og:image:height", content: "1260" },
        { property: "og:image:type", content: "image/png" },
        { property: "og:image:alt", content: "Dokedu Icons: line icons on a 16px grid, drawn in code." },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: "https://dokedu.com/icons/og.png" },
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
