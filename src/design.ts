import { coreIcons } from "./core.ts"
import { developmentIcons } from "./development.ts"
// Design, photography and tools
import type { IconDraft, IconShape, Point } from "./engine.ts"
import {
  badges,
  markDot,
  line,
  nudge,
  ring,
  scaled,
  slashAcross,
  solid,
  squareOutline,
  type LineShape,
  shapesOf,
} from "./kit.ts"

const round2 = (value: number) => Math.round(value * 100) / 100

const slash: IconShape = { ...line([2.75, 13.25], [13.25, 2.75]), part: "slash", cut: "left" }

// Base drawings from core.ts, so a family's variants match it. The image's sun sits a little left of core's, clear of
// the badge's cut
const image: IconShape[] = shapesOf(coreIcons, "image")
const lightbulb: IconShape[] = shapesOf(coreIcons, "lightbulb")
const pencil: IconShape[] = [
  {
    ...line([3.25, 10.25], [10.5, 3], [13, 5.5], [5.75, 12.75], [3, 13]),
    closed: true,
    radius: 1,
    radii: [undefined, undefined, undefined, undefined, 0],
  },
  line([9, 4.5], [11.5, 7]),
]
// core's layers, exactly: the bottom chevron is narrower than the top
const layers: IconShape[] = shapesOf(coreIcons, "layers")
const scanCorners: IconShape[] = shapesOf(coreIcons, "scan").slice(0, 4)

// A square of 12.5 drawn in dashes: corner arcs and one dash per side, 3 apart. (A solid top is layout.ts's border-top)
function dashedSquare(): IconShape[] {
  const lo = 1.75
  const hi = 14.25
  return [
    { type: "path", d: `M${lo} 4.25 A2.5 2.5 0 0 1 4.25 ${lo}` },
    line([7.25, lo], [8.75, lo]),
    { type: "path", d: `M11.75 ${lo} A2.5 2.5 0 0 1 ${hi} 4.25` },
    { type: "path", d: `M${hi} 11.75 A2.5 2.5 0 0 1 11.75 ${hi}` },
    line([8.75, hi], [7.25, hi]),
    { type: "path", d: `M4.25 ${hi} A2.5 2.5 0 0 1 ${lo} 11.75` },
    line([hi, 7.25], [hi, 8.75]),
    line([lo, 8.75], [lo, 7.25]),
  ]
}

// Rays around a point, from `from` to `to` away from it, at angles in degrees clockwise from 3 o'clock
const rays = (cx: number, cy: number, from: number, to: number, angles: number[]): IconShape[] =>
  angles.map((degrees) => {
    const a = (degrees * Math.PI) / 180
    return {
      ...line(
        [round2(cx + Math.cos(a) * from), round2(cy + Math.sin(a) * from)],
        [round2(cx + Math.cos(a) * to), round2(cy + Math.sin(a) * to)],
      ),
      part: "rays",
    }
  })

// Camera aperture blades: each runs along an inner hexagon's edge, from one corner out to the ring
function apertureBlades(): IconShape[] {
  const inner = 3
  const outer = 6.25
  const corner = (index: number): Point => {
    const a = ((index * 60 + 30) * Math.PI) / 180
    return [8 + Math.cos(a) * inner, 8 + Math.sin(a) * inner]
  }
  return Array.from({ length: 6 }, (_, index) => {
    const [ax, ay] = corner(index)
    const [bx, by] = corner(index + 1)
    const [dx, dy] = [bx - ax, by - ay]
    // Solve |a + t·d - c| = outer for the far t
    const [px, py] = [ax - 8, ay - 8]
    const qa = dx * dx + dy * dy
    const qb = 2 * (px * dx + py * dy)
    const qc = px * px + py * py - outer * outer
    const t = (-qb + Math.sqrt(qb * qb - 4 * qa * qc)) / (2 * qa)
    return line([round2(ax), round2(ay)], [round2(ax + dx * t), round2(ay + dy * t)])
  })
}

// A four-point sparkle, curved like core's sparkles, at any size: `r` from its center to a tip
const sparkle = (cx: number, cy: number, r: number): IconShape => {
  const a = round2(r * 0.085)
  const b = round2(r * 0.38)
  return {
    type: "path",
    d:
      `M${cx} ${cy - r} C${cx + a} ${cy - b} ${cx + b} ${cy - a} ${cx + r} ${cy} ` +
      `C${cx + b} ${cy + a} ${cx + a} ${cy + b} ${cx} ${cy + r} ` +
      `C${cx - a} ${cy + b} ${cx - b} ${cy + a} ${cx - r} ${cy} ` +
      `C${cx - b} ${cy - a} ${cx - a} ${cy - b} ${cx} ${cy - r} Z`,
    part: "sparkle",
  }
}
// Arrows through a stack cut like badges (bring-forward); corner badges come from kit.ts
const badge = (shape: IconShape): IconShape => ({ ...shape, part: "badge", cut: "around" })
// Two text lines high in the dashed square, leaving the bottom right free for a badge
const dashedText: IconShape[] = [...dashedSquare(), line([5, 6], [11, 6]), line([5, 9.25], [8.5, 9.25])]

