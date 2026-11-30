import { flattenPath, iconGrid, iconSvg, isBadge, renderShapes, shapeElement, type IconShape } from "../src/engine.ts"
// Checks drafted icons against the rules that can be measured: unique names, everything inside the live area (corner
// badges may run into the padding up to the canvas edge), the drawing centered on the canvas, and no broken output. Off-center icons get the nudge that would center them.
//   node scripts/icon-check.ts                    every icon
//   node scripts/icon-check.ts --file arrows      one icon file
//   node scripts/icon-check.ts trash bell         by name
import { iconSet } from "../src/index.ts"
import { iconKeywords } from "../src/keywords.ts"

const args = process.argv.slice(2)
const file = args[0] === "--file" ? args[1] : undefined
const names = file ? [] : args
const icons = iconSet.filter((icon) => (!file || icon.file === file) && (!names.length || names.includes(icon.name)))

function pathOf(shape: IconShape): string {
  const { tag, attrs } = shapeElement(shape)
  if (tag === "path") return attrs.d!
  if (tag === "circle") {
    const cx = Number(attrs.cx)
    const cy = Number(attrs.cy)
    const r = Number(attrs.r)
    return `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`
  }
  const x = Number(attrs.x)
  const y = Number(attrs.y)
  return `M${x} ${y} H${x + Number(attrs.width)} V${y + Number(attrs.height)} H${x} Z`
}

// Icons whose whole drawing may run into the padding, up to the canvas edge, like badges: arrows-spin's heads reach out
// on purpose so its circle can be big; dial's ticks sit centred on the padding border, so the dial reads bigger
const paddingAllowed = new Set(["arrows-spin", "dial"])

const errors: string[] = []
const warnings: string[] = []

const seen = new Map<string, string>()
for (const icon of iconSet) {
  if (seen.has(icon.name)) errors.push(`${icon.name}: name used twice (${seen.get(icon.name)} and ${icon.file})`)
  seen.set(icon.name, icon.file ?? "core")
  // The kitchen groups icons by category: a new icon needs a rule or override in src/categories.ts
  if (!icon.category) errors.push(`${icon.name}: no category, add a rule or override in src/categories.ts`)
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(icon.name)) errors.push(`${icon.name}: names are lowercase words with hyphens`)
}
// Aliases are other names for a drawn concept, so they can't name a drawing or another icon's alias
for (const icon of iconSet) {
  for (const alias of icon.aliases ?? []) {
    if (seen.has(alias)) errors.push(`${icon.name}: alias ${alias} is already an icon or alias`)
    seen.set(alias, icon.file ?? "core")
  }
}

for (const icon of icons) {
  let x0 = Infinity
  let y0 = Infinity
  let x1 = -Infinity
  let y1 = -Infinity
  // The base keeps to the live area (1 to 15); badges may run into the padding up to the canvas edge (0 to 16)
  const base = [Infinity, Infinity, -Infinity, -Infinity]
  try {
    if (/NaN|undefined/.test(iconSvg(icon.shapes))) errors.push(`${icon.name}: SVG has NaN or undefined`)
    // One rendered shape per drafted shape, so the index tells which ones are badges
    renderShapes(icon.shapes).forEach((shape, index) => {
      const badge = isBadge(icon.shapes[index]!)
      const pad = "fill" in shape && shape.fill ? 0 : iconGrid.stroke / 2
      for (const { points } of flattenPath(pathOf(shape))) {
        for (const [x, y] of points) {
          x0 = Math.min(x0, x - pad)
          y0 = Math.min(y0, y - pad)
          x1 = Math.max(x1, x + pad)
          y1 = Math.max(y1, y + pad)
          if (!badge) {
            base[0] = Math.min(base[0]!, x - pad)
            base[1] = Math.min(base[1]!, y - pad)
            base[2] = Math.max(base[2]!, x + pad)
            base[3] = Math.max(base[3]!, y + pad)
          }
        }
      }
    })
  } catch (error) {
    errors.push(`${icon.name}: failed to render (${(error as Error).message})`)
    continue
  }
  if (!Number.isFinite(x0)) {
    errors.push(`${icon.name}: draws nothing`)
    continue
  }
  const bounds = [x0, y0, x1, y1].map((n) => n.toFixed(2)).join(" ")
  const [bx0, by0, bx1, by1] = base as [number, number, number, number]
  const outsideLive = bx0 < 0.99 || by0 < 0.99 || bx1 > 15.01 || by1 > 15.01
  if ((outsideLive && !paddingAllowed.has(icon.name)) || x0 < -0.01 || y0 < -0.01 || x1 > 16.01 || y1 > 16.01)
    errors.push(`${icon.name}: leaves the live area (${bounds})`)
  const ox = (x0 + x1) / 2 - 8
  const oy = (y0 + y1) / 2 - 8
  if (Math.abs(ox) > 0.3 || Math.abs(oy) > 0.3) {
    const nudge = [-Math.round(ox * 4) / 4, -Math.round(oy * 4) / 4].map((n) => (n === 0 ? 0 : n))
    warnings.push(
      `${icon.name}: off center by ${ox.toFixed(2)}, ${oy.toFixed(2)}; nudge(shapes, ${nudge.join(", ")}) (${bounds})`,
    )
  }
}

