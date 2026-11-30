// The icon engine: a few primitives on the 16-unit icon grid, turned into SVG. Every icon in src/ is made of these
// shapes, and scripts/icon-build.ts writes them out as the kit's d-icon-* components.
export type Point = [number, number]

interface Base {
  /** Names the part for animation, e.g. a trash can's `lid` */
  part?: string
  /**
   * Cuts 1.5 out of every shape drawn before it: `around` all round (badges, stacked icons), `left` or `right` along
   * one side of a straight line, seen in its drawing direction (slashes)
   */
  cut?: "around" | "left" | "right"
  /** Filled inside its stroke: same outer edge as the line version, for small closed marks (a badge's bolt or heart) */
  solid?: boolean
  /** A cutting shape that lies under later cutters (the figure behind in a users badge): later cuts trim it too */
  under?: boolean
}

export type IconShape = Base &
  (
    | {
        type: "line"
        points: Point[]
        closed?: boolean
        radius?: number
        /** Per-point radius where a corner needs its own, e.g. a file's fold; falls back to `radius` */
        radii?: (number | undefined)[]
        /** Filled with no stroke: the points are the outer edge, corners stay sharp (a bolt's wedges) */
        fill?: boolean
      }
    | { type: "rect"; x: number; y: number; w: number; h: number; r: number; fill?: boolean }
    | { type: "circle"; cx: number; cy: number; r: number; fill?: boolean }
    | {
        type: "path"
        d: string
        /** Filled with no stroke: the path is the outer edge (a shield's lit half, exactly to its centre line) */
        fill?: boolean
      }
  )

export interface IconDraft {
  name: string
  /** Its group on the kitchen's icons page, from src/categories.ts */
  category?: string
  /** The icon file it comes from (core-extra), set by src/index.ts */
  file?: string
  /** Other names for the same concept (sort: arrow-down-up). Searchable, never drawn twice */
  aliases?: string[]
  shapes: IconShape[]
  /** What it shows off about the rules */
  note?: string
}

export const iconGrid = {
  size: 16,
  stroke: 1.25,
  /** Stroke edges stay inside this padding */
  padding: 1,
  /** Centerlines stay inside, so the stroke's outer edge meets the padding */
  min: 1.75,
  max: 14.25,
  /** Points snap to this step */
  snap: 0.25,
} as const

export const round = (value: number) => Math.round(value * 1000) / 1000
const fmt = (value: number) => String(round(value))

interface Corner {
  start: Point
  end: Point
  /** The middle of the corner's arc: where the rounded corner actually passes */
  mid: Point
  r: number
  sweep: 0 | 1
}

// The rounded corner at one point of a polyline: cut back by the tangent length of a `radius` circle on both sides and
// joined with an arc. Where two corners want more of a side than it has, they split it in proportion, so a tight corner
// (a chat bubble's tail) leaves its neighbor the room for its full radius. Undefined where the line runs straight on.
function cornerWant(points: Point[], index: number, radius: number, closed: boolean): number {
  const count = points.length
  if (!radius || (!closed && (index === 0 || index === count - 1))) return 0
  const point = points[index]!
  const previous = points[(index - 1 + count) % count]!
  const next = points[(index + 1) % count]!
  const ax = previous[0] - point[0]
  const ay = previous[1] - point[1]
  const bx = next[0] - point[0]
  const by = next[1] - point[1]
  const la = Math.hypot(ax, ay)
  const lb = Math.hypot(bx, by)
  if (!la || !lb) return 0
  const angle = Math.acos(Math.max(-1, Math.min(1, (ax * bx + ay * by) / (la * lb))))
  if (angle < 0.01 || Math.PI - angle < 0.01) return 0
  return radius / Math.tan(angle / 2)
}

