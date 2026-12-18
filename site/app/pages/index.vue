<script setup lang="ts">
import { categories, type Category } from "@dokedu/icons/categories"
import { iconManifest } from "@dokedu/icons/manifest"
import { version } from "@dokedu/icons/package.json"
import type { Component } from "vue"

import { DIconCheck, DIconCopy } from "#components"

// The header's construction drawing reads the icon's real SVG
import heroSvg from "../../../svg/badge-check.svg?raw"

// The install line in the header, with a short "copied" state
const install = "npm install @dokedu/icons"
const { copy, copied } = useClipboard({ copiedDuring: 1500 })

// Thousands of icons: a tile stays an empty box of fixed size until it comes within a screen of the viewport, then renders for good. Icon modules preload a few rows further ahead, so a fast scroll finds them ready.
const iconLoaders = import.meta.glob<Component>("../../../vue/icons/*.vue", {
  import: "default",
})
const chevrons = import.meta.glob<Component>("../../../nuxt/components/d-chevron/*.vue", {
  import: "default",
  eager: true,
})
const carets = import.meta.glob<Component>("../../../nuxt/components/d-caret/*.vue", {
  import: "default",
  eager: true,
})

type Icon = {
  tag: string
  name: string
  icon: Component
  category: Category
  aliases: string[]
  keywords: string[]
  search: string
  preload?: () => Promise<Component>
}
const fileName = (path: string) => path.split("/").at(-1)!.slice(0, -4)
const prefixed = (prefix: string, modules: Record<string, Component>) =>
  Object.fromEntries(Object.entries(modules).map(([path, icon]) => [`${prefix}-${fileName(path)}`, icon]))

// Each tag's name, group, aliases and search keywords, written by mise run icon
const manifest = new Map(iconManifest.map((entry) => [entry.tag, entry]))
const details = (tag: string) => {
  const entry = manifest.get(tag)
  const aliases = entry?.aliases ?? []
  return {
    name: entry?.name ?? tag.replace(/^d-icon-/, ""),
    category: entry?.category ?? "Interface",
    aliases,
    keywords: (entry?.keywords ?? []).map(searchForm),
    search: [tag, ...aliases].join(" "),
  }
}

function lazyIcon(tag: string, load: () => Promise<Component>): Icon {
  let module: Promise<Component> | undefined
  let component: Component | undefined
  const preload = () => (module ??= load())
  return {
    tag,
    ...details(tag),
    preload,
    get icon() {
      return (component ??= markRaw(defineAsyncComponent(preload)))
    },
  }
}

const icons: Icon[] = [
  // vue/icons holds every icon; chevrons and filled carets show once, as their d-chevron-*, d-caret-* tags
  ...Object.entries(iconLoaders)
    .filter(([path]) => manifest.has(`d-icon-${fileName(path)}`))
    .map(([path, load]) => lazyIcon(`d-icon-${fileName(path)}`, load)),
  ...Object.entries({ ...prefixed("d-chevron", chevrons), ...prefixed("d-caret", carets) }).map(([tag, icon]) => ({
    tag,
    ...details(tag),
    icon: markRaw(icon),
  })),
]
  // In page order: by group, then by name, so the flat list's positions match the tiles for preloading
  .sort((a, b) => categories.indexOf(a.category) - categories.indexOf(b.category) || compareIconNames(a.tag, b.tag))

const count = icons.length.toLocaleString("en")

// Every SVG in one zip, named like the icons; built on click from data/svg/, one module per group
const svgGroups = import.meta.glob<Record<string, string>>("../../../data/svg/*.ts", { import: "default" })
const zipping = ref(false)
async function downloadAll() {
  zipping.value = true
  try {
    const svgs = Object.assign({}, ...(await Promise.all(Object.values(svgGroups).map((load) => load()))))
    const files = icons
      .filter((icon) => svgs[icon.tag])
      .map((icon) => ({ name: `${icon.name}.svg`, content: svgs[icon.tag] }))
    const link = document.createElement("a")
    link.href = URL.createObjectURL(zip(files))
    link.download = `dokedu-icons-${version}.zip`
    link.click()
    URL.revokeObjectURL(link.href)
  } finally {
    zipping.value = false
  }
}