// Variants reuse their base: a variant (base name + "-" + modifier, the longest such base that exists) draws every shape
// of its base, so a fix to the base reaches it (rules.md, Families). Part, cut and solid don't count. Exceptions:
const ownDrawing = new Set(
  [
    // Variants that leave out parts of their base on purpose (keyboard-mouse: keys the mouse would half-cut)
    "keyboard-mouse",
    // monitor-pc: only the stand's foot shows beside the tower, moved to line up with the screen's cut edges
    "monitor-pc",
    // Families that only share a name: different objects, directions, sizes, counts or chart data
    "align-center animation arrow-big-down arrow-big-left arrow-big-right arrow-big-up arrow-down arrow-left",
    "arrow-right arrow-triangle-line-expand arrow-up arrows-left arrows-up bed bolt border border-bottom border-top bow",
    "box brush building bus cable cake car caret-down caret-left caret-right caret-up",
    "chart-bar chart-column chart-line check chevron-up chevrons-down chevrons-left chevrons-left-right",
    "chevrons-right circle circle-arrow-down circle-arrow-up code columns crop currency delete disc divider-x",
    "divider-y dropdown egg equal expand file-chart-column flag forward gallery-horizontal gallery-vertical gamepad",
    "gap gift git-commit goal grid grip hand hard-drive heading inbox key lamp laptop layout list loader margin",
    "maximize menu mic minimize minus mouse mouse-pointer move move-diagonal move-down move-up navigation package",
    "phone pilcrow pill pin play plus pointer position-bottom position-top priority radio refresh remove repeat",
    "replace reply rows ruler scale scroll section select send server share ship signal size-increase size-reduce",
    "sliders sort split square-arrow-down square-arrow-down-left square-arrow-down-right square-arrow-left",
    "square-arrow-up square-arrow-up-left square-arrow-up-right square-padding sun table tablet text-align-justify",
    "text-cursor timeline toggle triangle tv type vector wand",
    // Families whose every variant leaves a base detail out for its mark: clock and alarm hands, the pin's dot, the
    // archive's handle, the scan beam, the cog's hub, a window's title bar, a receipt's lines; derived clouds
    "alarm app-window archive circle-dot clock cloud cloud-rain git-compare git-merge git-pull-request",
    "git-pull-request-create hourglass image-depth map map-pin message-circle panel-bottom panel-top receipt rows-plus",
    "scan settings sidebar sidebar-right square-chart square-dashed square-dashed-text square-plus timer volume",
    "workflow grid-3x3 grid-square-circle link-2",
    // Single variants that are another object or open, swap or drop a base part on purpose
    "square-pen sparkle-plus bell-ring bot-off bot-message-square book-closed book-type book-audio book-headphones book-copy book-arrow-up",
    "calendar-fold camera-frame clipboard-copy clipboard-paste connect-plus copy-dashed copy-image-dashed",
    "copy-video-dashed credit-card-reader eye-dashed eye-closed eye-lens folder-open folder-network folder-tree",
    "globe-check globe-plus globe-x globe-ban image-frame image-scale image-upscale image-4k image-depth link-off",
    "lock-open lock-circle lock-password mail-open pen-tool save-all star-trail ticket-percent user-circle user-focus",
    "user-dress user-laptop video-replay wifi-zero wifi-low square-mouse-pointer square-wand-sparkle square-stack",
    // smartphone-touch: the phone opens behind the hand, so its home dot and bottom edge are left out
    "smartphone-touch",
    // folder-archive: the folder opens at the bottom around the zipper's ring pull
    "folder-archive",
    "square-axis-horizontal square-axis-vertical square-axis-dashed-horizontal square-axis-dashed-vertical",
    // A detail goes under the slash (image-off's sun); the inside version of a corner mark
    "image-off message-circle-info-inside message-circle-exclamation-point-inside",
  ]
    .join(" ")
    .split(" "),
)
const reuseKey = (shape: IconShape) => {
  const { tag, attrs } = shapeElement(shape)
  const { "data-part": _part, fill: _fill, stroke: _stroke, ...rest } = attrs
  return `${tag} ${JSON.stringify(rest)}`
}
const byName = new Map(iconSet.map((icon) => [icon.name, icon]))
for (const icon of icons) {
  const words = icon.name.split("-")
  let base: string | undefined
  for (let count = words.length - 1; count >= 1 && !base; count--) {
    const name = words.slice(0, count).join("-")
    if (byName.has(name)) base = name
  }
  if (!base || ownDrawing.has(base) || ownDrawing.has(icon.name)) continue
  const drawn = new Set(icon.shapes.map(reuseKey))
  if (!byName.get(base)!.shapes.every((shape) => drawn.has(reuseKey(shape))))
    warnings.push(`${icon.name}: doesn't reuse base ${base}`)
}

// Search words belong to an icon that exists; an icon without any is harder to find on the kitchen's icons page
for (const name of Object.keys(iconKeywords)) {
  if (iconSet.every((icon) => icon.name !== name)) errors.push(`${name}: keywords for an icon that doesn't exist`)
}
for (const icon of icons) {
  if (!iconKeywords[icon.name]?.length) warnings.push(`${icon.name}: no search keywords in src/keywords.ts`)
}

for (const line of errors) console.error(`error  ${line}`)
for (const line of warnings) console.warn(`warn   ${line}`)
console.log(`${icons.length} checked, ${errors.length} errors, ${warnings.length} warnings`)
process.exit(errors.length ? 1 : 0)
