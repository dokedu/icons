import { coreIcons } from "./core.ts"
import { designIcons } from "./design.ts"
// Layout and shapes
import type { IconDraft, IconShape, Point } from "./engine.ts"
import {
  badges,
  dot,
  markDot,
  knockout,
  line,
  mirrorX,
  mirrorY,
  nudge,
  octagonOutline,
  rectangleHorizontal,
  ring,
  shapesOf,
  slash,
  turn,
  type BadgeName,
  squareOutline,
  radiusFor,
} from "./kit.ts"
import { serifT } from "./text.ts"

const box: IconShape = { type: "rect", x: 1.75, y: 2.75, w: 12.5, h: 10.5, r: 2.5 }
// The galleries, for gallery-horizontal, gallery-vertical and their -plus variants
const galleryHorizontal: IconShape[] = [
  { type: "rect", x: 4.75, y: 2.75, w: 6.5, h: 10.5, r: 1.5 },
  line([1.75, 4.25], [1.75, 11.75]),
  line([14.25, 4.25], [14.25, 11.75]),
]
const galleryVertical: IconShape[] = [
  { type: "rect", x: 2.75, y: 4.75, w: 10.5, h: 6.5, r: 1.5 },
  line([4.25, 1.75], [11.75, 1.75]),
  line([4.25, 14.25], [11.75, 14.25]),
]
const bar = (x: number, y: number, w: number, h: number): IconShape => ({ type: "rect", x, y, w, h, r: 1 })
const filterShape: IconShape = {
  type: "line",
  points: [
    [2.25, 3],
    [13.75, 3],
    [9.25, 8.5],
    [9.25, 13.25],
    [6.75, 12],
    [6.75, 8.5],
  ],
  closed: true,
  radius: 1,
}
const macDots: IconShape[] = [markDot(4.5, 5.5), markDot(7.25, 5.5), markDot(10, 5.5)]
const appHeader = line([1.75, 6.25], [14.25, 6.25])

// A dashed ring: `count` arcs, each half of its step, starting at the top
function dashedRing(cx: number, cy: number, r: number, count: number): IconShape[] {
  const step = (Math.PI * 2) / count
  const at = (angle: number) => {
    const x = Math.round((cx + Math.cos(angle) * r) * 100) / 100
    const y = Math.round((cy + Math.sin(angle) * r) * 100) / 100
    return `${x} ${y}`
  }
  return Array.from({ length: count }, (_, index) => {
    const start = -Math.PI / 2 + index * step + step / 4
    return { type: "path", d: `M${at(start)} A${r} ${r} 0 0 1 ${at(start + step / 2)}` } as IconShape
  })
}

// Four handles joined by edges, shared by vector-square and the marks drawn inside it
const vectorSquare: IconShape[] = [
  { type: "rect", x: 1.75, y: 1.75, w: 3, h: 3, r: 0.75 },
  { type: "rect", x: 11.25, y: 1.75, w: 3, h: 3, r: 0.75 },
  { type: "rect", x: 1.75, y: 11.25, w: 3, h: 3, r: 0.75 },
  { type: "rect", x: 11.25, y: 11.25, w: 3, h: 3, r: 0.75 },
  line([4.75, 3.25], [11.25, 3.25]),
  line([4.75, 12.75], [11.25, 12.75]),
  line([3.25, 4.75], [3.25, 11.25]),
  line([12.75, 4.75], [12.75, 11.25]),
]

const r2 = (value: number) => Math.round(value * 100) / 100
const panel = (x: number, y: number, w: number, h: number): IconShape => ({
  type: "rect",
  x,
  y,
  w,
  h,
  r: 1,
  fill: true,
  part: "panel",
})
/** An arc on a circle, angles in degrees clockwise from 3 o'clock */
const arc = (cx: number, cy: number, r: number, from: number, to: number): IconShape => {
  const at = (deg: number) => {
    const a = (deg * Math.PI) / 180
    return `${r2(cx + Math.cos(a) * r)} ${r2(cy + Math.sin(a) * r)}`
  }
  return { type: "path", d: `M${at(from)} A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${at(to)}` }
}
const sparklePath = (cx: number, cy: number, r: number, bend = 0.2): IconShape => {
  const k = r2(r * bend)
  const p = (x: number, y: number) => `${r2(cx + x)} ${r2(cy + y)}`
  return {
    type: "path",
    d:
      `M${p(0, -r)} C${p(k * 0.4, -k * 1.6)} ${p(k * 1.6, -k * 0.4)} ${p(r, 0)} ` +
      `C${p(k * 1.6, k * 0.4)} ${p(k * 0.4, k * 1.6)} ${p(0, r)} ` +
      `C${p(-k * 0.4, k * 1.6)} ${p(-k * 1.6, k * 0.4)} ${p(-r, 0)} ` +
      `C${p(-k * 1.6, -k * 0.4)} ${p(-k * 0.4, -k * 1.6)} ${p(0, -r)} Z`,
  }
}

// Second round, built in order and appended to layoutIcons
const roundTwo: IconDraft[] = []
const add = (name: string, shapes: IconShape[], extra: Partial<IconDraft> = {}) =>
  roundTwo.push({ name, shapes, ...extra })

// ---------- app-window badges
const appWindow = [box, appHeader]
const appWindowBadges: BadgeName[] = [
  "alert",
  "ban",
  "bookmark",
  "clock",
  "code",
  "down",
  "heart",
  "key",
  "link",
  "lock",
  "pen",
  "pointer",
  "search",
  "settings",
  "share",
  "shield",
  "sparkle",
  "user",
]
for (const key of appWindowBadges) add(`app-window-${key}`, [...appWindow, ...badges[key]])

// ---------- app window positions: the fill shows where the window sits, like core's sidebar. The corners and the
// center are the position-* icons (aliased there), which drew the same
add("app-window-full-screen", [box, panel(4, 5, 8, 6)])
add("app-stack", [
  line([4.25, 1.75], [11.75, 1.75]),
  { type: "rect", x: 1.75, y: 4.75, w: 12.5, h: 9.5, r: 2.5 },
  line([1.75, 8], [14.25, 8]),
])
add("app-window-resize-x", [
  box,
  line([4.75, 8], [11.25, 8]),
  { ...line([6.25, 6.5], [4.75, 8], [6.25, 9.5]), part: "head" },
  { ...line([9.75, 6.5], [11.25, 8], [9.75, 9.5]), part: "head" },
])
add("app-window-resize-y", [
  squareOutline,
  line([8, 4.75], [8, 11.25]),
  { ...line([6.5, 6.25], [8, 4.75], [9.5, 6.25]), part: "head" },
  { ...line([6.5, 9.75], [8, 11.25], [9.5, 9.75]), part: "head" },
])