function roundedCorner(
  points: Point[],
  index: number,
  radiusAt: (index: number) => number,
  closed = true,
): Corner | undefined {
  const radius = radiusAt(index)
  const count = points.length
  const point = points[index]!
  const previous = points[(index - 1 + count) % count]!
  const next = points[(index + 1) % count]!
  const ax = previous[0] - point[0]
  const ay = previous[1] - point[1]
  const bx = next[0] - point[0]
  const by = next[1] - point[1]
  const la = Math.hypot(ax, ay)
  const lb = Math.hypot(bx, by)
  if (!la || !lb || !radius) return undefined
  const angle = Math.acos(Math.max(-1, Math.min(1, (ax * bx + ay * by) / (la * lb))))
  if (angle < 0.01 || Math.PI - angle < 0.01) return undefined
  const want = radius / Math.tan(angle / 2)
  const share = (side: number, neighbor: number) => {
    const at = (neighbor + count) % count
    // A free end keeps half its segment straight, so it still reads as an end (a beaker's lip, a clock hand)
    if (!closed && (at === 0 || at === count - 1)) return Math.min(want, side / 2)
    const other = cornerWant(points, at, radiusAt(at), closed)
    return want + other > side ? (side * want) / (want + other) : want
  }
  const tangent = Math.min(share(la, index - 1), share(lb, index + 1))
  const r = tangent * Math.tan(angle / 2)
  // The arc's center sits on the bisector; its middle is one radius back toward the corner
  const ux = ax / la + bx / lb
  const uy = ay / la + by / lb
  const ul = Math.hypot(ux, uy)
  const reach = r / Math.sin(angle / 2) - r
  return {
    start: [point[0] + (ax / la) * tangent, point[1] + (ay / la) * tangent],
    end: [point[0] + (bx / lb) * tangent, point[1] + (by / lb) * tangent],
    mid: [point[0] + (ux / ul) * reach, point[1] + (uy / ul) * reach],
    r,
    sweep: ax * by - ay * bx > 0 ? 0 : 1,
  }
}

export function linePath(points: Point[], closed = false, radius = 0, radii?: (number | undefined)[]): string {
  if (points.length < 2) return ""
  const count = points.length
  const radiusAt = (index: number) => radii?.[index] ?? radius
  if (!radius && !radii?.some(Boolean)) {
    const d = points.map(([x, y], index) => `${index ? "L" : "M"}${fmt(x)} ${fmt(y)}`).join(" ")
    return closed ? `${d} Z` : d
  }
  const parts: string[] = []
  const first = closed ? roundedCorner(points, 0, radiusAt) : undefined
  const start = first ? first.end : points[0]!
  parts.push(`M${fmt(start[0])} ${fmt(start[1])}`)
  const last = closed ? count : count - 1
  for (let index = 1; index <= last; index++) {
    const real = index % count
    const c = !closed && index === count - 1 ? undefined : roundedCorner(points, real, radiusAt, closed)
    if (!c) {
      const [x, y] = points[real]!
      parts.push(`L${fmt(x)} ${fmt(y)}`)
      continue
    }
    parts.push(`L${fmt(c.start[0])} ${fmt(c.start[1])}`)
    parts.push(`A${fmt(c.r)} ${fmt(c.r)} 0 0 ${c.sweep} ${fmt(c.end[0])} ${fmt(c.end[1])}`)
  }
  if (closed) parts.push("Z")
  return parts.join(" ")
}

// Where each rounded corner of a shape really passes, keyed by the corner point it was drawn from
function cornerAnchors(shape: IconShape): Map<string, Point> {
  const anchors = new Map<string, Point>()
  const key = ([x, y]: Point) => `${round(x)},${round(y)}`
  if (shape.type === "line" && (shape.radius || shape.radii?.some(Boolean))) {
    const { points, closed, radius = 0, radii } = shape
    points.forEach((point, index) => {
      if (!closed && (index === 0 || index === points.length - 1)) return
      const corner = roundedCorner(points, index, (at) => radii?.[at] ?? radius, closed)
      if (corner) anchors.set(key(point), corner.mid)
    })
  }
  if (shape.type === "rect" && shape.r && !shape.fill) {
    const r = Math.min(shape.r, shape.w / 2, shape.h / 2)
    const inset = r - r / Math.SQRT2
    const { x, y, w, h } = shape
    anchors.set(key([x, y]), [x + inset, y + inset])
    anchors.set(key([x + w, y]), [x + w - inset, y + inset])
    anchors.set(key([x + w, y + h]), [x + w - inset, y + h - inset])
    anchors.set(key([x, y + h]), [x + inset, y + h - inset])
  }
  return anchors
}

