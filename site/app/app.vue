<script setup lang="ts">
// The site's shell: the wordmark, a link to the repo and the theme switch, then the page. The window scrolls.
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
</script>

<template>
  <!-- Clips sideways at the window: the header's construction runs past the column, and on narrow windows past the edge -->
  <div class="min-h-dvh overflow-x-clip bg-layer-0">
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-layer-2 focus:p-3"
      >Skip to content</a
    >
    <header class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
      <NuxtLink to="/" aria-label="Dokedu Icons" class="flex shrink-0 items-center gap-2 text-neutral-strong">
        <site-logo />
        <span class="rounded-md bg-tint px-1.5 py-0.5 text-xs text-neutral-subtle">Icons</span>
      </NuxtLink>
      <div class="flex items-center gap-2">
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
    </header>
    <main id="main" class="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
      <NuxtPage />
    </main>
  </div>
</template>