// ---------- add / remove
const tray: IconShape = {
  type: "path",
  d: "M2.25 10.25 V12 A2.25 2.25 0 0 0 4.5 14.25 H11.5 A2.25 2.25 0 0 0 13.75 12 V10.25",
}
add("tray-plus", [tray, line([8, 1.75], [8, 9.25]), line([4.25, 5.5], [11.75, 5.5])])
const addAbove: IconShape[] = [
  line([8, 2.25], [8, 6.75]),
  line([5.75, 4.5], [10.25, 4.5]),
  line([2.25, 10.25], [13.75, 10.25]),
  line([2.25, 13.75], [13.75, 13.75]),
]
add("insert-above", addAbove)
add("insert-below", mirrorY(addAbove))
// The plus on the square's corner, its arms running on from the square's top and right edges
add("item-plus", [
  {
    type: "path",
    d: "M7.25 3.75 H4.25 A2.5 2.5 0 0 0 1.75 6.25 V11.75 A2.5 2.5 0 0 0 4.25 14.25 H9.75 A2.5 2.5 0 0 0 12.25 11.75 V8.75",
  },
  line([12.25, 1.75], [12.25, 5.75]),
  line([10.25, 3.75], [14.25, 3.75]),
])
add("sparkle-plus", [sparklePath(7, 7, 5.25), ...badges.plus])
// One page frame: the existing section solid at the top, the rest dashed, the new section's place, a plus in it
add("section-plus", [
  { type: "path", d: "M14.25 5.25 H1.75 V4.25 A2.5 2.5 0 0 1 4.25 1.75 H11.75 A2.5 2.5 0 0 1 14.25 4.25 Z" },
  { type: "path", d: "M14.25 11.75 A2.5 2.5 0 0 1 11.75 14.25" },
  { type: "path", d: "M4.25 14.25 A2.5 2.5 0 0 1 1.75 11.75" },
  line([1.75, 7.75], [1.75, 9.25]),
  line([14.25, 7.75], [14.25, 9.25]),
  line([6.75, 14.25], [9.25, 14.25]),
  line([8, 8], [8, 11.5]),
  line([6.25, 9.75], [9.75, 9.75]),
])

// Squarish ends, not pills
add("align-tidy-up", [
  { type: "rect", x: 1.75, y: 2.75, w: 2.5, h: 10.5, r: 0.75 },
  { type: "rect", x: 6.75, y: 2.75, w: 2.5, h: 10.5, r: 0.75 },
  { type: "rect", x: 11.75, y: 2.75, w: 2.5, h: 10.5, r: 0.75 },
])

// ---------- aspect ratio: a frame with two opposite corners marked
const ratioCorners = (x0: number, y0: number, x1: number, y1: number): IconShape[] => [
  { ...line([x0, y0 + 2.25], [x0, y0], [x0 + 2.25, y0]), radius: 0.75 },
  { ...line([x1, y1 - 2.25], [x1, y1], [x1 - 2.25, y1]), radius: 0.75 },
]
add("aspect-ratio-horizontal", [
  { type: "rect", x: 1.75, y: 2.75, w: 12.5, h: 10.5, r: 2.5 },
  ...ratioCorners(4.75, 5.75, 11.25, 10.25),
])
add("aspect-ratio-square", [squareOutline, ...ratioCorners(4.75, 4.75, 11.25, 11.25)])
add("aspect-ratio-vertical", [
  { type: "rect", x: 2.75, y: 1.75, w: 10.5, h: 12.5, r: 2.5 },
  ...ratioCorners(5.75, 4.75, 10.25, 11.25),
])

// ---------- between
const betweenStart: IconShape[] = [
  { type: "rect", x: 6.25, y: 1.75, w: 8, h: 5, r: 1.5 },
  { type: "rect", x: 6.25, y: 9.25, w: 8, h: 5, r: 1.5 },
  { ...line([1.75, 5.75], [4, 8], [1.75, 10.25]), part: "head" },
]
add("between-horizontal-start", betweenStart)
add("between-horizontal-end", mirrorX(betweenStart))
add("between-vertical-start", turn(betweenStart, 1))
add("between-vertical-end", turn(mirrorX(betweenStart), 1))

// ---------- border: a dashed squareOutline, solid where the border is set
type Side = "top" | "right" | "bottom" | "left"
function borderFrame(solid: Side[]): IconShape[] {
  const lo = 1.75
  const hi = 14.25
  const corners: IconShape[] = [
    { type: "path", d: `M${lo} 4.25 A2.5 2.5 0 0 1 4.25 ${lo}` },
    { type: "path", d: `M11.75 ${lo} A2.5 2.5 0 0 1 ${hi} 4.25` },
    { type: "path", d: `M${hi} 11.75 A2.5 2.5 0 0 1 11.75 ${hi}` },
    { type: "path", d: `M4.25 ${hi} A2.5 2.5 0 0 1 ${lo} 11.75` },
  ]
  const side = (name: Side): IconShape => {
    const full = solid.includes(name)
    const [a, b] = full ? [4.25, 11.75] : [7.25, 8.75]
    if (name === "top") return line([a, lo], [b, lo])
    if (name === "bottom") return line([b, hi], [a, hi])
    if (name === "left") return line([lo, b], [lo, a])
    return line([hi, a], [hi, b])
  }
  return [...corners, side("top"), side("right"), side("bottom"), side("left")]
}
const innerCross = [
  line([8, 4.75], [8, 6.25]),
  line([8, 9.75], [8, 11.25]),
  line([4.75, 8], [6.25, 8]),
  line([9.75, 8], [11.25, 8]),
]
add("border", [squareOutline, ...innerCross])
add("border-none", borderFrame([]))
add("border-top", borderFrame(["top"]), { aliases: ["square-dashed-top-solid"] })
add("border-right", borderFrame(["right"]))
add("border-bottom", borderFrame(["bottom"]))
add("border-left", borderFrame(["left"]))
add("border-top-left", borderFrame(["top", "left"]))
add("border-top-right", borderFrame(["top", "right"]))
add("border-bottom-left", borderFrame(["bottom", "left"]))
add("border-bottom-right", borderFrame(["bottom", "right"]))
add("border-x", borderFrame(["left", "right"]))
add("border-y", borderFrame(["top", "bottom"]))
add("border-center-x", [...borderFrame([]), line([8, 3.75], [8, 12.25])])
add("border-center-y", [...borderFrame([]), line([3.75, 8], [12.25, 8])])
add("border-width", [
  line([1.75, 2.75], [14.25, 2.75]),
  { type: "rect", x: 1.75, y: 5.75, w: 12.5, h: 2.25, r: 1 },
  { type: "rect", x: 1.75, y: 11, w: 12.5, h: 2.75, r: 1.25 },
])

