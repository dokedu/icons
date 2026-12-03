<script setup lang="ts">
// One icon at 16× with its construction, read from its real SVG: every circle and arc gives a circle (center and
// radius), drawn as a band as wide as the stroke with dashed edges, and every straight edge extended into a line across,
// all fading out from the icon. The icon's box edges
// run past it. On top, the icon's stroke as an outlined shape: a thin accent edge around a faint accent fill.
const { svg } = defineProps<{ svg: string }>()

const stroke = 1.25
// 1px at 16×, in icon units
const pixel = 1 / 16

type Circle = { cx: number; cy: number; r: number }

// The center of an SVG arc from its endpoints (SVG spec, endpoint to center parameterization); our arcs aren't rotated
function arcCenter(x1: number, y1: number, r: number, large: number, sweep: number, x2: number, y2: number): Circle {
  const dx = (x1 - x2) / 2
  const dy = (y1 - y2) / 2
  const radius = Math.max(r, Math.hypot(dx, dy))
  const factor = Math.sqrt(Math.max(0, (radius ** 2 - dx ** 2 - dy ** 2) / (dx ** 2 + dy ** 2)))
  const sign = large === sweep ? -1 : 1
  return {
    cx: sign * factor * dy + (x1 + x2) / 2,
    cy: sign * factor * -dx + (y1 + y2) / 2,
    r: radius,
  }
}

// The circle through three points, or nothing when they're (almost) on one line
function circleThrough(a: [number, number], b: [number, number], c: [number, number]): Circle | undefined {
  const d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]))
  if (Math.abs(d) < 1e-6) return undefined
  const sq = (p: [number, number]) => p[0] ** 2 + p[1] ** 2
  const cx = (sq(a) * (b[1] - c[1]) + sq(b) * (c[1] - a[1]) + sq(c) * (a[1] - b[1])) / d
  const cy = (sq(a) * (c[0] - b[0]) + sq(b) * (a[0] - c[0]) + sq(c) * (b[0] - a[0])) / d
  return { cx, cy, r: Math.hypot(a[0] - cx, a[1] - cy) }
}

// Our SVGs use absolute M, L, H, V, C, A and Z only. A curve gets the circle that fits it best through its start,
// middle and end, so a curve that bends like an arc shows the circle it follows. Small arcs (rounded corners) aren't construction, so they're left out.
function constructionOf(source: string) {
  const found: Circle[] = []
  const lines: string[] = []
  // A straight segment, extended both ways across the construction area, once per line it lies on
  const seen = new Set<string>()
  function extend(x1: number, y1: number, x2: number, y2: number) {
    const length = Math.hypot(x2 - x1, y2 - y1)
    if (length < 0.5) return
    const [dx, dy] = [(x2 - x1) / length, (y2 - y1) / length]
    // The line's direction and distance from the origin identify it, so collinear segments draw one line
    const sign = dy < 0 || (dy === 0 && dx < 0) ? -1 : 1
    const key = `${(dx * sign).toFixed(2)},${(dy * sign).toFixed(2)},${(x1 * dy - y1 * dx).toFixed(1)}`
    if (seen.has(key)) return
    seen.add(key)
    lines.push(`M ${round(x1 - dx * 40)} ${round(y1 - dy * 40)} L ${round(x1 + dx * 40)} ${round(y1 + dy * 40)}`)
  }
  for (const [, attributes] of source.matchAll(/<circle([^>]*)\/>/g)) {
    const value = (name: string) => Number(attributes!.match(new RegExp(`${name}="([^"]+)"`))?.[1])
    found.push({ cx: value("cx"), cy: value("cy"), r: value("r") })
  }
  for (const [, d] of source.matchAll(/<path[^>]*\sd="([^"]+)"/g)) {
    const tokens = d!.match(/[MLHVCAZ]|-?\d*\.?\d+/g) ?? []
    let x = 0
    let y = 0
    let command = ""
    const read = () => Number(tokens.shift())
    while (tokens.length) {
      if (/[A-Z]/.test(tokens[0]!)) command = tokens.shift()!
      if (command === "Z") continue
      if (command === "M") [x, y] = [read(), read()]
      else if (command === "L" || command === "H" || command === "V") {
        const nx = command === "V" ? x : read()
        const ny = command === "H" ? y : command === "V" ? read() : read()
        extend(x, y, nx, ny)
        ;[x, y] = [nx, ny]
      } else if (command === "C") {
        const [x1, y1, x2, y2, nx, ny] = [read(), read(), read(), read(), read(), read()]
        const middle: [number, number] = [(x + 3 * x1 + 3 * x2 + nx) / 8, (y + 3 * y1 + 3 * y2 + ny) / 8]
        const fitted = circleThrough([x, y], middle, [nx, ny])
        if (fitted && fitted.r >= 1 && fitted.r <= 24) found.push(fitted)
        ;[x, y] = [nx, ny]
      } else if (command === "A") {
        const r = read()
        read()
        read()
        const large = read()
        const sweep = read()
        const [nx, ny] = [read(), read()]
        if (r >= 1) found.push(arcCenter(x, y, r, large, sweep, nx, ny))
        ;[x, y] = [nx, ny]
      }
    }
  }
  const key = (circle: Circle) => [circle.cx, circle.cy, circle.r].map((n) => n.toFixed(2)).join()
  const circles = found.filter((circle, index) => found.findIndex((other) => key(other) === key(circle)) === index)
  return { circles, lines: [...new Set(lines)].join(" ") }
}