// A side cut leaves a gap on one side only, which pulls the line and its gap off center. Moving the line half the gap
// away from the cut centers the two together.
function balanceSideCut(shape: IconShape): IconShape {
  if ((shape.cut !== "left" && shape.cut !== "right") || shape.type !== "line" || shape.points.length !== 2)
    return shape
  const [[x1, y1], [x2, y2]] = shape.points as [Point, Point]
  const length = Math.hypot(x2 - x1, y2 - y1)
  const side = shape.cut === "left" ? 1 : -1
  const shift = (1.5 / 2) * -side
  const nx = ((y2 - y1) / length) * shift
  const ny = (-(x2 - x1) / length) * shift
  return {
    ...shape,
    points: [
      [round(x1 + nx), round(y1 + ny)],
      [round(x2 + nx), round(y2 + ny)],
    ],
  }
}

// Connected points, like Figma's: a line that ends on another shape's corner ends where that corner's rounding
// actually passes, so its round cap sits inside the other stroke instead of poking out past it
export function connectShapes(shapes: IconShape[]): IconShape[] {
  const anchors = shapes.map(cornerAnchors)
  const key = ([x, y]: Point) => `${round(x)},${round(y)}`
  return shapes.map((input, own) => {
    const shape = balanceSideCut(input)
    if (shape.type !== "line" || shape.closed || shape.points.length < 2) return shape
    // The end slides along its own segment to where it lines up with the anchor, so the line stays straight
    const find = (point: Point, toward: Point) => {
      for (const [index, map] of anchors.entries()) {
        if (index === own) continue
        const anchor = map.get(key(point))
        if (!anchor) continue
        const dx = toward[0] - point[0]
        const dy = toward[1] - point[1]
        const length = Math.hypot(dx, dy)
        if (!length) return anchor
        const along = ((anchor[0] - point[0]) * dx + (anchor[1] - point[1]) * dy) / length
        return [point[0] + (dx / length) * along, point[1] + (dy / length) * along] as Point
      }
      return point
    }
    const points = [...shape.points]
    points[0] = find(points[0]!, points[1]!)
    points[points.length - 1] = find(points.at(-1)!, points.at(-2)!)
    return { ...shape, points }
  })
}

const filled: Record<string, string> = { fill: "currentColor", stroke: "none" }

// One SVG element per shape, as attributes, so templates and the copied markup share it
export function shapeElement(shape: IconShape): { tag: "path" | "rect" | "circle"; attrs: Record<string, string> } {
  const part: Record<string, string> = {
    ...(shape.part ? { "data-part": shape.part } : {}),
    ...(shape.solid ? { fill: "currentColor" } : {}),
  }
  switch (shape.type) {
    case "line":
      return {
        tag: "path",
        attrs: {
          ...part,
          d: linePath(shape.points, shape.closed, shape.radius, shape.radii),
          ...(shape.fill ? filled : {}),
        },
      }
    case "path":
      return { tag: "path", attrs: { ...part, d: shape.d, ...(shape.fill ? filled : {}) } }
    case "rect":
      return {
        tag: "rect",
        attrs: {
          ...part,
          x: fmt(shape.x),
          y: fmt(shape.y),
          width: fmt(shape.w),
          height: fmt(shape.h),
          rx: fmt(shape.r),
          ...(shape.fill ? filled : {}),
        },
      }
    case "circle":
      return {
        tag: "circle",
        attrs: {
          ...part,
          cx: fmt(shape.cx),
          cy: fmt(shape.cy),
          r: fmt(shape.r),
          ...(shape.fill ? filled : {}),
        },
      }
  }
}

const gap = 1.5
const fmtPoint = ([x, y]: Point) => `${fmt(x)} ${fmt(y)}`