// ---------- button
const buttonShapes: IconShape[] = [
  { type: "rect", x: 1.75, y: 4.25, w: 12.5, h: 7.5, r: 2.5 },
  line([5.25, 8], [10.75, 8]),
]
add("button", buttonShapes)
add("button-plus", [...buttonShapes, ...badges.plus])
add("button-pointer", [...buttonShapes, ...badges.pointer])

add("circle-bars-filter", [
  ring,
  line([4.75, 5.5], [11.25, 5.5]),
  line([5.75, 8], [10.25, 8]),
  line([7, 10.5], [9, 10.5]),
])
add("circle-bounce", [
  { type: "path", d: "M1.75 7.75 C3.5 8.75 4.75 11 5.25 13.75 C6.25 10.25 7.75 8 9.5 6.75" },
  { type: "circle", cx: 12.25, cy: 4.25, r: 2 },
])
add("circle-speed-lines", [
  { type: "circle", cx: 10, cy: 8, r: 4.25 },
  line([1.75, 8], [2.75, 8]),
  line([2.25, 4.75], [4.75, 4.75]),
  line([2.25, 11.25], [4.75, 11.25]),
])

// ---------- circle-dashed marks
const clockHands = { ...line([8, 4.75], [8, 8], [10.5, 9.5]), radius: 0.5, part: "hands" } as IconShape
add("circle-dashed-clock", [...dashedRing(8, 8, 6.25, 8), clockHands])
add("circle-dashed-x", [...dashedRing(8, 8, 6.25, 8), line([6, 6], [10, 10]), line([10, 6], [6, 10])])

// ---------- half circles: solid on the right, the left half dashed or fading (the dotted ones were dropped: too close
// to other sets' half-dotted ring)
const halfSolid = arc(8, 8, 6.25, -78.75, 78.75)
const halfDashed: IconShape[] = [halfSolid, ...dashedRing(8, 8, 6.25, 8).slice(4)]
// Solid from the top to the lower right, then four pieces up the left side, each shorter than the last, and a wide gap
// before the top, so the ring fades out
const fading: IconShape[] = [
  arc(8, 8, 6.25, -90, 50),
  arc(8, 8, 6.25, 68, 110),
  arc(8, 8, 6.25, 130, 152),
  arc(8, 8, 6.25, 174, 194),
  arc(8, 8, 6.25, 214, 226),
]
const inner: Record<string, IconShape[]> = {
  "arrow-right": [line([4.75, 8], [11, 8]), { ...line([8.5, 5.5], [11, 8], [8.5, 10.5]), part: "head" }],
  "arrow-up": [line([8, 11.25], [8, 5]), { ...line([5.5, 7.5], [8, 5], [10.5, 7.5]), part: "head" }],
  check: [{ ...line([5.25, 8.25], [7.25, 10.25], [10.75, 6]), part: "check" }],
  pause: [line([6.5, 5.75], [6.5, 10.25]), line([9.5, 5.75], [9.5, 10.25])],
  play: [{ ...line([6.5, 5.25], [11, 8], [6.5, 10.75]), closed: true, radius: radiusFor(5.5, 0.2), solid: true }],
  // Play and stop marks are always solid
  stop: [{ type: "rect", x: 5.75, y: 5.75, w: 4.5, h: 4.5, r: 1, solid: true }],
  plus: [line([8, 5.25], [8, 10.75]), line([5.25, 8], [10.75, 8])],
}
add("circle-half-dashed", halfDashed)
for (const key of ["arrow-right", "check", "pause", "play", "stop"])
  add(`circle-half-dashed-${key}`, [...halfDashed, ...inner[key]!])
for (const key of ["arrow-up", "check", "play", "plus"]) add(`circle-fading-${key}`, [...fading, ...inner[key]!])

// ---------- columns: columns-2-plus-left and -right are text.ts's table-column-insert-left and -right (aliased there)
add("columns-3-settings", [
  box,
  line([5.92, 2.75], [5.92, 13.25]),
  line([10.08, 2.75], [10.08, 13.25]),
  ...badges.settings,
])

// ---------- dividers and gaps: brackets facing out, a line between
const bracketsX: IconShape[] = [
  { ...line([1.75, 2.75], [4.75, 2.75], [4.75, 13.25], [1.75, 13.25]), radius: 1.5 },
  { ...line([14.25, 2.75], [11.25, 2.75], [11.25, 13.25], [14.25, 13.25]), radius: 1.5 },
]
// A short line in the gap between the brackets (the old gap-y's drawing, which the designer picked), so gap-x and
// gap-y are aliases here. divider-x is the same drawing turned, so the pair stays consistent
const dividerY: IconShape[] = turn([...bracketsX, line([8, 6], [8, 10])], 1)
add("divider-x", turn(dividerY, 3), { aliases: ["gap-horizontal"] })
add("divider-x-dashed", [
  ...bracketsX,
  line([8, 2.25], [8, 3.75]),
  line([8, 7.25], [8, 8.75]),
  line([8, 12.25], [8, 13.75]),
])
add("divider-y", dividerY, { aliases: ["gap-vertical"] })
add(
  "divider-y-dashed",
  turn([...bracketsX, line([8, 2.25], [8, 3.75]), line([8, 7.25], [8, 8.75]), line([8, 12.25], [8, 13.75])], 1),
)