const query = ref("")
const searching = computed(() => query.value.trim().length > 0)

const filtered = computed(() => {
  const search = searchForm(query.value)
  if (!search) return icons
  return icons
    .map((icon) => ({ icon, score: iconRank(icon, search) }))
    .filter((match): match is { icon: Icon; score: number } => match.score !== undefined)
    .sort(
      (a, b) => a.score - b.score || a.icon.tag.length - b.icon.tag.length || compareIconNames(a.icon.tag, b.icon.tag),
    )
    .map((match) => match.icon)
})
// One section per group; a search shows one ranked list instead, so the best match comes first. The group filter
// narrows both to one group.
const group = ref<Category | "all">("all")
const groups = [
  { value: "all" as const, label: "All groups" },
  ...categories.map((category) => ({ value: category, label: category })),
]
const inGroup = (icon: Icon) => group.value === "all" || icon.category === group.value
const shown = computed(() => filtered.value.filter(inGroup))
const sections = computed(() =>
  searching.value
    ? [{ title: "Results", id: "results", icons: shown.value }]
    : categories
        .map((title) => ({
          title,
          id: sectionAnchor(title),
          icons: shown.value.filter((icon) => icon.category === title),
        }))
        .filter((section) => section.icons.length),
)

// The search band, whose bounds center the details panel
const bar = useTemplateRef("bar")

// The first screen renders on the server; after that one observer adds tiles as they near the viewport
const firstScreen = 200
const rendered = shallowRef(new Set(icons.slice(0, firstScreen).map((icon) => icon.tag)))
const positions = computed(() => new Map(shown.value.map((icon, index) => [icon.tag, index])))
const preloadAhead = 400
const grid = useTemplateRef("grid")
// Every tile across the sections, for the observer
const tiles = () => grid.value?.querySelectorAll<HTMLElement>("[data-tag]") ?? []
let observer: IntersectionObserver | undefined

function observeTiles() {
  if (!observer || !grid.value) return
  observer.disconnect()
  for (const tile of tiles()) {
    if (!rendered.value.has(tile.dataset.tag!)) observer.observe(tile)
  }
}

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      const next = new Set(rendered.value)
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const tag = (entry.target as HTMLElement).dataset.tag!
        next.add(tag)
        observer?.unobserve(entry.target)
        const index = positions.value.get(tag) ?? 0
        for (const icon of shown.value.slice(Math.max(0, index - preloadAhead), index + preloadAhead)) {
          void icon.preload?.()
        }
      }
      if (next.size !== rendered.value.size) rendered.value = next
    },
    { rootMargin: "100% 0px" },
  )
  observeTiles()
})
onBeforeUnmount(() => observer?.disconnect())
// A new search starts from its first screen, so clearing it doesn't remount every tile scrolled past before
watch(shown, (list) => {
  tooltipOpen.value = false
  rendered.value = new Set(list.slice(0, firstScreen).map((icon) => icon.tag))
})
watch(shown, observeTiles, { flush: "post" })

// One tooltip for the whole grid follows the hovered or focused tile
const tooltipTarget = shallowRef<HTMLElement>()
const tooltipOpen = ref(false)
const { start: openSoon, stop: cancelOpen } = useTimeoutFn(() => (tooltipOpen.value = true), 300, {
  immediate: false,
})
const tileOf = (event: Event) => (event.target as HTMLElement).closest<HTMLElement>("[data-tag]") ?? undefined

function hover(event: PointerEvent) {
  const tile = tileOf(event)
  if (!tile?.querySelector("button")) return
  tooltipTarget.value = tile
  if (!tooltipOpen.value) openSoon()
}
function focus(event: FocusEvent) {
  const tile = tileOf(event)
  if (!tile) return
  cancelOpen()
  tooltipTarget.value = tile
  tooltipOpen.value = true
}
// Clicking a tile selects it and opens the copy bar; the same tile again, Esc or the bar's close button closes it.
// ?icon=<name> opens the page with that icon selected.
const route = useRoute()
const selected = shallowRef<Icon | undefined>(icons.find((icon) => icon.name === route.query.icon))
const copyBar = useTemplateRef("copyBar")
// The panel floats centered over the content column, which the sticky search bar spans
const column = useElementBounding(bar)
const panelStyle = computed(() =>
  column.width.value ? { left: `${column.left.value + column.width.value / 2}px` } : { visibility: "hidden" as const },
)
const select = (icon: Icon) => (selected.value = selected.value === icon ? undefined : icon)
onKeyStroke("Escape", () => (selected.value = undefined))