// Any shape as path data in absolute commands, so cuts can trace it
function shapePath(shape: IconShape): string {
  switch (shape.type) {
    case "line":
      return linePath(shape.points, shape.closed, shape.radius, shape.radii)
    case "path":
      return shape.d
    case "circle": {
      const { cx, cy, r } = shape
      return `M${fmt(cx - r)} ${fmt(cy)} A${fmt(r)} ${fmt(r)} 0 1 0 ${fmt(cx + r)} ${fmt(cy)} A${fmt(r)} ${fmt(r)} 0 1 0 ${fmt(cx - r)} ${fmt(cy)} Z`
    }
    case "rect": {
      const { x, y, w, h } = shape
      const r = Math.min(shape.r, w / 2, h / 2)
      return linePath(
        [
          [x, y],
          [x + w, y],
          [x + w, y + h],
          [x, y + h],
        ],
        true,
        r,
      )
    }
  }
}

// Path data as polylines a tenth of a unit apart, one per subpath, for M, L, H, V, C, A and Z
export function flattenPath(d: string): { points: Point[]; closed: boolean }[] {
  const tokens = d.match(/[A-Za-z]|-?\d*\.?\d+(?:e-?\d+)?/g) ?? []
  const paths: { points: Point[]; closed: boolean }[] = []
  let current: Point[] = []
  let at: Point = [0, 0]
  let start: Point = [0, 0]
  let command = ""
  let index = 0
  const take = () => Number(tokens[index++])
  const step = 0.1
  const lineTo = (to: Point) => {
    const count = Math.max(1, Math.ceil(Math.hypot(to[0] - at[0], to[1] - at[1]) / step))
    for (let n = 1; n <= count; n++)
      current.push([at[0] + ((to[0] - at[0]) * n) / count, at[1] + ((to[1] - at[1]) * n) / count])
    at = to
  }
  while (index < tokens.length) {
    if (/[A-Za-z]/.test(tokens[index]!)) command = tokens[index++]!
    if (command === "Z" || command === "z") {
      if (current.length) {
        lineTo(start)
        paths.push({ points: current, closed: true })
      }
      current = []
      at = start
      continue
    }
    if (command === "M") {
      if (current.length > 1) paths.push({ points: current, closed: false })
      at = [take(), take()]
      start = at
      current = [at]
      command = "L"
    } else if (command === "L") lineTo([take(), take()])
    else if (command === "H") lineTo([take(), at[1]])
    else if (command === "V") lineTo([at[0], take()])
    else if (command === "C") {
      const [x1, y1, x2, y2, x, y] = [take(), take(), take(), take(), take(), take()]
      const from = at
      const count = 40
      for (let n = 1; n <= count; n++) {
        const t = n / count
        const m = 1 - t
        current.push([
          m * m * m * from[0] + 3 * m * m * t * x1 + 3 * m * t * t * x2 + t * t * t * x,
          m * m * m * from[1] + 3 * m * m * t * y1 + 3 * m * t * t * y2 + t * t * t * y,
        ])
      }
      at = [x, y]
    } else if (command === "A") {
      let rx = take()
      let ry = take()
      take()
      const large = take()
      const sweep = take()
      const to: Point = [take(), take()]
      // SVG's endpoint to center conversion, without rotation
      const hx = (at[0] - to[0]) / 2
      const hy = (at[1] - to[1]) / 2
      const lambda = (hx * hx) / (rx * rx) + (hy * hy) / (ry * ry)
      if (lambda > 1) {
        rx *= Math.sqrt(lambda)
        ry *= Math.sqrt(lambda)
      }
      const sign = large !== sweep ? 1 : -1
      const numerator = rx * rx * ry * ry - rx * rx * hy * hy - ry * ry * hx * hx
      const coef = sign * Math.sqrt(Math.max(0, numerator / (rx * rx * hy * hy + ry * ry * hx * hx)))
      const cxp = (coef * rx * hy) / ry
      const cyp = (-coef * ry * hx) / rx
      const cx = cxp + (at[0] + to[0]) / 2
      const cy = cyp + (at[1] + to[1]) / 2
      const theta = Math.atan2((hy - cyp) / ry, (hx - cxp) / rx)
      let delta = Math.atan2((-hy - cyp) / ry, (-hx - cxp) / rx) - theta
      if (sweep && delta < 0) delta += Math.PI * 2
      if (!sweep && delta > 0) delta -= Math.PI * 2
      const count = Math.max(2, Math.ceil((Math.abs(delta) * Math.max(rx, ry)) / step))
      for (let n = 1; n <= count; n++) {
        const angle = theta + (delta * n) / count
        current.push([cx + rx * Math.cos(angle), cy + ry * Math.sin(angle)])
      }
      at = to
    } else index++
  }
  if (current.length > 1) paths.push({ points: current, closed: false })
  return paths
}