// Three circles stacked, not crossing: the bottom left in front, the top at the back. A circle behind breaks only
// where it passes under the line of one in front (a detail gap), so the middle stays calm
add(
  "filters",
  nudge(
    [
      { type: "path", d: "M4.636 4.285 A3.5 3.5 0 0 1 11.364 4.285" },
      { type: "path", d: "M9.753 6.354 A3.5 3.5 0 1 1 9.753 13.146" },
      { type: "circle", cx: 5.4, cy: 9.75, r: 3.5 },
    ],
    0,
    0.5,
  ),
)
add("funnel-minus", [filterShape, ...badges.minus])
add("funnel-off", [filterShape, slash])

add("gallery-horizontal-end", [
  { type: "rect", x: 7.75, y: 2.75, w: 6.5, h: 10.5, r: 1.5 },
  line([4.75, 3.75], [4.75, 12.25]),
  line([1.75, 5.25], [1.75, 10.75]),
])
add(
  "gallery-vertical-end",
  turn(
    [
      { type: "rect", x: 7.75, y: 2.75, w: 6.5, h: 10.5, r: 1.5 },
      line([4.75, 3.75], [4.75, 12.25]),
      line([1.75, 5.25], [1.75, 10.75]),
    ],
    1,
  ),
)

add("layout-freeform", [
  { type: "rect", x: 1.75, y: 1.75, w: 6, h: 5.5, r: 1.5 },
  { type: "rect", x: 10.75, y: 3.25, w: 3.5, h: 4.5, r: 1 },
  { type: "rect", x: 3.75, y: 10.25, w: 10.5, h: 4, r: 1.5 },
])
// The sidebar an outline beside the main area, which holds two content lines
add("layout-main-content", [
  box,
  line([5.75, 2.75], [5.75, 13.25]),
  line([8.25, 6.5], [11.75, 6.5]),
  line([8.25, 9.5], [11.75, 9.5]),
])

add("line-dashed", [line([1.75, 8], [3.75, 8]), line([7, 8], [9, 8]), line([12.25, 8], [14.25, 8])])

// ---------- margin: a box with the margin's sides; padding: inside the frame
const marginBox: IconShape = { type: "rect", x: 5.25, y: 5.25, w: 5.5, h: 5.5, r: 1.5 }
const marginSide = {
  top: line([4.25, 1.75], [11.75, 1.75]),
  bottom: line([4.25, 14.25], [11.75, 14.25]),
  left: line([1.75, 4.25], [1.75, 11.75]),
  right: line([14.25, 4.25], [14.25, 11.75]),
}
add("margin", [marginBox, marginSide.top, marginSide.right, marginSide.bottom, marginSide.left])
add("margin-top", [marginBox, marginSide.top])
add("margin-bottom", [marginBox, marginSide.bottom])
add("margin-left", [marginBox, marginSide.left])
add("margin-right", [marginBox, marginSide.right])
add("margin-horizontal", [marginBox, marginSide.left, marginSide.right])
add("margin-vertical", [marginBox, marginSide.top, marginSide.bottom])
const padSide = {
  top: line([6.25, 4.75], [9.75, 4.75]),
  bottom: line([6.25, 11.25], [9.75, 11.25]),
  left: line([4.75, 6.25], [4.75, 9.75]),
  right: line([11.25, 6.25], [11.25, 9.75]),
}
add("square-padding", [squareOutline, padSide.top, padSide.right, padSide.bottom, padSide.left])
add("square-padding-top", [squareOutline, padSide.top])
add("square-padding-bottom", [squareOutline, padSide.bottom])
add("square-padding-left", [squareOutline, padSide.left])
add("square-padding-right", [squareOutline, padSide.right])
add("square-padding-horizontal", [squareOutline, padSide.left, padSide.right])
add("square-padding-vertical", [squareOutline, padSide.top, padSide.bottom])

// ---------- maximize / minimize window
add("maximize-app-window", [
  {
    type: "path",
    d: "M6.25 11.25 H4.25 A2.5 2.5 0 0 1 1.75 8.75 V4.25 A2.5 2.5 0 0 1 4.25 1.75 H9.75 A2.5 2.5 0 0 1 12.25 4.25 V6.25",
  },
  { type: "rect", x: 9.25, y: 9.25, w: 5, h: 5, r: 1.5 },
  line([7.25, 7.25], [4.5, 4.5]),
  { ...line([4.5, 7], [4.5, 4.5], [7, 4.5]), part: "head" },
])
add("minimize-app-window", [
  {
    type: "path",
    d: "M6.25 11.25 H4.25 A2.5 2.5 0 0 1 1.75 8.75 V4.25 A2.5 2.5 0 0 1 4.25 1.75 H9.75 A2.5 2.5 0 0 1 12.25 4.25 V6.25",
  },
  { type: "rect", x: 9.25, y: 9.25, w: 5, h: 5, r: 1.5 },
  line([4.5, 4.5], [7.25, 7.25]),
  { ...line([7.25, 4.75], [7.25, 7.25], [4.75, 7.25]), part: "head" },
])
add("menu-left", [line([2.75, 4], [13.25, 4]), line([2.75, 8], [13.25, 8]), line([2.75, 12], [8.25, 12])])
add("menu-right", [line([2.75, 4], [13.25, 4]), line([2.75, 8], [13.25, 8]), line([7.75, 12], [13.25, 12])])

add("organize-objects", [
  { type: "rect", x: 1.75, y: 1.75, w: 4.75, h: 4.75, r: 1.5 },
  { type: "rect", x: 1.75, y: 9.5, w: 4.75, h: 4.75, r: 1.5 },
  line([11.75, 2], [11.75, 14]),
  { ...line([9.5, 4.25], [11.75, 2], [14, 4.25]), part: "head" },
  { ...line([9.5, 11.75], [11.75, 14], [14, 11.75]), part: "head" },
])
add("orientation-portrait", [
  { type: "rect", x: 7, y: 1.75, w: 7.25, h: 12.5, r: 2 },
  line([3.25, 13.75], [3.25, 2.25]),
  { ...line([1.75, 3.75], [3.25, 2.25], [4.75, 3.75]), part: "head" },
])
add("orientation-landscape", [
  { type: "rect", x: 1.75, y: 7, w: 12.5, h: 7.25, r: 2 },
  line([2.25, 3.25], [13.75, 3.25]),
  { ...line([12.25, 1.75], [13.75, 3.25], [12.25, 4.75]), part: "head" },
])

