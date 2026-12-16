<script setup lang="ts">
// The site's shell, in the Dokedu website's ruled style: a centered column with rules on its sides, the header inside
// it, the page, then a footer. The window scrolls.
import { DIconMonitor, DIconMoon, DIconSun } from "#components"

const theme = useTheme()
const themes = [
  { value: "auto", label: "Auto", icon: DIconMonitor },
  { value: "light", label: "Light", icon: DIconSun },
  { value: "dark", label: "Dark", icon: DIconMoon },
] as const
function setTheme(value: string) {
  if (value === "auto" || value === "light" || value === "dark") theme.value = value
}

const year = new Date().getFullYear()
// Same columns as the dokedu.com footer; the site is English only, so the language column becomes the open source links
const footer = [
  {
    title: "Products",
    links: [
      { label: "Atlasflow", href: "https://atlasflow.com" },
      { label: "Klarbook", href: "https://klarbook.com" },
      { label: "Momentso", href: "https://momentso.com" },
      { label: "Zeitword", href: "https://zeitword.com" },
      { label: "Workbox", href: "https://workbox.sh" },
    ],
  },
  { title: "Company", links: [{ label: "Contact", href: "mailto:support@dokedu.com" }] },
  {
    title: "Legal",
    links: [
      { label: "Imprint", href: "https://dokedu.com/imprint" },
      { label: "Privacy", href: "https://dokedu.com/privacy" },
      { label: "Terms (German)", href: "https://dokedu.com/de/agb" },
    ],
  },
  {
    title: "Open source",
    links: [
      { label: "Icons on GitHub", href: "https://github.com/dokedu/icons" },
      { label: "Icons on npm", href: "https://www.npmjs.com/package/@dokedu/icons" },
      { label: "Dokedu UI", href: "https://dokedu.com/ui" },
    ],
  },
]
</script>

<template>
  <!-- Clips sideways at the window: the header's construction and the full-width search band run past the column -->
  <div class="flex min-h-dvh flex-col overflow-x-clip bg-layer-0">
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-layer-2 focus:p-3"
      >Skip to content</a
    >
    <header class="h-14 border-b border-neutral-subtle bg-layer-0 md:h-16 lg:border-b-0 lg:px-16">
      <div
        class="mx-auto flex h-full max-w-screen-xl items-center gap-3 border-neutral-subtle px-6 lg:border-x lg:px-10"
      >
        <!-- "Icons" on the wordmark's baseline: an svg sits on its bottom edge, and the letters end 1px above it -->
        <NuxtLink to="/" aria-label="Dokedu Icons" class="flex shrink-0 items-baseline gap-2.5 text-neutral-strong">
          <site-logo />
          <span class="h-4 w-px self-center bg-(--border-color-neutral)" aria-hidden="true" />
          <span class="relative -top-px text-base/none font-medium tracking-tight text-neutral-subtle">Icons</span>
        </NuxtLink>
        <div class="ml-auto flex items-center gap-2">
          <d-button
            variant="ghost"
            to="https://github.com/dokedu/icons"
            v-bind="{ target: '_blank', rel: 'noopener noreferrer' }"
          >
            <template #leading><site-github-mark /></template>
            GitHub
          </d-button>
          <d-segmented :model-value="theme" aria-label="Color theme" @update:model-value="setTheme">
            <d-segmented-item v-for="mode in themes" :key="mode.value" :value="mode.value" :aria-label="mode.label">
              <template #leading><component :is="mode.icon" /></template>
            </d-segmented-item>
          </d-segmented>
        </div>
      </div>
    </header>

    <div class="flex flex-1 flex-col lg:px-16">
      <div class="mx-auto flex w-full max-w-screen-xl flex-1 flex-col border-neutral-subtle lg:border-x">
        <main id="main" class="flex-1">
          <NuxtPage />
        </main>

        <footer class="border-t border-neutral-subtle px-6 pt-12 pb-24 text-sm lg:px-10">
          <div class="grid gap-10 md:grid-cols-[1fr_2fr]">
            <a href="https://dokedu.com" aria-label="Dokedu" class="self-start text-neutral-strong"><site-logo /></a>
            <nav aria-label="Footer navigation" class="grid grid-cols-2 gap-8 sm:grid-cols-4">
              <div v-for="group in footer" :key="group.title">
                <h2 class="font-medium text-neutral-weak">{{ group.title }}</h2>
                <ul class="mt-3 flex flex-col gap-2">
                  <li v-for="item in group.links" :key="item.href">
                    <a
                      :href="item.href"
                      class="text-neutral-subtle transition-colors duration-150 hover:text-neutral-strong"
                      >{{ item.label }}</a
                    >
                  </li>
                </ul>
              </div>
            </nav>
          </div>
          <p class="mt-16 text-neutral-weak">© {{ year }} Dokedu UG (haftungsbeschränkt)</p>
        </footer>
      </div>
    </div>
  </div>
</template>