// Cuts work on the centerline: every stretch of a stroke that comes within the gap of a cutting shape is removed, and
// what's left ends in round caps. A piece too short to keep its cap clear simply goes, so no slivers stay behind.
function applyCut(
  shape: IconShape,
  cutters: IconShape[],
  joints: Point[] = [],
  strokes: Point[] = [],
  space = gap,
): IconShape {
  const around = cutters
    .filter((cutter) => cutter.cut === "around")
    .flatMap((cutter) => {
      const filled = "fill" in cutter && cutter.fill
      return [
        {
          points: flattenPath(shapePath(cutter)).flatMap((path) => path.points),
          clear: (filled ? 0 : iconGrid.stroke / 2) + space + iconGrid.stroke / 2,
        },
      ]
    })
  const sides = cutters.flatMap((cutter) => {
    if (cutter.type !== "line" || cutter.points.length !== 2 || (cutter.cut !== "left" && cutter.cut !== "right"))
      return []
    const [[x1, y1], [x2, y2]] = cutter.points as [Point, Point]
    const length = Math.hypot(x2 - x1, y2 - y1)
    const side = cutter.cut === "left" ? 1 : -1
    return [
      {
        from: [x1, y1] as Point,
        ux: (x2 - x1) / length,
        uy: (y2 - y1) / length,
        nx: ((y2 - y1) / length) * side,
        ny: (-(x2 - x1) / length) * side,
        length,
      },
    ]
  })
  const removed = ([px, py]: Point) =>
    around.some(({ points, clear }) => points.some(([qx, qy]) => Math.hypot(px - qx, py - qy) < clear)) ||
    sides.some(({ from, ux, uy, nx, ny, length }) => {
      const along = (px - from[0]) * ux + (py - from[1]) * uy
      const across = (px - from[0]) * nx + (py - from[1]) * ny
      // From the slash's centerline through the gap on its cut side, so strokes on the far side end under the slash
      // and their caps hide inside it
      return (
        along > -iconGrid.stroke / 2 &&
        along < length + iconGrid.stroke / 2 &&
        across > 0 &&
        across < iconGrid.stroke + gap
      )
    })
  const runs: Point[][] = []
  // Pieces the cut left behind; only these can be slivers, untouched strokes keep their length
  const pieces = new Set<Point[]>()
  // Which ends of each piece the cut made (the others are the path's own ends)
  const cutEnds = new Map<Point[], { start: boolean; end: boolean }>()
  for (const { points, closed } of flattenPath(shapePath(shape))) {
    const keep = points.map((point) => !removed(point))
    if (keep.every(Boolean)) {
      runs.push(closed ? [...points, points[0]!] : points)
      continue
    }
    // A closed path starts its runs at a removed point, so the run across its seam stays whole
    const offset = closed ? keep.indexOf(false) : 0
    const order = closed ? [...points.slice(offset), ...points.slice(0, offset)] : points
    const kept = closed ? [...keep.slice(offset), ...keep.slice(0, offset)] : keep
    let run: Point[] = []
    let runStart = 0
    order.forEach((point, at) => {
      if (kept[at]) {
        if (!run.length) runStart = at
        run.push(point)
      } else if (run.length) {
        runs.push(run)
        pieces.add(run)
        cutEnds.set(run, { start: closed || runStart > 0, end: true })
        run = []
      }
    })
    if (run.length) {
      runs.push(run)
      pieces.add(run)
      cutEnds.set(run, { start: closed || runStart > 0, end: closed })
    }
  }
  // A cut that only nips a line's end where it meets another stroke (a calendar's header line at its wall) gives that tip
  // back, so the line still reaches the stroke and the corner stays closed
  const tipReach = iconGrid.stroke * 1.25
  const onStroke = ([x, y]: Point) => strokes.some(([sx, sy]) => Math.hypot(x - sx, y - sy) < 0.2)
  for (const { points, closed } of flattenPath(shapePath(shape))) {
    if (closed || points.length < 2) continue
    for (const fromEnd of [true, false]) {
      const ordered = fromEnd ? [...points].reverse() : points
      if (!onStroke(ordered[0]!) || !removed(ordered[0]!)) continue
      // The removed tip, from the path's end back to the first kept point
      let tip = 0
      let at = 0
      while (at < ordered.length - 1 && removed(ordered[at]!)) {
        tip += Math.hypot(ordered[at + 1]![0] - ordered[at]![0], ordered[at + 1]![1] - ordered[at]![1])
        at++
      }
      if (tip > tipReach || at >= ordered.length - 1) continue
      const keptPoint = ordered[at]!
      const same = (q: Point | undefined) =>
        !!q && Math.abs(q[0] - keptPoint[0]) < 1e-6 && Math.abs(q[1] - keptPoint[1]) < 1e-6
      const run = runs.find((candidate) => same(candidate[fromEnd ? candidate.length - 1 : 0]))
      if (!run) continue
      const back = ordered.slice(0, at)
      if (fromEnd) run.push(...back.reverse())
      else run.unshift(...back.reverse())
      const ends = cutEnds.get(run)
      if (ends) cutEnds.set(run, fromEnd ? { ...ends, end: false } : { ...ends, start: false })
    }
  }
  // A cut piece that runs just past a point where another stroke ends (a calendar's wall below its header line) would
  // leave a stub whose cap bulges next to that stroke's cap: it ends at that point instead, so the two meet in one corner
  const reach = iconGrid.stroke * 1.25
  const near = ([ax, ay]: Point, [bx, by]: Point) => Math.hypot(ax - bx, ay - by) < 0.2
  const trimEnd = (run: Point[]) => {
    let travelled = 0
    for (let at = run.length - 1; at > 0; at--) {
      if (joints.some((joint) => near(joint, run[at]!))) return at < run.length - 1 ? run.slice(0, at + 1) : run
      travelled += Math.hypot(run[at]![0] - run[at - 1]![0], run[at]![1] - run[at - 1]![1])
      if (travelled > reach) break
    }
    return run
  }
  for (const run of pieces) {
    // Only ends the cut made: never a stroke's own end
    const ends = cutEnds.get(run) ?? { start: false, end: false }
    let trimmed = ends.end ? trimEnd(run) : run
    if (ends.start) trimmed = trimEnd([...trimmed].reverse()).reverse()
    if (trimmed.length !== run.length) run.splice(0, run.length, ...trimmed)
  }
  // A run shorter than the stroke is a sliver: it goes
  const length = (run: Point[]) =>
    run.reduce(
      (sum, point, at) => (at ? sum + Math.hypot(point[0] - run[at - 1]![0], point[1] - run[at - 1]![1]) : 0),
      0,
    )
  const d = runs
    .filter((run) => run.length > 1 && (!pieces.has(run) || length(run) >= iconGrid.stroke))
    // Repeated points (where flattened segments meet) would draw zero-length joins, which some renderers smear
    .map(
      (run) =>
        `M${run
          .map(fmtPoint)
          .filter((point, at, all) => point !== all[at - 1])
          .join(" L")}`,
    )
    .join(" ")
  return { type: "path", d, ...(shape.part ? { part: shape.part } : {}), ...(shape.solid ? { solid: true } : {}) }
}