// ← and → step the selection through the icons in view, unless the search has focus
function step(by: number, event: KeyboardEvent) {
  if (!selected.value || (event.target as HTMLElement).closest("input")) return
  const index = shown.value.indexOf(selected.value)
  const next = shown.value[index + by]
  if (!next) return
  event.preventDefault()
  selected.value = next
  rendered.value = new Set(rendered.value).add(next.tag)
  nextTick(() => {
    const tile = grid.value?.querySelector<HTMLElement>(`[data-tag="${next.tag}"]`)
    tile?.scrollIntoView({ block: "nearest" })
    tile?.querySelector("button")?.focus({ preventScroll: true })
  })
}
onKeyStroke("ArrowLeft", (event) => step(-1, event))
onKeyStroke("ArrowRight", (event) => step(1, event))

function close(event?: FocusEvent) {
  if (event?.relatedTarget instanceof Node && grid.value?.contains(event.relatedTarget)) return
  cancelOpen()
  tooltipOpen.value = false
}
</script>

<template>
  <div class="flex flex-col">
    <!-- The header: what it is and how to get it on the left, one icon drawn large on its grid on the right -->
    <section class="flex items-center gap-12 py-12 sm:py-16">
      <div class="flex flex-col gap-6">
        <!-- The release in an accent chip, then what's in it, each fact with its own icon from the set -->
        <p
          class="flex h-7 w-fit items-center gap-2.5 rounded-full pr-3 pl-1 text-[0.8125rem] text-neutral material-default [&_svg]:text-neutral-subtle"
        >
          <span class="flex h-5 items-center rounded-full bg-accent-subtle px-2 font-medium text-accent tabular-nums">
            v{{ version }}
          </span>
          <span class="flex items-center gap-1.5 tabular-nums">{{ count }} icons</span>
          <span class="h-3.5 w-px bg-(--border-color-neutral)" aria-hidden="true" />
          <span class="flex items-center gap-1.5">MIT</span>
          <span class="h-3.5 w-px bg-(--border-color-neutral)" aria-hidden="true" />
          <span class="flex items-center gap-1.5">Vue, React, Nuxt</span>
        </p>
        <h1 class="max-w-lg text-3xl font-semibold tracking-tight text-balance text-neutral-strong sm:text-4xl">
          Line icons on a 16px grid, drawn in code.
        </h1>
        <!-- One line to install: the command, then copy. Same height as the buttons below -->
        <div class="flex h-8 w-fit items-center gap-3 rounded-lg pr-1 pl-3 font-mono text-[0.8125rem] material-default">
          <span class="text-neutral-strong"><span class="text-neutral-weak select-none">$ </span>{{ install }}</span>
          <!-- Square, inset 4px on all three sides, its corners concentric with the pill's; d-hover gives the kit's
               hover and press -->
          <d-hover radius="rounded">
            <button
              type="button"
              class="grid size-6 place-items-center text-neutral-subtle hover:text-neutral-strong"
              :aria-label="copied ? 'Copied' : 'Copy install command'"
              @click="copy(install)"
            >
              <!-- The icons swap by shrinking and fading out, then growing and fading in -->
              <Transition
                mode="out-in"
                enter-active-class="transition duration-150 ease-out motion-reduce:transition-none"
                leave-active-class="transition duration-100 ease-in motion-reduce:transition-none"
                enter-from-class="scale-50 opacity-0"
                leave-to-class="scale-50 opacity-0"
              >
                <component :is="copied ? DIconCheck : DIconCopy" :key="copied ? 'check' : 'copy'" class="size-3.5" />
              </Transition>
            </button>
          </d-hover>
        </div>
        <!-- Outlined, on the same left edge as the install line above -->
        <div class="-mt-3 flex items-center gap-2">
          <d-button to="https://github.com/dokedu/icons" v-bind="{ target: '_blank', rel: 'noopener noreferrer' }">
            <template #leading><site-github-mark /></template>
            GitHub
          </d-button>
          <d-button :disabled="zipping" @click="downloadAll">
            <template #leading><d-icon-download /></template>
            Download all
          </d-button>
        </div>
      </div>
      <!-- Centered in the space next to the text -->
      <div class="hidden flex-1 justify-center md:flex">
        <site-hero-icon class="w-80" :svg="heroSvg" />
      </div>
    </section>

    <!-- A band across the window: search and group filter stay at the top while the grid scrolls under them -->
    <div ref="bar" class="sticky top-0 z-10 mx-[calc(50%-50vw)] border-y border-neutral-subtle bg-layer-0">
      <!-- Spans the window; the content lines up with the page column -->
      <div class="mx-auto flex max-w-6xl items-center gap-2 px-4 py-3 sm:px-6">
        <div class="min-w-0 flex-1">
          <d-input v-model="query" v-bind="{ type: 'search', placeholder: 'Search icons…' }" aria-label="Search icons">
            <template #leading><d-icon-search /></template>
          </d-input>
        </div>
        <div class="w-48 shrink-0">
          <d-select v-model="group" :options="groups" aria-label="Group" />
        </div>
      </div>
    </div>

    <d-empty-state v-if="!shown.length" class="py-24" title="No icons found" description="Try another name.">
      <template #icon><d-icon-search /></template>
    </d-empty-state>
    <div v-else ref="grid" class="flex flex-col gap-8 pt-6" @pointerleave="close()" @focusout="close">
      <section
        v-for="section in sections"
        :key="section.id"
        class="flex flex-col gap-2"
        @pointerover="hover"
        @focusin="focus"
      >
        <h2 :id="section.id" class="scroll-mt-20 text-sm font-medium text-neutral-strong select-none">
          {{ section.title }}
          <span class="ml-1 font-normal text-neutral-weak tabular-nums">{{ section.icons.length }}</span>
        </h2>
        <div
          class="grid grid-cols-[repeat(auto-fill,3.5rem)] justify-between gap-1 [&>*]:size-14 [&>*]:[contain-intrinsic-size:3.5rem_3.5rem] [&>*]:[content-visibility:auto]"
        >
          <div v-for="icon in section.icons" :key="icon.tag" v-bind="{ 'data-tag': icon.tag }">
            <icon-tile
              v-if="rendered.has(icon.tag)"
              :tag="icon.tag"
              :icon="icon.icon"
              :selected="selected === icon"
              @select="select(icon)"
              @copy="copyBar?.copyTag()"
            />
          </div>
        </div>
      </section>
    </div>
    <d-tooltip
      v-if="tooltipTarget"
      :open="tooltipOpen && !!tooltipTarget?.isConnected"
      :reference="tooltipTarget"
      side="bottom"
      :content="tooltipTarget?.dataset.tag?.replace(/^d-(icon-)?/, '')"
      @update:open="tooltipOpen = $event"
    />
    <!-- Room for the copy bar, so it never covers the last row -->
    <div v-if="selected" class="h-36" aria-hidden="true" />
    <Teleport to="body">
      <!-- Slides, scales and fades up from the bottom edge; a transition, so closing mid-way reverses from where it is -->
      <Transition
        enter-active-class="transition-[opacity,translate,scale] duration-200 ease-out-expo motion-reduce:transition-none"
        enter-from-class="translate-y-3 scale-96 opacity-0"
        leave-active-class="transition-[opacity,translate,scale] duration-150 ease-in motion-reduce:transition-none"
        leave-to-class="translate-y-2 scale-98 opacity-0"
      >
        <div v-if="selected" class="fixed bottom-4 z-20 origin-bottom -translate-x-1/2" :style="panelStyle">
          <icon-details
            ref="copyBar"
            :tag="selected.tag"
            :name="selected.name"
            :category="selected.category"
            :aliases="selected.aliases"
            :icon="selected.icon"
            @close="selected = undefined"
          />
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