// The animation family's object: a rounded diamond on the right, moving right
const animationObject: IconShape = {
  ...line([10, 3.75], [14.25, 8], [10, 12.25], [5.75, 8]),
  closed: true,
  radius: 1.5,
}

// Axes from one origin: y up, x right, z toward the viewer, bottom left. One axis is picked out with a head
const axisOrigin: Point = [6, 10]
const axisLines = {
  x: line(axisOrigin, [14.25, 10]),
  y: line(axisOrigin, [6, 1.75]),
  z: line(axisOrigin, [1.75, 14.25]),
}
const axisHeads = {
  x: { ...line([12, 7.75], [14.25, 10], [12, 12.25]), part: "head" } as IconShape,
  y: { ...line([3.75, 4], [6, 1.75], [8.25, 4]), part: "head" } as IconShape,
  z: { ...line([1.75, 11.25], [1.75, 14.25], [4.75, 14.25]), part: "head" } as IconShape,
}
// Dashes 1.5 long, 3 apart, running out from the origin
const axisDashes = {
  x: [line([9, 10], [10.5, 10]), line([13, 10], [14.25, 10])],
  y: [line([6, 7], [6, 5.5]), line([6, 3], [6, 1.75])],
  z: [line([3.88, 12.12], [2.46, 13.54])],
}
const axisIcon = (axis: "x" | "y" | "z", dashed: boolean): IconShape[] =>
  (["x", "y", "z"] as const).flatMap((each) =>
    each === axis ? [axisLines[each], axisHeads[each]] : dashed ? axisDashes[each] : [axisLines[each]],
  )

// split-x's two halves, from development.ts
const splitHalves: IconShape[] = developmentIcons.find((icon) => icon.name === "split-x")!.shapes.slice(0, 2)

const panorama: IconShape = {
  type: "path",
  d: "M1.75 4.5 C1.75 3.5 2.6 2.9 3.5 3.2 C6.5 4.2 9.5 4.2 12.5 3.2 C13.4 2.9 14.25 3.5 14.25 4.5 V11.5 C14.25 12.5 13.4 13.1 12.5 12.8 C9.5 11.8 6.5 11.8 3.5 12.8 C2.6 13.1 1.75 12.5 1.75 11.5 Z",
}

// A big mountain in front and a small one behind as one outline: the small one's flank runs down into the big one's,
// so the sizes read at a glance
const imageDepth: IconShape[] = [
  {
    ...line([1.75, 13.25], [5.75, 5.75], [8.82, 11.51], [11.5, 7.5], [14.25, 13.25]),
    closed: true,
    radius: 1,
    radii: [1, 1, 0.5, 1, 1],
  },
]

const brokenSquare = (x: number, y: number, size: number): IconShape[] => {
  const r = 2
  const right = x + size
  const bottom = y + size
  return [
    { type: "path", d: `M${x} ${y + 3.5} V${y + r} A${r} ${r} 0 0 1 ${x + r} ${y} H${x + 3.5}` },
    { type: "path", d: `M${right - 3.5} ${y} H${right - r} A${r} ${r} 0 0 1 ${right} ${y + r} V${y + 2}` },
    { type: "path", d: `M${x + 2} ${bottom} H${x + r} A${r} ${r} 0 0 1 ${x} ${bottom - r} V${bottom - 3.5}` },
  ]
}

// Drawn upright, then turned clockwise by `degrees` around the canvas center: tools that lie on the diagonal
export const box = (x: number, y: number, w: number, h: number, r: number): LineShape => ({
  ...line([x, y], [x + w, y], [x + w, y + h], [x, y + h]),
  closed: true,
  radius: r,
})
export function tilt(shapes: IconShape[], degrees = 45): IconShape[] {
  const a = (degrees * Math.PI) / 180
  const move = ([x, y]: Point): Point => [
    round2(8 + (x - 8) * Math.cos(a) - (y - 8) * Math.sin(a)),
    round2(8 + (x - 8) * Math.sin(a) + (y - 8) * Math.cos(a)),
  ]
  return shapes.map((shape) => {
    if (shape.type === "line") return { ...shape, points: shape.points.map(move) }
    if (shape.type === "circle") {
      const [cx, cy] = move([shape.cx, shape.cy])
      return { ...shape, cx, cy }
    }
    if (shape.type === "path") {
      // Absolute M, L, C and A only (no H or V): points turn, an arc's radii and flags stay
      const tokens = shape.d.match(/[A-Za-z]|-?\d*\.?\d+/g) ?? []
      const out: string[] = []
      let command = ""
      let index = 0
      const take = () => Number(tokens[index++])
      while (index < tokens.length) {
        if (/[A-Za-z]/.test(tokens[index]!)) {
          command = tokens[index++]!
          out.push(command)
          continue
        }
        if (command === "A") out.push(String(take()), String(take()), String(take()), String(take()), String(take()))
        out.push(...move([take(), take()]).map(String))
      }
      return { ...shape, d: out.join(" ").replace(/([A-Za-z]) /g, "$1") }
    }
    return shape
  })
}