// What gets drawn: connected points, then cuts. One output shape per input shape, so indexes still match.
export function renderShapes(shapes: IconShape[]): IconShape[] {
  const connected = connectShapes(shapes)
  if (!connected.some((shape) => shape.cut)) return connected
  // A cut trims only what's drawn before it, so details on a badge (a clock's hands) stay whole
  return connected.map((shape, index) => {
    if ((shape.cut && !shape.under) || ("fill" in shape && shape.fill)) return shape
    const cutters = connected.slice(index + 1).filter((later) => later.cut)
    // Where the other strokes end, so cut pieces can stop at them instead of leaving a stub
    const joints = connected
      .filter((other) => other !== shape && !other.cut && other.type === "line" && !other.closed)
      .flatMap((other) => (other.type === "line" ? [other.points[0]!, other.points.at(-1)!] : []))
    // Every other stroke's centerline, so a nipped line end that meets one can be given back
    const strokes = connected
      .filter((other) => other !== shape && !other.cut)
      .flatMap((other) => flattenPath(shapePath(other)).flatMap((path) => path.points))
    // Inside a badge (a part lying under another) the gap is a detail's 0.75, not the 1.5 kept from the base
    return cutters.length ? applyCut(shape, cutters, joints, strokes, shape.under ? 0.75 : gap) : shape
  })
}