// ---------- position: a squareOutline, the fill marks the spot
const positionAt = (x: number, y: number) => [squareOutline, panel(x, y, 3, 3)]
add("position-top-left", positionAt(4, 4))
add("position-top", positionAt(6.5, 4))
add("position-top-right", positionAt(9, 4))
add("position-left", positionAt(4, 6.5))
add("position-center", positionAt(6.5, 6.5))
add("position-right", positionAt(9, 6.5))
add("position-bottom-left", positionAt(4, 9))
add("position-bottom", positionAt(6.5, 9))
add("position-bottom-right", positionAt(9, 9))

// ---------- progress
add("progress-bar", [
  { type: "rect", x: 1.75, y: 5, w: 12.5, h: 6, r: 3 },
  { type: "rect", x: 4, y: 7.25, w: 4.5, h: 1.5, r: 0.75, fill: true, part: "level" },
])

add("queue", [
  { type: "rect", x: 1.75, y: 2.25, w: 12.5, h: 5.5, r: 1.5 },
  line([1.75, 10.75], [14.25, 10.75]),
  line([1.75, 13.75], [14.25, 13.75]),
])

// ---------- quick: a bolt in or on the shape
// core's bolt, scaled down around (cx, cy)
const smallBolt = (cx: number, cy: number, scale = 0.6): IconShape => ({
  type: "line",
  points: (
    [
      [9, 1.75],
      [3.25, 9.25],
      [8, 9.25],
      [7, 14.25],
      [12.75, 6.75],
      [8, 6.75],
    ] as Point[]
  ).map(([x, y]) => [Math.round((cx + (x - 8) * scale) * 4) / 4, Math.round((cy + (y - 8) * scale) * 4) / 4] as Point),
  closed: true,
  // A small mark inside a frame that reads as a silhouette
  solid: true,
})
add("quick-access", [ring, smallBolt(8, 8)])
// quick-search is text.ts's search-bolt, with the other search marks
add("quick-timer", [...shapesOf(coreIcons, "clock"), ...badges.bolt])

add("resize-x", [
  line([1.75, 2.75], [1.75, 13.25]),
  line([14.25, 2.75], [14.25, 13.25]),
  { ...line([6.25, 6.5], [4.75, 8], [6.25, 9.5]), part: "head" },
  { ...line([9.75, 6.5], [11.25, 8], [9.75, 9.5]), part: "head" },
])
add(
  "resize-y",
  turn(
    [
      line([1.75, 2.75], [1.75, 13.25]),
      line([14.25, 2.75], [14.25, 13.25]),
      { ...line([6.25, 6.5], [4.75, 8], [6.25, 9.5]), part: "head" },
      { ...line([9.75, 6.5], [11.25, 8], [9.75, 9.5]), part: "head" },
    ],
    1,
  ),
)
add("scroll-x", [
  { type: "circle", cx: 8, cy: 8, r: 1.5 },
  { ...line([3.5, 5.75], [1.75, 8], [3.5, 10.25]), part: "head" },
  { ...line([12.5, 5.75], [14.25, 8], [12.5, 10.25]), part: "head" },
])
add(
  "scroll-y",
  turn(
    [
      { type: "circle", cx: 8, cy: 8, r: 1.5 },
      { ...line([3.5, 5.75], [1.75, 8], [3.5, 10.25]), part: "head" },
      { ...line([12.5, 5.75], [14.25, 8], [12.5, 10.25]), part: "head" },
    ],
    1,
  ),
)
add("separate-x", [
  line([6.5, 2.75], [6.5, 13.25]),
  line([9.5, 2.75], [9.5, 13.25]),
  { ...line([3.5, 5.75], [1.75, 8], [3.5, 10.25]), part: "head" },
  { ...line([12.5, 5.75], [14.25, 8], [12.5, 10.25]), part: "head" },
])
add(
  "separate-y",
  turn(
    [
      line([6.5, 2.75], [6.5, 13.25]),
      line([9.5, 2.75], [9.5, 13.25]),
      { ...line([3.5, 5.75], [1.75, 8], [3.5, 10.25]), part: "head" },
      { ...line([12.5, 5.75], [14.25, 8], [12.5, 10.25]), part: "head" },
    ],
    1,
  ),
)

// scroll, the paper kind: a sheet between a top curl and a bottom roll
const scrollPaper: IconShape[] = [
  { type: "path", d: "M5.25 3.5 A1.75 1.75 0 0 0 1.75 3.5 V4.75 A0.75 0.75 0 0 0 2.5 5.5 H5.25" },
  { type: "path", d: "M3.5 1.75 H10.75 A2 2 0 0 1 12.75 3.75 V10.25" },
  {
    type: "path",
    d: "M5.25 3.5 V12.75 A1.5 1.5 0 0 0 8.25 12.75 V11.25 A1 1 0 0 1 9.25 10.25 H13.25 A1 1 0 0 1 14.25 11.25 V12.25 A2 2 0 0 1 12.25 14.25 H6.75",
  },
]
add("scroll", scrollPaper)
add("scroll-text", [...scrollPaper, line([7.75, 4.75], [10.25, 4.75]), line([7.75, 7.5], [10.25, 7.5])])

// Filled carets, like the kit's d-caret, pointing out (increase) or in (reduce) at the top edge
const cTop = (out: boolean): IconShape => ({
  ...(out ? line([6.25, 3.5], [9.75, 3.5], [8, 1.75]) : line([6.25, 1.75], [9.75, 1.75], [8, 3.5])),
  closed: true,
  solid: true,
  part: "head",
})
const sizeObj: IconShape = { type: "rect", x: 6.25, y: 6.25, w: 3.5, h: 3.5, r: 1 }
const tallBar: IconShape = { type: "rect", x: 5.75, y: 1.75, w: 4.5, h: 12.5, r: 1.5 }
add("size-increase", [
  sizeObj,
  cTop(true),
  ...turn([cTop(true)], 1),
  ...turn([cTop(true)], 2),
  ...turn([cTop(true)], 3),
])
add("size-reduce", [
  sizeObj,
  cTop(false),
  ...turn([cTop(false)], 1),
  ...turn([cTop(false)], 2),
  ...turn([cTop(false)], 3),
])
add("size-increase-x", [tallBar, ...turn([cTop(true)], 1), ...turn([cTop(true)], 3)])
add("size-increase-y", turn([tallBar, ...turn([cTop(true)], 1), ...turn([cTop(true)], 3)], 1), {})
add("size-reduce-x", [tallBar, ...turn([cTop(false)], 1), ...turn([cTop(false)], 3)])
add("size-reduce-y", turn([tallBar, ...turn([cTop(false)], 1), ...turn([cTop(false)], 3)], 1))