// Drawn upright and turned: the handle into a binding, and bristles that fan out wide, two strands showing
const broom: IconShape[] = nudge(
  scaled(
    tilt([
      line([8, -0.75], [8, 5.5]),
      box(6, 5.5, 4, 2, 0.75),
      { ...line([6.25, 7.5], [9.75, 7.5], [12.5, 15.25], [3.5, 15.25]), closed: true, radius: 1, radii: [0, 0, 1, 1] },
      line([7, 10.5], [6.5, 15.25]),
      line([9, 10.5], [9.5, 15.25]),
    ]),
    0.85,
    [8, 8],
  ),
  0.75,
  -0.75,
)

export const designIcons: IconDraft[] = [
  // Images
  { name: "image-plus", shapes: [...image, ...badges.plus] },
  { name: "image-minus", shapes: [...image, ...badges.minus] },
  { name: "image-up", shapes: [...image, ...badges.up] },
  { name: "image-down", shapes: [...image, ...badges.down] },
  { name: "image-play", shapes: [...image, ...badges.play] },
  // Scaled around the far corner, so the sparkle keeps clear of the sun instead of cutting it into a hook
  { name: "image-sparkle", shapes: [...image, ...scaled(badges.sparkle, 0.75, [9.8125, 9.8125])] },
  {
    name: "images",
    shapes: [
      { type: "rect", x: 4.75, y: 4.75, w: 9.5, h: 9.5, r: 2 },
      { type: "circle", cx: 11.25, cy: 7.75, r: 1, part: "sun" },
      { ...line([5.25, 12.5], [7.5, 10.25], [10.75, 13.75]), radius: 0.75 },
      { ...line([1.75, 11.25], [1.75, 1.75], [11.25, 1.75]), radius: 2 },
    ],
  },

  // Off states
  // The base stays where its plain icon has it; only the slash moves
  { name: "lightbulb-off", shapes: [...lightbulb, slash] },
  // The pencil lies along the usual slash, so this one runs the other way
  { name: "pencil-off", shapes: [...pencil, slashAcross] },
  {
    name: "flashlight",
    shapes: [
      {
        ...line(
          [3.75, 1.75],
          [12.25, 1.75],
          [12.25, 4],
          [10.25, 7],
          [10.25, 14.25],
          [5.75, 14.25],
          [5.75, 7],
          [3.75, 4],
        ),
        closed: true,
        radius: 1,
      },
      line([3.75, 4], [12.25, 4]),
      line([8, 9.25], [8, 10.75]),
    ],
  },
  // Layers
  { name: "layers-plus", shapes: [...layers, ...badges.plus] },
  { name: "layers-minus", shapes: [...layers, ...badges.minus] },
  { name: "layers-arrow-up", shapes: [...layers, ...badges.up] },
  { name: "layers-arrow-down", shapes: [...layers, ...badges.down] },

  // Scanning and focus
  {
    name: "scan-circle",
    aliases: ["focus"],
    shapes: [...scanCorners, { type: "circle", cx: 8, cy: 8, r: 2.25 }],
  },
  {
    name: "scan-eye",
    aliases: ["view"],
    shapes: [
      ...scanCorners,
      {
        type: "path",
        d: "M4.75 8 C5.5 6.25 6.6 5.25 8 5.25 C9.4 5.25 10.5 6.25 11.25 8 C10.5 9.75 9.4 10.75 8 10.75 C6.6 10.75 5.5 9.75 4.75 8 Z",
      },
      markDot(8, 8),
    ],
  },
  {
    name: "scan-search",
    shapes: [
      ...scanCorners,
      { type: "circle", cx: 7.5, cy: 7.5, r: 2.25 },
      { ...line([9.25, 9.25], [11, 11]), part: "handle" },
    ],
  },
  {
    name: "crosshair",
    shapes: [
      ring,
      line([8, 1.75], [8, 5]),
      line([14.25, 8], [11, 8]),
      line([8, 14.25], [8, 11]),
      line([1.75, 8], [5, 8]),
    ],
  },
  { name: "aperture", shapes: [ring, ...apertureBlades()] },

  // Dashed squares
  { name: "square-dashed", shapes: dashedSquare() },
  {
    name: "square-dashed-plus",
    shapes: [...dashedSquare(), line([8, 5.25], [8, 10.75]), line([5.25, 8], [10.75, 8])],
  },
  { name: "square-dashed-x", shapes: [...dashedSquare(), line([6, 6], [10, 10]), line([10, 6], [6, 10])] },

  // Arranging shapes
  {
    name: "crop",
    shapes: [
      { ...line([4.25, 1.75], [4.25, 11.75], [14.25, 11.75]), radius: 1 },
      { ...line([1.75, 4.25], [11.75, 4.25], [11.75, 14.25]), radius: 1 },
    ],
  },
  {
    name: "frame",
    shapes: [
      line([1.75, 4.75], [14.25, 4.75]),
      line([1.75, 11.25], [14.25, 11.25]),
      line([4.75, 1.75], [4.75, 14.25]),
      line([11.25, 1.75], [11.25, 14.25]),
    ],
  },
  {
    name: "component",
    shapes: [
      { ...line([8, 1.75], [10.25, 4], [8, 6.25], [5.75, 4]), closed: true, radius: 0.75 },
      { ...line([12, 5.75], [14.25, 8], [12, 10.25], [9.75, 8]), closed: true, radius: 0.75 },
      { ...line([8, 9.75], [10.25, 12], [8, 14.25], [5.75, 12]), closed: true, radius: 0.75 },
      { ...line([4, 5.75], [6.25, 8], [4, 10.25], [1.75, 8]), closed: true, radius: 0.75 },
    ],
  },
  {
    name: "blend",
    shapes: [
      { type: "circle", cx: 6.25, cy: 6.25, r: 4.5 },
      { type: "circle", cx: 9.75, cy: 9.75, r: 4.5 },
    ],
  },
  {
    name: "bring-to-front",
    shapes: [
      { type: "rect", x: 1.75, y: 1.75, w: 6, h: 6, r: 1.5 },
      { type: "rect", x: 8.25, y: 8.25, w: 6, h: 6, r: 1.5 },
      { type: "rect", x: 5.5, y: 5.5, w: 5, h: 5, r: 1.5, cut: "around", part: "front" },
    ],
  },
  {
    name: "send-to-back",
    shapes: [
      { type: "rect", x: 4.25, y: 4.25, w: 7.5, h: 7.5, r: 1.5, part: "back" },
      { type: "rect", x: 1.75, y: 1.75, w: 5, h: 5, r: 1.5, cut: "around" },
      { type: "rect", x: 9.25, y: 9.25, w: 5, h: 5, r: 1.5, cut: "around" },
    ],
  },
  {
    name: "squares-unite",
    shapes: [
      {
        ...line(
          [1.75, 1.75],
          [10.25, 1.75],
          [10.25, 5.75],
          [14.25, 5.75],
          [14.25, 14.25],
          [5.75, 14.25],
          [5.75, 10.25],
          [1.75, 10.25],
        ),
        closed: true,
        radius: 2,
        radii: [undefined, undefined, 1, undefined, undefined, undefined, 1],
      },
    ],
  },

  {
    name: "squares-intersect",
    shapes: [
      { type: "rect", x: 1.75, y: 1.75, w: 8.5, h: 8.5, r: 2 },
      { type: "rect", x: 5.75, y: 5.75, w: 8.5, h: 8.5, r: 2 },
    ],
  },

  // Layouts
  {
    name: "layout-dashboard",
    shapes: [
      { type: "rect", x: 1.75, y: 1.75, w: 4.75, h: 6, r: 1.5 },
      { type: "rect", x: 1.75, y: 10.75, w: 4.75, h: 3.5, r: 1 },
      { type: "rect", x: 9.5, y: 1.75, w: 4.75, h: 3.5, r: 1 },
      { type: "rect", x: 9.5, y: 8.25, w: 4.75, h: 6, r: 1.5 },
    ],
  },
  {
    name: "layout-grid-circles",
    shapes: [
      { type: "circle", cx: 4, cy: 4, r: 2.25 },
      { type: "circle", cx: 12, cy: 4, r: 2.25 },
      { type: "circle", cx: 4, cy: 12, r: 2.25 },
      { type: "circle", cx: 12, cy: 12, r: 2.25 },
    ],
  },
  {
    name: "layout-list",
    shapes: [
      { type: "rect", x: 1.75, y: 1.75, w: 4.5, h: 4.5, r: 1.5 },
      { type: "rect", x: 1.75, y: 9.75, w: 4.5, h: 4.5, r: 1.5 },
      line([9.25, 4], [14.25, 4]),
      line([9.25, 12], [14.25, 12]),
    ],
  },
  {
    name: "layout-panel-left",
    shapes: [
      { type: "rect", x: 1.75, y: 1.75, w: 4.75, h: 12.5, r: 1.5 },
      { type: "rect", x: 9.5, y: 1.75, w: 4.75, h: 4.75, r: 1.5 },
      { type: "rect", x: 9.5, y: 9.5, w: 4.75, h: 4.75, r: 1.5 },
    ],
  },

  // Tools
  {
    name: "magnet",
    shapes: [
      { type: "path", d: "M2.25 2.25 H6 V8 A2 2 0 0 0 10 8 V2.25 H13.75 V8 A5.75 5.75 0 0 1 2.25 8 Z" },
      line([2.25, 5.25], [6, 5.25]),
      line([10, 5.25], [13.75, 5.25]),
    ],
  },
  {
    name: "palette",
    shapes: [
      {
        type: "path",
        d: "M8 14.25 A6.25 6.25 0 1 1 14.25 8 C14.25 9.75 12.75 10.25 11.5 10.25 H10.5 A1.5 1.5 0 0 0 9.25 12.5 C9.6 13.25 9 14.25 8 14.25 Z",
      },
      // Evenly spaced along the upper left, clear of the thumb hole
      markDot(4.75, 8.25),
      markDot(6, 5),
      markDot(9.5, 4.5),
    ],
  },
  {
    name: "pen-tool",
    shapes: [
      { ...line([8, 1.75], [12.5, 7], [10.5, 11.25], [5.5, 11.25], [3.5, 7]), closed: true, radius: 0.75, radii: [0] },
      line([8, 1.75], [8, 5.75]),
      { type: "circle", cx: 8, cy: 7, r: 1.25 },
      line([5.5, 14.25], [10.5, 14.25]),
    ],
  },
  {
    name: "ruler",
    shapes: [
      { type: "rect", x: 1.75, y: 4.75, w: 12.5, h: 6.5, r: 1.5 },
      line([4.75, 4.75], [4.75, 7]),
      line([8, 4.75], [8, 8]),
      line([11.25, 4.75], [11.25, 7]),
    ],
  },
  {
    name: "stamp",
    shapes: [
      {
        type: "path",
        d: "M6.25 8.25 V7.25 C6.25 6.25 5.25 5.5 5.25 4.5 A2.75 2.75 0 0 1 10.75 4.5 C10.75 5.5 9.75 6.25 9.75 7.25 V8.25",
      },
      { type: "rect", x: 2.75, y: 8.25, w: 10.5, h: 3, r: 1 },
      line([2.75, 14.25], [13.25, 14.25]),
    ],
  },
  {
    name: "toolbox",
    shapes: [
      { type: "rect", x: 1.75, y: 5.25, w: 12.5, h: 8.5, r: 2 },
      { type: "path", d: "M5.75 5.25 V3.75 A1.5 1.5 0 0 1 7.25 2.25 H8.75 A1.5 1.5 0 0 1 10.25 3.75 V5.25" },
      line([1.75, 9.25], [14.25, 9.25]),
    ],
  },
  {
    name: "paint-roller",
    shapes: [
      { type: "rect", x: 1.75, y: 1.75, w: 10.5, h: 3.5, r: 1 },
      { ...line([12.25, 3.5], [14.25, 3.5], [14.25, 8.25], [8, 8.25], [8, 10.25]), radius: 1 },
      { type: "rect", x: 6.75, y: 10.25, w: 2.5, h: 4, r: 1 },
    ],
  },
  {
    name: "hammer",
    note: "A short head with a flat face and a wedge, handle under its middle, turned 45° and centered on what it draws",
    shapes: [
      {
        type: "line",
        points: [
          [8.38, 1.86],
          [12.62, 6.11],
          [13.15, 9.82],
          [12.44, 10.53],
          [6.08, 4.16],
        ],
        closed: true,
        radii: [1, 0.75, 0.5, 0.5, 1],
      },
      {
        type: "line",
        points: [
          [8.38, 6.46],
          [2.37, 12.47],
          [4.13, 14.24],
          [10.14, 8.23],
        ],
        radius: 1.25,
      },
    ],
  },
  {
    name: "wand",
    note: "Five rays fan out from the wand's tip, all the same length and distance",
    shapes: [line([2.5, 13.25], [9.25, 6.5]), ...rays(9.25, 6.5, 2.5, 4, [-135, -90, -45, 0, 45])],
  },
  {
    name: "wand-sparkles",
    shapes: [
      line([2.25, 13.75], [7, 9]),
      {
        type: "path",
        d: "M11 2.25 C11.3 4.2 11.8 4.7 13.75 5 C11.8 5.3 11.3 5.8 11 7.75 C10.7 5.8 10.2 5.3 8.25 5 C10.2 4.7 10.7 4.2 11 2.25 Z",
        part: "sparkle",
        solid: true,
      },
    ],
  },
  {
    name: "spline",
    shapes: [
      { type: "circle", cx: 3.75, cy: 12.25, r: 1.75 },
      { type: "circle", cx: 12.25, cy: 3.75, r: 1.75 },
      { type: "path", d: "M5.5 12.25 C9.5 12.25 6.5 3.75 10.5 3.75" },
    ],
  },
  {
    name: "line-style",
    shapes: [
      line([2.75, 3.5], [13.25, 3.5]),
      line([2.75, 8], [4.75, 8]),
      line([7, 8], [9, 8]),
      line([11.25, 8], [13.25, 8]),
      markDot(3, 12.5),
      markDot(6.33, 12.5),
      markDot(9.67, 12.5),
      markDot(13, 12.5),
    ],
  },
  {
    name: "axis-3d",
    shapes: nudge(
      [{ ...line([3.25, 2.25], [3.25, 12.75], [13.75, 12.75]), radius: 1 }, line([3.25, 12.75], [8.5, 7.5])],
      -0.5,
      0.5,
    ),
  },
  {
    name: "lasso",
    note: "The loop closes in a knot, the rope hangs from it",
    shapes: [
      { type: "path", d: "M4.7 9.28 A5.75 4 0 1 1 7.5 9.98" },
      { ...markDot(4.7, 9.28), part: "knot" },
      { type: "path", d: "M4.7 9.28 C4.25 11 4.75 12.75 6.25 14.25" },
    ],
  },

  // Animation
  {
    name: "animation",
    note: "An object moving right, its trail a chevron parallel to its back",
    shapes: nudge([animationObject, line([5.25, 4], [1.75, 8], [5.25, 12])], 0.25, 0),
  },
  {
    name: "animation-fast",
    note: "Three speed lines close behind the object, following its edge",
    // A detail gap (0.75) from the diamond's edge, the middle one reaching furthest back, like circle-speed-lines
    shapes: nudge(
      [animationObject, line([3, 5.25], [5.75, 5.25]), line([1.75, 8], [4.5, 8]), line([3, 10.75], [5.75, 10.75])],
      0.25,
      0,
    ),
  },
  {
    name: "animation-bounce",
    shapes: [
      { type: "path", d: "M2.25 2.25 C2.75 8 4.25 13.25 6.25 13.25 C7.75 13.25 8.75 10.75 9.5 8.5" },
      { type: "circle", cx: 11.75, cy: 4.75, r: 2, part: "ball" },
    ],
  },

  // Axes
  { name: "axis-x", shapes: axisIcon("x", false) },
  { name: "axis-y", shapes: axisIcon("y", false) },
  { name: "axis-z", shapes: axisIcon("z", false) },
  { name: "axis-dotted-x", shapes: axisIcon("x", true) },
  { name: "axis-dotted-y", shapes: axisIcon("y", true) },
  { name: "axis-dotted-z", shapes: axisIcon("z", true) },

  // Shapes and layers
  {
    name: "bring-forward",
    note: "An arrow rises out of a layer",
    shapes: [
      { ...line([8, 7.25], [14.25, 10.75], [8, 14.25], [1.75, 10.75]), closed: true, radius: 1 },
      badge(line([8, 10.25], [8, 1.75])),
      badge({ ...line([5.5, 4.25], [8, 1.75], [10.5, 4.25]), part: "head" }),
    ],
  },
  {
    name: "send-backward",
    note: "An arrow sinks into a layer",
    shapes: [
      { ...line([8, 7.25], [14.25, 10.75], [8, 14.25], [1.75, 10.75]), closed: true, radius: 1 },
      badge(line([8, 1.75], [8, 10.25])),
      badge({ ...line([5.5, 7.75], [8, 10.25], [10.5, 7.75]), part: "head" }),
    ],
  },
  {
    name: "layer-replace",
    note: "A layer drops onto the corners of the one it replaces",
    shapes: [...brokenSquare(1.75, 1.75, 9), { type: "rect", x: 5.25, y: 5.25, w: 9, h: 9, r: 2, cut: "around" }],
  },
  {
    name: "vector",
    note: "A pen path: a round arch over its anchor, the anchor's handle with a dot at each end, a node at each end",
    // The arch falls evenly from the anchor (an ellipse arc) and ends on the top edges of its two end nodes
    shapes: [
      { type: "path", d: "M3.254 10.75 A4.75 6 0 0 1 6.5 4.807" },
      { type: "path", d: "M9.5 4.807 A4.75 6 0 0 1 12.746 10.75" },
      { type: "rect", x: 2.004, y: 10.75, w: 2.5, h: 2.5, r: 0.625 },
      { type: "rect", x: 11.496, y: 10.75, w: 2.5, h: 2.5, r: 0.625 },
      { type: "rect", x: 6.5, y: 3, w: 3, h: 3, r: 0.75 },
      line([3.75, 4.5], [6.5, 4.5]),
      line([9.5, 4.5], [12.25, 4.5]),
      { type: "circle", cx: 2.75, cy: 4.5, r: 1, fill: true },
      { type: "circle", cx: 13.25, cy: 4.5, r: 1, fill: true },
    ],
  },
  {
    name: "scaling",
    note: "The frame open at its top right, an arrow from a small corner inside out to that corner",
    shapes: [
      {
        type: "path",
        d: "M7.75 1.75 H4.25 A2.5 2.5 0 0 0 1.75 4.25 V11.75 A2.5 2.5 0 0 0 4.25 14.25 H11.75 A2.5 2.5 0 0 0 14.25 11.75 V8.25",
      },
      line([9.75, 9.75], [6.25, 9.75], [6.25, 6.25]),
      line([6.25, 9.75], [14.25, 1.75]),
      { ...line([10.75, 1.75], [14.25, 1.75], [14.25, 5.25]), part: "head" },
    ],
  },
  {
    name: "mirror-x",
    note: "split-x's halves around a dashed mirror axis",
    // Three dashes from the top to the bottom edge, so the axis runs past both halves alike
    shapes: [...splitHalves, line([8, 1.75], [8, 4]), line([8, 6.75], [8, 9.25]), line([8, 12], [8, 14.25])],
  },

  // Crop

  // Color
  {
    name: "contrast",
    // The lit half filled without a stroke, so it ends exactly on the centre line; radius 4.625 keeps its outer edge where
    // the solid version had it
    shapes: [ring, { type: "path", d: "M8 3.375 A4.625 4.625 0 0 1 8 12.625 Z", fill: true }],
  },
  {
    name: "gradient",
    // A dither filling the square edge to edge, 5 × 5 cells thinning left to right: solid, checker, sparse. One path
    // with no stroke, so no seams show between cells; the edge cells reach 0.3 under the frame
    note: "A square filled with a dither that fades from solid on the left to empty on the right",
    shapes: [
      squareOutline,
      {
        type: "path",
        d: "M2.075 2.075 H4.625 V4.625 H2.075 Z M4.625 2.075 H6.875 V4.625 H4.625 Z M9.125 2.075 H11.375 V4.625 H9.125 Z M2.075 4.625 H4.625 V6.875 H2.075 Z M6.875 4.625 H9.125 V6.875 H6.875 Z M2.075 6.875 H4.625 V9.125 H2.075 Z M4.625 6.875 H6.875 V9.125 H4.625 Z M9.125 6.875 H11.375 V9.125 H9.125 Z M2.075 9.125 H4.625 V11.375 H2.075 Z M6.875 9.125 H9.125 V11.375 H6.875 Z M2.075 11.375 H4.625 V13.925 H2.075 Z M4.625 11.375 H6.875 V13.925 H4.625 Z M9.125 11.375 H11.375 V13.925 H9.125 Z",
        fill: true,
      },
    ],
  },
  {
    name: "opacity",
    note: "gradient's square, its top left corner dissolving into a checker of dots",
    // The same frame as gradient; dots 1.5 apart on every other point, a detail gap inside the frame, up to its middle
    shapes: [
      squareOutline,
      ...(
        [
          [3.75, 3.75],
          [3.75, 6.75],
          [3.75, 9.75],
          [5.25, 5.25],
          [5.25, 8.25],
          [6.75, 3.75],
          [6.75, 6.75],
          [8.25, 5.25],
          [9.75, 3.75],
        ] as Point[]
      ).map(([x, y]) => markDot(x, y)),
    ],
  },
  {
    name: "pipette",
    note: "Drawn upright and turned: a bulb, a collar, and a tube down to its tip",
    shapes: nudge(
      tilt([
        box(6.5, 0.25, 3, 4, 1.5),
        line([4.75, 4.25], [11.25, 4.25]),
        { ...line([6.5, 4.25], [6.5, 12], [8, 14.75], [9.5, 12], [9.5, 4.25]), radius: 0.75 },
      ]),
      -0.75,
      0.75,
    ),
  },
  {
    name: "swatch-book",
    shapes: [
      { type: "rect", x: 1.75, y: 1.75, w: 5, h: 12.5, r: 2 },
      markDot(4.25, 11.25),
      { type: "path", d: "M6.75 5.5 L8.6 3.65 A1.5 1.5 0 0 1 10.7 3.65 L12.35 5.3 A1.5 1.5 0 0 1 12.35 7.4 L6.75 13" },
      { type: "path", d: "M8.75 14.25 H12.75 A1.5 1.5 0 0 0 14.25 12.75 V11.25 A1.5 1.5 0 0 0 12.75 9.75 H12" },
    ],
  },

  // Paint
  {
    name: "paint-bucket",
    // The fill tool's square bucket on its side, built upright and turned: a straight rim, rounded bottom corners, the
    // handle a line across the back wall, which meets it from the rim side and keeps 1.5 clear below, like a slash;
    // a drop falls from the open side
    note: "A square bucket tipped over, its handle across the back wall, a drop falling from it",
    shapes: [
      { type: "path", d: "M5.236 3.305 L6.918 1.623 L12.627 7.333" },
      {
        type: "path",
        d: "M3.384 5.157 L2.548 5.993 A1.9 1.9 0 0 0 2.548 8.682 L5.569 11.702 A1.9 1.9 0 0 0 8.257 11.702 L12.627 7.333",
      },
      {
        type: "line",
        points: [
          [7.753, 5.822],
          [3.555, 1.623],
        ],
      },
      {
        type: "path",
        d: "M12.75 9.5 C12.75 9.5 14.25 11.15 14.25 12.25 A1.5 1.5 0 0 1 11.25 12.25 C11.25 11.15 12.75 9.5 12.75 9.5 Z",
      },
    ],
  },
  {
    name: "brush",
    // An artist's brush on the diagonal: a slim hollow handle, and the tip pressed onto the paper, its left edge an S
    // (bulging under the ferrule, dipping in, flicking out into the point). Built upright, turned and centred once
    note: "An artist's brush, its tip pressed down: an S along one edge, flicking out into a point",
    shapes: nudge(
      [
        { ...line([13.07, 2.26], [14.49, 3.68], [7.59, 10.57], [6.18, 9.16]), closed: true, radius: 1 },
        {
          type: "path",
          d: "M6.14 9.12 L7.63 10.61 C7.38 12.09 6.22 13.41 4.78 13.7 C3.67 13.83 2.63 13.38 1.39 12.14 C2.55 12.46 2.92 12.09 3.34 11.28 C3.62 9.82 4.66 9.12 6.14 9.12 Z",
        },
      ],
      0.25,
      0,
    ),
  },
  {
    name: "paintbrush",
    // The wide flat brush for walls (brush is the artist's): a handle, a wide ferrule band, and a flat block of bristles
    // flaring a little, with one split. Built upright, turned to the diagonal and centred once
    note: "A wide flat brush for walls: handle, ferrule band, a flat bristle block with a split",
    shapes: [
      {
        type: "line",
        points: [
          [12.7, 1.89],
          [14.11, 3.3],
          [10.76, 6.66],
          [9.34, 5.24],
        ],
        closed: true,
        radius: 1,
      },
      {
        type: "line",
        points: [
          [7.75, 3.65],
          [12.35, 8.25],
          [10.76, 9.84],
          [6.16, 5.24],
        ],
        closed: true,
        radius: 0.75,
      },
      {
        type: "path",
        d: "M6.34 5.42 L2.27 8.78 A1.5 1.5 0 0 0 2.27 10.9 L5.1 13.73 A1.5 1.5 0 0 0 7.22 13.73 L10.58 9.66",
      },
      {
        type: "line",
        points: [
          [4.57, 13.2],
          [6.34, 11.43],
        ],
      },
    ],
  },
  {
    name: "brush-cleaning",
    note: "A flat brush upright, the handle on top, its bristles spread apart",
    shapes: [
      { type: "path", d: "M6.5 7.25 V3.25 A1.5 1.5 0 0 1 9.5 3.25 V7.25" },
      { type: "rect", x: 2.75, y: 7.25, w: 10.5, h: 2.5, r: 1 },
      { ...line([3.75, 9.75], [2.75, 14.25], [13.25, 14.25], [12.25, 9.75]), radius: 1 },
      line([6.5, 14.25], [6.5, 12.25]),
      line([9.5, 14.25], [9.5, 12.25]),
    ],
  },
  {
    name: "broom",
    note: "Drawn upright and turned: the handle, a band, and bristles that flare out",
    shapes: broom,
  },
  { name: "broom-sparkle", shapes: [...broom, solid(sparkle(3.75, 3.75, 2))] },

  // Measuring
  {
    name: "measure",
    note: "A tape measure: the case, and the tape pulled out with its ticks",
    shapes: [
      { type: "circle", cx: 6.25, cy: 7, r: 4.5 },
      { type: "circle", cx: 6.25, cy: 7, r: 1.25 },
      // The tape runs out from under the case, its ticks hanging down long and short, its end tab long
      { ...line([6.25, 11.5], [14.25, 11.5], [14.25, 14]), radius: 0.5 },
      line([9.25, 11.5], [9.25, 14]),
      line([11.75, 11.5], [11.75, 13]),
    ],
  },
  {
    name: "ruler-dimension-line",
    shapes: [
      line([2.25, 3.75], [13.75, 3.75]),
      line([1.75, 1.75], [1.75, 5.75]),
      line([14.25, 1.75], [14.25, 5.75]),
      { type: "rect", x: 1.75, y: 8.75, w: 12.5, h: 5.5, r: 1.5 },
      line([5, 8.75], [5, 10.75]),
      line([8, 8.75], [8, 11.5]),
      line([11, 8.75], [11, 10.75]),
    ],
  },
  {
    name: "decimals-arrow-right",
    note: "One more decimal: .00 above an arrow",
    shapes: nudge(
      [
        markDot(2.75, 5.75),
        { type: "rect", x: 5.25, y: 2.25, w: 3, h: 4.5, r: 1.5 },
        { type: "rect", x: 11.25, y: 2.25, w: 3, h: 4.5, r: 1.5 },
        line([2.75, 12], [13.75, 12]),
        { ...line([11.5, 9.75], [13.75, 12], [11.5, 14.25]), part: "head" },
      ],
      -0.25,
      -0.25,
    ),
  },

  // Images
  { name: "image-depth", shapes: [...imageDepth, markDot(12.5, 3.25)] },
  { name: "panorama", shapes: [panorama] },
  {
    name: "panorama-image",
    shapes: [
      panorama,
      { type: "circle", cx: 10.5, cy: 6.5, r: 1 },
      // Both ends of the mountain land on the frame: the left side and the curved bottom
      { ...line([1.75, 10.5], [5.25, 7], [10.54, 12.29]), radius: 0.75 },
    ],
  },
  {
    name: "light-spark",
    note: "Light bursting from a point: long rays straight, short ones on the diagonals",
    shapes: [markDot(8, 8), ...rays(8, 8, 3, 6.25, [0, 90, 180, 270]), ...rays(8, 8, 3, 4.75, [45, 135, 225, 315])],
  },

  // Design files

  // Dashed squares
  {
    name: "square-dashed-up",
    shapes: [
      ...dashedSquare(),
      line([8, 10.75], [8, 5.25]),
      { ...line([5.75, 7.5], [8, 5.25], [10.25, 7.5]), part: "head" },
    ],
  },
  {
    name: "square-dashed-down",
    shapes: [
      ...dashedSquare(),
      line([8, 5.25], [8, 10.75]),
      { ...line([5.75, 8.5], [8, 10.75], [10.25, 8.5]), part: "head" },
    ],
  },
  { name: "square-dashed-minus", shapes: [...dashedSquare(), line([5.25, 8], [10.75, 8])] },
  {
    name: "square-dashed-text",
    shapes: [...dashedSquare(), line([5, 5.25], [11, 5.25]), line([5, 8], [11, 8]), line([5, 10.75], [8.75, 10.75])],
  },
  { name: "square-dashed-text-plus", shapes: [...dashedText, ...badges.plus] },
  { name: "square-dashed-text-minus", shapes: [...dashedText, ...badges.minus] },
  {
    name: "square-dashed-text-x",
    shapes: [...dashedText, ...badges.x],
  },
  { name: "square-dashed-sparkle", shapes: [...dashedSquare(), solid(sparkle(8, 8, 3.25))] },
  {
    name: "square-dashed-pointer",
    shapes: [...dashedSquare(), ...badges.pointer],
  },
]