// Coordinates rounded, so the server and the browser write the same path (they can differ in the last float digits)
const round = (n: number) => Math.round(n * 1000) / 1000

// A ring as wide as the stroke around each circle, as one even-odd path: outer circle, inner circle
const ring = ({ cx, cy, r }: Circle, offset: number) => {
  const [right, left, y, radius] = [round(cx + r + offset), round(cx - r - offset), round(cy), round(r + offset)]
  return `M ${right} ${y} A ${radius} ${radius} 0 1 0 ${left} ${y} A ${radius} ${radius} 0 1 0 ${right} ${y} Z`
}
const construction = computed(() => constructionOf(svg))
const rings = computed(() =>
  construction.value.circles.map((circle) => `${ring(circle, stroke / 2)} ${ring(circle, -stroke / 2)}`),
)
const shapes = computed(() => svg.replace(/^<svg[^>]*>|<\/svg>\s*$/g, ""))
</script>

<template>
  <div class="pointer-events-none relative aspect-square" aria-hidden="true">
    <!-- The construction, fading out from the icon -->
    <!-- Twice the box, so the circles and lines run past the icon; the mask fades them out before the edge -->
    <svg
      class="absolute -inset-1/2 size-[200%] mask-radial-from-45% mask-radial-to-85% mask-radial-at-center"
      viewBox="-8 -8 32 32"
    >
      <path
        v-for="(d, index) in rings"
        :key="index"
        :d="d"
        fill-rule="evenodd"
        class="text-neutral-strong"
        fill="currentColor"
        fill-opacity="0.04"
        stroke="currentColor"
        stroke-opacity="0.18"
        stroke-dasharray="3 3"
        vector-effect="non-scaling-stroke"
      />
      <!-- Straight edges extended into lines, and the icon's box edges, running past it -->
      <path
        v-if="construction.lines"
        :d="construction.lines"
        class="text-neutral-strong"
        stroke="currentColor"
        stroke-opacity="0.18"
        stroke-dasharray="3 3"
        vector-effect="non-scaling-stroke"
      />
      <path
        d="M -8 0 H 24 M -8 16 H 24 M 0 -8 V 24 M 16 -8 V 24"
        class="text-neutral-strong"
        stroke="currentColor"
        stroke-opacity="0.15"
        vector-effect="non-scaling-stroke"
      />
    </svg>
    <svg class="absolute inset-0 size-full overflow-visible" viewBox="0 0 16 16">
      <!-- The stroke as an outlined shape: a slightly wider accent stroke, then the stroke itself filled faintly -->
      <g
        fill="none"
        stroke-linecap="round"
        stroke-linejoin="round"
        :stroke-width="stroke + 2 * pixel"
        style="stroke: var(--text-color-accent)"
        v-html="shapes"
      />
      <g
        fill="none"
        stroke-linecap="round"
        stroke-linejoin="round"
        :stroke-width="stroke - 2 * pixel"
        style="stroke: color-mix(in oklab, var(--text-color-accent) 10%, var(--background-color-layer-0))"
        v-html="shapes"
      />
    </svg>
  </div>
</template>