add("sort-vertical", [
  line([4, 2], [4, 14]),
  { ...line([1.75, 4.25], [4, 2], [6.25, 4.25]), part: "head" },
  { ...line([1.75, 11.75], [4, 14], [6.25, 11.75]), part: "head" },
  line([9.25, 5], [14.25, 5]),
  line([9.25, 8], [14.25, 8]),
  line([9.25, 11], [14.25, 11]),
])

// squareOutline axis: two brackets facing in, an axis between
const axisH = (dashed: boolean): IconShape[] => [
  { type: "path", d: "M1.75 5.25 V4.25 A2.5 2.5 0 0 1 4.25 1.75 H11.75 A2.5 2.5 0 0 1 14.25 4.25 V5.25" },
  { type: "path", d: "M1.75 10.75 V11.75 A2.5 2.5 0 0 0 4.25 14.25 H11.75 A2.5 2.5 0 0 0 14.25 11.75 V10.75" },
  ...(dashed
    ? [line([1.75, 8], [3.25, 8]), line([7.25, 8], [8.75, 8]), line([12.75, 8], [14.25, 8])]
    : [line([1.75, 8], [14.25, 8])]),
]
add("square-axis-horizontal", axisH(false))
add("square-axis-vertical", turn(axisH(false), 1))
add("square-axis-dashed-horizontal", axisH(true))
add("square-axis-dashed-vertical", turn(axisH(true), 1))

const squareDashed = shapesOf(designIcons, "square-dashed")
add("square-dashed-mouse-pointer", [...squareDashed, ...badges.pointer])
const dashedSearch: IconShape[] = [
  ...squareDashed,
  { type: "circle", cx: 7.25, cy: 7.25, r: 2.25 },
  { ...line([8.85, 8.85], [10.25, 10.25]), part: "handle" },
]
add("square-dashed-search", dashedSearch)
add("stack-perspective", [
  { ...line([7.5, 1.75], [14.25, 4], [14.25, 12], [7.5, 14.25]), closed: true, radius: 1 },
  line([4.5, 3.5], [4.5, 12.5]),
  line([1.75, 5], [1.75, 11]),
])
add("gallery-horizontal-plus", [...galleryHorizontal, ...badges.plus])
add("gallery-vertical-plus", [...galleryVertical, ...badges.plus])
const openArc: IconShape = {
  type: "path",
  d: "M1.75 14.25 V13.25 A2 2 0 0 1 3.75 11.25 H12.25 A2 2 0 0 1 14.25 13.25 V14.25",
}
// An arrow leaving or reaching an arc: no tab drawn, so they're named for what they show
add("arrow-up-from-arc", [
  openArc,
  line([8, 8.25], [8, 1.75]),
  { ...line([5.5, 4.25], [8, 1.75], [10.5, 4.25]), part: "head" },
])
add("arrow-down-to-arc", [
  openArc,
  line([8, 1.75], [8, 8.25]),
  { ...line([5.5, 5.75], [8, 8.25], [10.5, 5.75]), part: "head" },
])
const tabs: IconShape[] = [box, { ...line([6.75, 2.75], [6.75, 6.25], [14.25, 6.25]), radius: 0 }]
add("tabs", tabs)
add("tabs-plus", [...tabs, ...badges.plus])
add("tabs-minus", [...tabs, ...badges.minus])
const eye = shapesOf(coreIcons, "eye")
add("eye-plus", [...eye, ...badges.plus])
add("eye-minus", [...eye, ...badges.minus])
// Mixed tiles in two columns, named for what it draws
add("layout-masonry", [
  { type: "rect", x: 1.75, y: 1.75, w: 6.25, h: 6, r: 1.5 },
  { type: "rect", x: 1.75, y: 10.75, w: 6.25, h: 3.5, r: 1 },
  { type: "rect", x: 11, y: 3.25, w: 3.25, h: 9.5, r: 1 },
])
// The eye solid with its pupil knocked out, so it reads as an eye on the screen at 16px
add("views", [
  ...shapesOf(coreIcons, "monitor"),
  knockout(
    {
      type: "path",
      d: "M4.25 6.75 C5.25 5.1 6.5 4.25 8 4.25 C9.5 4.25 10.75 5.1 11.75 6.75 C10.75 8.4 9.5 9.25 8 9.25 C6.5 9.25 5.25 8.4 4.25 6.75 Z",
    },
    { cx: 8, cy: 6.75, r: 1.25 },
  ),
])

