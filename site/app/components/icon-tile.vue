<script setup lang="ts">
// One cell in the grid: clicking selects it for the details panel, Enter on a selected cell copies its tag. The page's
// single tooltip shows the name.
import type { Component } from "vue"

const { tag, icon, selected = false } = defineProps<{ tag: string; icon: Component; selected?: boolean }>()
const emit = defineEmits<{ select: []; copy: [] }>()
</script>

<template>
  <button
    type="button"
    class="flex size-full items-center justify-center rounded-lg text-neutral-strong outline-none hover:bg-tint-subtle focus-visible:bg-tint-subtle focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-(--ring-color-focus) aria-pressed:bg-tint"
    :aria-label="tag"
    :aria-pressed="selected"
    @click="emit('select')"
    @keydown.enter.prevent="selected ? emit('copy') : emit('select')"
  >
    <component :is="icon" aria-hidden="true" />
  </button>
</template>