export function iconSvg(shapes: IconShape[]): string {
  const body = renderShapes(shapes)
    .map((shape) => {
      const { tag, attrs } = shapeElement(shape)
      const list = Object.entries(attrs)
        .map(([key, value]) => `${key}="${value}"`)
        .join(" ")
      return `  <${tag} ${list} />`
    })
    .join("\n")
  return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="${iconGrid.stroke}" stroke-linecap="round" stroke-linejoin="round">\n${body}\n</svg>`
}

// The points a shape is made of, for handles and the live-area check. Paths have none: they're fixed drafts.
export function shapePoints(shape: IconShape): Point[] {
  switch (shape.type) {
    case "line":
      return shape.points
    case "rect":
      return [
        [shape.x, shape.y],
        [shape.x + shape.w, shape.y + shape.h],
      ]
    case "circle":
      return [
        [shape.cx, shape.cy],
        [shape.cx + shape.r, shape.cy],
      ]
    case "path":
      return []
  }
}

/** Corner badges (and other cutters) may run into the padding, up to the canvas edge */
export const isBadge = (shape: IconShape) => shape.part === "badge" || shape.cut === "around"

/** Where the stroke's outer edge (or a fill's edge) leaves the live area; a badge may reach the canvas edge */
export function outsideLiveArea(shape: IconShape): boolean {
  const half = shape.type !== "path" && "fill" in shape && shape.fill ? 0 : iconGrid.stroke / 2
  const padding = isBadge(shape) ? 0 : iconGrid.padding
  const low = padding + half - 0.001
  const high = iconGrid.size - padding - half + 0.001
  const box =
    shape.type === "circle"
      ? [shape.cx - shape.r, shape.cy - shape.r, shape.cx + shape.r, shape.cy + shape.r]
      : shape.type === "rect"
        ? [shape.x, shape.y, shape.x + shape.w, shape.y + shape.h]
        : shape.type === "line"
          ? (() => {
              const seen = shape.points.map((point, index) => {
                if (!shape.closed && (index === 0 || index === shape.points.length - 1)) return point
                const corner = roundedCorner(
                  shape.points,
                  index,
                  (at) => shape.radii?.[at] ?? shape.radius ?? 0,
                  shape.closed,
                )
                return corner ? corner.mid : point
              })
              return [
                Math.min(...seen.map((p) => p[0])),
                Math.min(...seen.map((p) => p[1])),
                Math.max(...seen.map((p) => p[0])),
                Math.max(...seen.map((p) => p[1])),
              ]
            })()
          : undefined
  if (!box) return false
  return box[0]! < low || box[1]! < low || box[2]! > high || box[3]! > high
}