export const layoutIcons: IconDraft[] = [
  // Align: a guide line, bars set against it
  {
    name: "align-start-vertical",
    shapes: [line([2.25, 1.75], [2.25, 14.25]), bar(5.25, 2.75, 8.5, 3.5), bar(5.25, 9.75, 5.5, 3.5)],
  },
  {
    name: "align-end-vertical",
    shapes: [line([13.75, 1.75], [13.75, 14.25]), bar(2.25, 2.75, 8.5, 3.5), bar(5.25, 9.75, 5.5, 3.5)],
  },
  {
    name: "align-center-vertical",
    shapes: [
      line([8, 1.75], [8, 3.75]),
      line([8, 6.75], [8, 9.25]),
      line([8, 12.25], [8, 14.25]),
      bar(2.75, 3.75, 10.5, 3),
      bar(4.75, 9.25, 6.5, 3),
    ],
  },
  {
    name: "align-start-horizontal",
    shapes: [line([1.75, 2.25], [14.25, 2.25]), bar(2.75, 5.25, 3.5, 8.5), bar(9.75, 5.25, 3.5, 5.5)],
  },
  {
    name: "align-end-horizontal",
    shapes: [line([1.75, 13.75], [14.25, 13.75]), bar(2.75, 2.25, 3.5, 8.5), bar(9.75, 5.25, 3.5, 5.5)],
  },
  {
    name: "align-center-horizontal",
    shapes: [
      line([1.75, 8], [3.75, 8]),
      line([6.75, 8], [9.25, 8]),
      line([12.25, 8], [14.25, 8]),
      bar(3.75, 2.75, 3, 10.5),
      bar(9.25, 4.75, 3, 6.5),
    ],
  },
  // Justify: bars side by side along the guide
  {
    name: "align-horizontal-justify-start",
    shapes: [line([2.25, 1.75], [2.25, 14.25]), bar(5.25, 3, 3, 10), bar(11.25, 5, 3, 6)],
  },
  {
    name: "align-horizontal-justify-end",
    shapes: [line([13.75, 1.75], [13.75, 14.25]), bar(1.75, 5, 3, 6), bar(7.75, 3, 3, 10)],
  },
  {
    name: "align-horizontal-justify-center",
    shapes: [line([8, 1.75], [8, 14.25]), bar(2, 3, 3, 10), bar(11, 5, 3, 6)],
  },
  {
    name: "align-vertical-justify-start",
    shapes: [line([1.75, 2.25], [14.25, 2.25]), bar(3, 5.25, 10, 3), bar(5, 11.25, 6, 3)],
  },
  {
    name: "align-vertical-justify-end",
    shapes: [line([1.75, 13.75], [14.25, 13.75]), bar(5, 1.75, 6, 3), bar(3, 7.75, 10, 3)],
  },
  { name: "align-vertical-justify-center", shapes: [line([1.75, 8], [14.25, 8]), bar(3, 2, 10, 3), bar(5, 11, 6, 3)] },

  // App windows
  { name: "app-window", shapes: [box, appHeader] },
  { name: "app-window-plus", shapes: [box, appHeader, ...badges.plus] },
  { name: "app-window-minus", shapes: [box, appHeader, ...badges.minus] },
  { name: "app-window-mac", shapes: [box, ...macDots] },
  { name: "app-window-mac-plus", shapes: [box, ...macDots, ...badges.plus] },
  { name: "app-window-mac-minus", shapes: [box, ...macDots, ...badges.minus] },

  // Shapes
  { name: "circle-dashed", shapes: dashedRing(8, 8, 6.25, 8) },
  {
    name: "circle-dashed-check",
    shapes: [...dashedRing(8, 8, 6.25, 8), { ...line([5.25, 8.25], [7.25, 10.25], [10.75, 6]), part: "check" }],
  },
  { name: "circle-dot", shapes: [ring, dot(8, 8)] },
  { name: "circle-dot-dashed", shapes: [...dashedRing(8, 8, 6.25, 8), dot(8, 8)] },
  { name: "circle-ellipsis", shapes: [ring, dot(5, 8), dot(8, 8), dot(11, 8)] },
  { name: "circle-small", shapes: [{ type: "circle", cx: 8, cy: 8, r: 4 }] },
  {
    name: "cone",
    shapes: [
      line([2.5, 12.25], [8, 1.75], [13.5, 12.25]),
      { type: "path", d: "M2.5 12.25 A5.5 2 0 0 0 13.5 12.25 A5.5 2 0 0 0 2.5 12.25 Z" },
    ],
  },
  {
    name: "cylinder",
    shapes: [
      { type: "path", d: "M2.5 4 A5.5 2 0 1 0 13.5 4 A5.5 2 0 1 0 2.5 4 Z" },
      { type: "path", d: "M2.5 4 V12 A5.5 2 0 0 0 13.5 12 V4" },
    ],
  },
  {
    name: "cuboid",
    note: "One outline, the inner edges end on its corners so they join",
    shapes: [
      {
        type: "line",
        points: [
          [1.75, 5.25],
          [5.25, 1.75],
          [14.25, 1.75],
          [14.25, 10.75],
          [10.75, 14.25],
          [1.75, 14.25],
        ],
        closed: true,
        radius: 1,
      },
      line([1.75, 5.25], [10.75, 5.25], [14.25, 1.75]),
      line([10.75, 5.25], [10.75, 14.25]),
    ],
  },
  {
    name: "pyramid",
    shapes: [
      {
        type: "line",
        points: [
          [8, 1.5],
          [14.25, 11],
          [8, 14],
          [1.75, 11],
        ],
        closed: true,
        radius: 1,
      },
      line([8, 1.5], [8, 14]),
    ],
  },
  {
    name: "cross",
    shapes: [
      {
        type: "line",
        points: [
          [6, 1.75],
          [10, 1.75],
          [10, 6],
          [14.25, 6],
          [14.25, 10],
          [10, 10],
          [10, 14.25],
          [6, 14.25],
          [6, 10],
          [1.75, 10],
          [1.75, 6],
          [6, 6],
        ],
        closed: true,
        radius: 1,
      },
    ],
  },
  {
    name: "diamond",
    shapes: [
      {
        type: "line",
        points: [
          [8, 1.25],
          [14.75, 8],
          [8, 14.75],
          [1.25, 8],
        ],
        closed: true,
        radius: 1.5,
      },
    ],
  },
  { name: "dot", shapes: [dot(8, 8)] },
  { name: "ellipse", shapes: [{ type: "path", d: "M1.75 8 A6.25 4.5 0 1 0 14.25 8 A6.25 4.5 0 1 0 1.75 8 Z" }] },
  {
    name: "hexagon",
    shapes: [
      {
        type: "line",
        points: [
          [8, 1.75],
          [13.75, 4.75],
          [13.75, 11.25],
          [8, 14.25],
          [2.25, 11.25],
          [2.25, 4.75],
        ],
        closed: true,
        radius: 1,
      },
    ],
  },
  { name: "octagon", shapes: [octagonOutline] },
  { name: "octagon-exclamation-point", shapes: [octagonOutline, line([8, 4.75], [8, 8.5]), markDot(8, 11)] },
  { name: "octagon-pause", shapes: [octagonOutline, line([6.5, 5.5], [6.5, 10.5]), line([9.5, 5.5], [9.5, 10.5])] },
  {
    name: "pentagon",
    shapes: [
      {
        type: "line",
        points: [
          [8, 1.75],
          [14.25, 6.25],
          [11.75, 14],
          [4.25, 14],
          [1.75, 6.25],
        ],
        closed: true,
        radius: 1,
      },
    ],
  },
  {
    name: "triangle",
    shapes: nudge(
      [
        {
          type: "line",
          points: [
            [8, 1],
            [15, 13.5],
            [1, 13.5],
          ],
          closed: true,
          radius: 1.25,
        },
      ],
      0,
      0,
    ),
  },
  {
    name: "triangle-right",
    shapes: [
      {
        type: "line",
        points: [
          [13, 1],
          [13, 13],
          [1, 13],
        ],
        closed: true,
        radius: 1.5,
      },
    ],
  },
  {
    name: "squircle",
    shapes: [
      {
        type: "path",
        d: "M8 1.75 C13 1.75 14.25 3 14.25 8 C14.25 13 13 14.25 8 14.25 C3 14.25 1.75 13 1.75 8 C1.75 3 3 1.75 8 1.75 Z",
      },
    ],
  },
  {
    name: "sparkle",
    aliases: ["astroid"],
    note: "core's sparkles' large star, scaled to the keyline; astroid drew the same four-point star",
    shapes: [
      {
        type: "path",
        d: "M8 1.75 C8.5 5.5 10.5 7.5 14.25 8 C10.5 8.5 8.5 10.5 8 14.25 C7.5 10.5 5.5 8.5 1.75 8 C5.5 7.5 7.5 5.5 8 1.75 Z",
      },
    ],
  },
  {
    name: "radius",
    shapes: [{ type: "path", d: "M2.25 13.75 V8.75 A6.5 6.5 0 0 1 8.75 2.25 H13.75" }, markDot(8.75, 8.75)],
  },
  { name: "rectangle-horizontal", shapes: [rectangleHorizontal] },
  { name: "rectangle-vertical", shapes: [{ type: "rect", x: 3.25, y: 1.75, w: 9.5, h: 12.5, r: 2.5 }] },
  {
    name: "line-squiggle",
    shapes: [{ type: "path", d: "M1.75 10.5 C3.5 3.5 6 3.5 8 8 C10 12.5 12.5 12.5 14.25 5.5" }],
  },

  // Grids, columns and rows
  { name: "columns-3", shapes: [box, line([5.92, 2.75], [5.92, 13.25]), line([10.08, 2.75], [10.08, 13.25])] },
  {
    name: "columns-4",
    shapes: [
      box,
      line([4.875, 2.75], [4.875, 13.25]),
      line([8, 2.75], [8, 13.25]),
      line([11.125, 2.75], [11.125, 13.25]),
    ],
  },
  { name: "rows-3", shapes: [box, line([1.75, 6.25], [14.25, 6.25]), line([1.75, 9.75], [14.25, 9.75])] },
  {
    name: "rows-4",
    shapes: [
      squareOutline,
      line([1.75, 4.875], [14.25, 4.875]),
      line([1.75, 8], [14.25, 8]),
      line([1.75, 11.125], [14.25, 11.125]),
    ],
  },
  {
    name: "panels-left-bottom",
    shapes: [box, line([6.25, 2.75], [6.25, 13.25]), line([6.25, 9.5], [14.25, 9.5])],
  },
  {
    name: "panels-right-bottom",
    shapes: [box, line([9.75, 2.75], [9.75, 13.25]), line([1.75, 9.5], [9.75, 9.5])],
  },
  {
    name: "layout-panel-top",
    shapes: [
      { type: "rect", x: 1.75, y: 1.75, w: 12.5, h: 4.75, r: 1.5 },
      { type: "rect", x: 1.75, y: 9.5, w: 4.75, h: 4.75, r: 1.5 },
      { type: "rect", x: 9.5, y: 9.5, w: 4.75, h: 4.75, r: 1.5 },
    ],
  },
  {
    name: "layout-template",
    shapes: [
      { type: "rect", x: 1.75, y: 1.75, w: 12.5, h: 4.75, r: 1.5 },
      { type: "rect", x: 1.75, y: 9.5, w: 7, h: 4.75, r: 1.5 },
      { type: "rect", x: 11.75, y: 9.5, w: 2.5, h: 4.75, r: 1 },
    ],
  },
  {
    name: "stretch-horizontal",
    shapes: [
      { type: "rect", x: 1.75, y: 2.75, w: 12.5, h: 3.75, r: 1 },
      { type: "rect", x: 1.75, y: 9.5, w: 12.5, h: 3.75, r: 1 },
    ],
  },
  {
    name: "stretch-vertical",
    shapes: [
      { type: "rect", x: 2.75, y: 1.75, w: 3.75, h: 12.5, r: 1 },
      { type: "rect", x: 9.5, y: 1.75, w: 3.75, h: 12.5, r: 1 },
    ],
  },
  {
    name: "gallery-horizontal",
    shapes: galleryHorizontal,
  },
  {
    name: "gallery-vertical",
    shapes: galleryVertical,
  },
  {
    name: "gallery-thumbnails",
    shapes: [
      { type: "rect", x: 1.75, y: 2, w: 12.5, h: 8.5, r: 2 },
      markDot(4, 13.5),
      markDot(8, 13.5),
      markDot(12, 13.5),
    ],
  },
  { name: "grip-horizontal", shapes: [dot(3.5, 6), dot(8, 6), dot(12.5, 6), dot(3.5, 10), dot(8, 10), dot(12.5, 10)] },

  // Squares
  {
    name: "square-menu",
    shapes: [squareOutline, line([5, 5], [11, 5]), line([5, 8], [11, 8]), line([5, 11], [11, 11])],
  },
  { name: "vector-square", shapes: vectorSquare },
  {
    name: "vector-square-plus",
    shapes: [...vectorSquare, line([8, 6], [8, 10]), line([6, 8], [10, 8])],
  },
  { name: "text-tool", shapes: [...vectorSquare, ...serifT(8, 6.25, 9.75, 4)] },
  {
    name: "scan-square",
    aliases: ["fullscreen"],
    note: "In the scan family: core's scan corners around a square",
    shapes: [...shapesOf(coreIcons, "scan").slice(0, 4), { type: "rect", x: 5.25, y: 5.25, w: 5.5, h: 5.5, r: 1 }],
  },
  { name: "dock", shapes: [box, line([5, 10.25], [11, 10.25])] },

  // Panels: the fill shows the panel, the chevron which way it moves

  // Funnel: the base and its badges. core's filter is the three-line version
  { name: "funnel", shapes: [filterShape] },
  { name: "funnel-plus", shapes: [filterShape, ...badges.plus] },
  { name: "funnel-x", shapes: [filterShape, ...badges.x] },

  // Toggle with the knob off
  {
    name: "toggle-left",
    shapes: [shapesOf(coreIcons, "toggle")[0]!, { type: "circle", cx: 5.75, cy: 8, r: 1.75, fill: true, part: "knob" }],
  },

  ...roundTwo,
]
