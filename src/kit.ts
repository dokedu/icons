// Building blocks shared by every icon file: line and dot shorthands, common outlines, generated shapes, and nudge for
// centering. Plain TypeScript with explicit imports, so scripts/icon-check.ts can load the icons outside Nuxt.
import { flattenPath, iconGrid, linePath, round, type IconDraft, type IconShape, type Point } from "./engine.ts"

// A gear's outline as points: `teeth` flat-topped teeth between an inner and an outer radius, rounded by the line
export function gearPoints(cx: number, cy: number, teeth: number, outer: number, inner: number): Point[] {
  const points: Point[] = []
  const step = (Math.PI * 2) / teeth
  // Half the tooth's angle at the tip and at the root, so its sides taper slightly
  const tip = Math.asin(1 / outer)
  const root = step / 2 - Math.asin(0.9 / inner)
  for (let index = 0; index < teeth; index++) {
    const angle = index * step - Math.PI / 2
    const at = (radius: number, offset: number): Point => [
      round(cx + Math.cos(angle + offset) * radius),
      round(cy + Math.sin(angle + offset) * radius),
    ]
    points.push(at(inner, -root), at(outer, -tip), at(outer, tip), at(inner, root))
  }
  return points
}

/** Corner radii for starPoints: sharp tips, `inner` in the notches between them */
export const starTips = (spikes: number, inner: number) =>
  Array.from({ length: spikes * 2 }, (_, index) => (index % 2 ? inner : 0))

export const dot = (cx: number, cy: number): IconShape => ({ type: "circle", cx, cy, r: 1, fill: true })
/** The dot of a ! or ? in a badge or small mark: as thick as the stroke, so it doesn't outweigh its line */
export const markDot = (cx: number, cy: number): IconShape => ({ type: "circle", cx, cy, r: 0.625, fill: true })
/**
 * The corner radius for a shape `size` units across, so a small shape looks as round as a big one: what shows is the
 * radius plus half the stroke (the round join), kept at `ratio` of the size. 0.25 is the containers' 2.5 at 12.5;
 * triangles (carets, play marks) look rounder at the same radius and use 0.2. Tips stay sharp whatever the size
 */
export const radiusFor = (size: number, ratio = 0.25): number =>
  Math.round(Math.max(0, size * ratio - iconGrid.stroke / 2) * 4) / 4
/** A corner radius for a copy at `k` times the size, by the same rule (scaled() uses it) */
export const radiusScaled = (r: number, k: number): number =>
  r ? round(Math.max(0, (r + iconGrid.stroke / 2) * k - iconGrid.stroke / 2)) : r
/** An open line; spread it to add a radius, a part or a cut: `{ ...line(a, b), part: "head" }` */
export type LineShape = Extract<IconShape, { type: "line" }>
export const line = (...points: Point[]): LineShape => ({ type: "line", points })

// A star's outline as points, `spikes` tips between an outer and an inner radius, first tip straight up
export function starPoints(cx: number, cy: number, spikes: number, outer: number, inner: number): Point[] {
  return Array.from({ length: spikes * 2 }, (_, index) => {
    const radius = index % 2 ? inner : outer
    const angle = (index * Math.PI) / spikes - Math.PI / 2
    return [round(cx + Math.cos(angle) * radius), round(cy + Math.sin(angle) * radius)] as Point
  })
}

export const fileOutline: IconShape = {
  type: "line",
  points: [
    [2.75, 1.75],
    [9.25, 1.75],
    [13.25, 5.75],
    [13.25, 14.25],
    [2.75, 14.25],
  ],
  closed: true,
  radius: 2.5,
  radii: [undefined, 0.5, 0.5],
}
export const fileFold: IconShape = {
  type: "line",
  points: [
    [9.25, 1.75],
    [9.25, 5.75],
    [13.25, 5.75],
  ],
  radius: 1,
}
export const ring: IconShape = { type: "circle", cx: 8, cy: 8, r: 6.25 }
/** The octagon (layout.ts), for it and its variants in other files */
export const octagonOutline: IconShape = {
  type: "line",
  points: [
    [5.5, 1.75],
    [10.5, 1.75],
    [14.25, 5.5],
    [14.25, 10.5],
    [10.5, 14.25],
    [5.5, 14.25],
    [1.75, 10.5],
    [1.75, 5.5],
  ],
  closed: true,
  radius: 1,
}
/** The square: the square keyline (13 at the outer edge), for square and every square-* frame */
export const squareOutline: IconShape = { type: "rect", x: 1.75, y: 1.75, w: 12.5, h: 12.5, r: 2.5 }
/** rectangle-horizontal, for it and its variants in other files */
export const rectangleHorizontal: IconShape = { type: "rect", x: 1.75, y: 3.25, w: 12.5, h: 9.5, r: 2.5 }

/**
 * The cloud every cloud icon draws: a big lobe on the right, where badges sit, so a badge only bites into its edge.
 * Derived versions below; change this one and every cloud follows.
 */
export const cloudOutline: IconShape = {
  type: "path",
  d: "M4.56 12.38 H9.87 A4.38 4.38 0 1 0 5.68 6.75 H4.56 A2.81 2.81 0 1 0 4.56 12.38 Z",
  part: "cloud",
}

// Moves shapes by whole quarter units, path data included, e.g. to center what an icon draws in the canvas
export function nudge(shapes: IconShape[], dx: number, dy: number): IconShape[] {
  const move = ([x, y]: Point): Point => [round(x + dx), round(y + dy)]
  return shapes.map((shape) => {
    if (shape.type === "line") return { ...shape, points: shape.points.map(move) }
    if (shape.type === "rect") return { ...shape, x: round(shape.x + dx), y: round(shape.y + dy) }
    if (shape.type === "circle") return { ...shape, cx: round(shape.cx + dx), cy: round(shape.cy + dy) }
    // Absolute path commands only: x and y pairs move, an arc's radii and flags stay
    let command = ""
    let index = 0
    const d = shape.d.replace(/[A-Za-z]|-?\d*\.?\d+/g, (token) => {
      if (/[A-Za-z]/.test(token)) {
        command = token
        index = 0
        return token
      }
      const value = Number(token)
      const position = index++
      const axis =
        command === "H"
          ? "x"
          : command === "V"
            ? "y"
            : command === "A"
              ? (["", "", "", "", "", "x", "y"] as const)[position % 7]
              : position % 2 === 0
                ? "x"
                : "y"
      return String(round(value + (axis === "x" ? dx : axis === "y" ? dy : 0)))
    })
    return { ...shape, d }
  })
}

/**
 * The "off" slash, bottom left to top right, cutting above itself. Move it parallel with `slashAt` when
 * it would cross a dot or run along a detail
 */
export const slash: LineShape = { ...line([2.75, 13.25], [13.25, 2.75]), part: "slash", cut: "left" }
/** The slash moved: from its bottom left end to its top right end */
export const slashAt = (from: Point, to: Point): LineShape => ({ ...slash, points: [from, to] })
/**
 * The slash the other way, top left to bottom right, only for objects that lie along the usual one (a pen, a pencil,
 * the tilted pushpin, the play triangle's lower edge): there the usual slash would run along them instead of across
 */
export const slashAcross: LineShape = {
  ...slash,
  points: [
    [2.75, 2.75],
    [13.25, 13.25],
  ],
}

/** An ellipse as path data */
export const ellipse = (cx: number, cy: number, rx: number, ry: number): IconShape => ({
  type: "path",
  d: `M${cx - rx} ${cy} A${rx} ${ry} 0 1 0 ${cx + rx} ${cy} A${rx} ${ry} 0 1 0 ${cx - rx} ${cy} Z`,
})

/** A regular polygon's corners, the first at `rotation` degrees clockwise from 12 o'clock */
export function polygon(cx: number, cy: number, sides: number, r: number, rotation = 0): Point[] {
  return Array.from({ length: sides }, (_, index) => {
    const angle = ((rotation + (index * 360) / sides - 90) * Math.PI) / 180
    return [round(cx + Math.cos(angle) * r), round(cy + Math.sin(angle) * r)] as Point
  })
}

export const folderOutline: LineShape = {
  type: "line",
  points: [
    [1.75, 2.25],
    [6, 2.25],
    [7.75, 4],
    [14.25, 4],
    [14.25, 13.75],
    [1.75, 13.75],
  ],
  closed: true,
  radius: 2,
}

// Mirrors and quarter turns around the canvas center, path data included. Mirroring flips each arc's sweep.
function transform(
  shapes: IconShape[],
  map: (point: Point) => Point,
  flipsSweep: boolean,
  swapsAxes: boolean,
): IconShape[] {
  const move = (point: Point): Point => {
    const [x, y] = map(point)
    return [round(x), round(y)]
  }
  return shapes.map((shape) => {
    if (shape.type === "line") return { ...shape, points: shape.points.map(move) }
    if (shape.type === "circle") {
      const [cx, cy] = move([shape.cx, shape.cy])
      return { ...shape, cx, cy }
    }
    if (shape.type === "rect") {
      const [ax, ay] = move([shape.x, shape.y])
      const [bx, by] = move([shape.x + shape.w, shape.y + shape.h])
      return { ...shape, x: Math.min(ax, bx), y: Math.min(ay, by), w: Math.abs(bx - ax), h: Math.abs(by - ay) }
    }
    // Absolute commands only: H and V become L, since a turn can swap the axes
    const tokens = shape.d.match(/[A-Za-z]|-?\d*\.?\d+(?:e-?\d+)?/g) ?? []
    const out: string[] = []
    let command = ""
    let at: Point = [0, 0]
    let index = 0
    const take = () => Number(tokens[index++])
    while (index < tokens.length) {
      if (/[A-Za-z]/.test(tokens[index]!)) command = tokens[index++]!
      if (command === "Z") {
        out.push("Z")
        continue
      }
      if (command === "M" || command === "L") {
        at = [take(), take()]
        out.push(`${command}${move(at).join(" ")}`)
        if (command === "M") command = "L"
      } else if (command === "H" || command === "V") {
        at = command === "H" ? [take(), at[1]] : [at[0], take()]
        out.push(`L${move(at).join(" ")}`)
      } else if (command === "C") {
        const points: Point[] = [
          [take(), take()],
          [take(), take()],
          [take(), take()],
        ]
        at = points[2]!
        out.push(`C${points.map((point) => move(point).join(" ")).join(" ")}`)
      } else if (command === "A") {
        let rx = take()
        let ry = take()
        const rotation = take()
        const large = take()
        let sweep = take()
        at = [take(), take()]
        if (swapsAxes) [rx, ry] = [ry, rx]
        if (flipsSweep) sweep = 1 - sweep
        out.push(`A${rx} ${ry} ${rotation} ${large} ${sweep} ${move(at).join(" ")}`)
      } else index++
    }
    return { ...shape, d: out.join(" ") }
  })
}

/** Mirrors left to right */
export const mirrorX = (shapes: IconShape[]) => transform(shapes, ([x, y]) => [16 - x, y], true, false)
/** Mirrors top to bottom */
export const mirrorY = (shapes: IconShape[]) => transform(shapes, ([x, y]) => [x, 16 - y], true, false)
/** Turns clockwise by quarter turns */
export function turn(shapes: IconShape[], quarters: 1 | 2 | 3): IconShape[] {
  let result = shapes
  for (let n = 0; n < quarters; n++) result = transform(result, ([x, y]) => [16 - y, x], false, true)
  return result
}

/**
 * A bell whose sides flare out in one smooth curve toward the rim, instead of a straight wall and an angled foot.
 * `top` is the dome's top, `rim` the rim's y, `r` the dome's radius, `flare` how far the rim reaches past the sides.
 */
export function bellOutline(cx: number, top: number, rim: number, r = 3.75, flare = 1.5): IconShape {
  const left = cx - r
  const right = cx + r
  const dome = top + r
  // One curve from the dome's side to the rim's tip, so the wall and the flare read as one shape
  const bend = round(rim - (rim - dome) * 0.55)
  return {
    type: "path",
    d:
      `M${round(left - flare)} ${rim} C${round(left - flare * 0.15)} ${rim - 0.5} ${left} ${bend} ${left} ${dome} ` +
      `A${r} ${r} 0 0 1 ${right} ${dome} ` +
      `C${right} ${bend} ${round(right + flare * 0.15)} ${rim - 0.5} ${round(right + flare)} ${rim} Z`,
    part: "bell",
  }
}

// Git: small nodes, and a hook instead of a third node. Lines join their own node flush at its outer edge (ending on the
// ring's centerline would push the round cap into the hole); a line coming in from elsewhere (the hook's start, a merge
// into the trunk) keeps a 0.75 gap. A pull request's state shows in its end markers (node, ×, broken hook).
/** A git node: a small ring, so lines and hooks carry the shape */
export const gitNode = (cx: number, cy: number): IconShape => ({ type: "circle", cx, cy, r: 1.5 })
/** A pull request's source: a node top left and its branch running down */
export const prSource: IconShape[] = [gitNode(4.5, 3.75), line([4.5, 6], [4.5, 13.25])]
/** A pull request's target: a hook from the top that turns down into a node bottom right */
export const prTarget: IconShape[] = [
  { type: "path", d: "M8.75 3.75 H9.5 A2 2 0 0 1 11.5 5.75 V10", part: "hook" },
  gitNode(11.5, 12.25),
]

/**
 * The phone handset, shared by phone and every phone-* variant: two concentric arcs around the top right (the grip's
 * outer and inner edge, real arcs) joined by two trapezoid pads. Each pad is four points: the outer arc's end, the pad's
 * two end corners, and where its inner edge meets the inner arc, which makes the notch. The mouth pad mirrors the ear
 * across x + y = 16, so the top right corner stays free for marks.
 */
export const phoneHandset: IconShape = (() => {
  const center: Point = [14.5, 1.5]
  const mirror = ([x, y]: Point): Point => [16 - y, 16 - x]
  const precise = (n: number) => Math.round(n * 1000) / 1000
  // The ear pad: where the outer arc turns into its top edge, its two end corners, and the inner arc's end
  const R = Math.hypot(2 - center[0], 3.75 - center[1])
  const outer: Point = [precise(center[0] - Math.sqrt(R * R - (2.25 - center[1]) ** 2)), 2.25]
  const inner: Point = [5.75, 6.75]
  const r = Math.hypot(inner[0] - center[0], inner[1] - center[1])
  const ear: Point[] = [outer, [5.5, 1.75], [7.25, 5], inner]
  const radii = [1.75, 1.5, 1.25, 0.75]
  // Each arc meets its pad in a rounded corner: round it against the arc's tangent, then start the arc where the
  // rounding ends (tangent and arc part by a few thousandths over that short a stretch)
  const tangent = ([x, y]: Point): Point => {
    const t = Math.atan2(y - center[1], x - center[0])
    return [precise(x + Math.sin(t) * 3), precise(y - Math.cos(t) * 3)]
  }
  const pad = [tangent(outer), ...ear, tangent(inner)]
  const padRadii = [0, ...radii, 0]
  // The rounded run between the two tangent points, without them
  const run = (points: Point[], list: number[]) => {
    const parts = linePath(points, false, 0, list)
      .split(/ (?=[MLA])/)
      .slice(1, -1)
    return {
      start: parts[0]!.slice(1),
      rest: parts.slice(1).join(" "),
      end: parts.at(-1)!.split(" ").slice(-2).join(" "),
    }
  }
  const mouth = run(pad.map(mirror), padRadii)
  const back = run([...pad].reverse(), [...padRadii].reverse())
  const d = [
    `M${back.end}`,
    `A${precise(R)} ${precise(R)} 0 0 0 ${mouth.start}`,
    mouth.rest,
    `A${precise(r)} ${precise(r)} 0 0 1 ${back.start}`,
    back.rest,
    "Z",
  ].join(" ")
  return { type: "path", d }
})()

// The phone as a badge: a filled handset reads as a heavy blob at this size, so only the two pads are solid (short
// rounded bars pointing at the handset's center) and the handle between them is one stroke
const phoneBadge: IconShape[] = (() => {
  const center: Point = [14.5, 10.75]
  const r = 4
  const at = (degrees: number, radius: number): Point => [
    round(center[0] + radius * Math.cos((degrees * Math.PI) / 180)),
    round(center[1] + radius * Math.sin((degrees * Math.PI) / 180)),
  ]
  // A pad from the handle inward along the radius, 0.7 each side of its centerline (plus the stroke)
  const pad = (degrees: number): IconShape => {
    const [from, to] = [at(degrees, r), at(degrees, r - 1.5)]
    const [dx, dy] = [to[0] - from[0], to[1] - from[1]]
    const length = Math.hypot(dx, dy)
    const [nx, ny] = [(-dy / length) * 0.7, (dx / length) * 0.7]
    const side = (point: Point, sign: number): Point => [round(point[0] + sign * nx), round(point[1] + sign * ny)]
    return {
      type: "line",
      closed: true,
      radius: 0.5,
      solid: true,
      points: [side(from, 1), side(to, 1), side(to, -1), side(from, -1)],
    }
  }
  const [ear, mouth] = [at(177, r), at(93, r)]
  const handle: IconShape = { type: "path", d: `M${ear.join(" ")} A${r} ${r} 0 0 0 ${mouth.join(" ")}` }
  return [pad(177), pad(93), handle]
})()

// Scales shapes around the canvas center by `k` and moves that center to `to`, for small copies of drawings (marks,
// badges). Corner radii follow radiusScaled, so a small copy looks as round as the original; a pill stays a pill.
// Absolute path commands only; arc radii scale, flags stay.
export function scaled(shapes: IconShape[], k: number, to: Point): IconShape[] {
  const at = ([x, y]: Point): Point => [round(to[0] + (x - 8) * k), round(to[1] + (y - 8) * k)]
  return shapes.map((shape) => {
    if (shape.type === "line")
      return {
        ...shape,
        points: shape.points.map(at),
        radius: shape.radius && radiusScaled(shape.radius, k),
        radii: shape.radii?.map((r) => (r === undefined || r === null ? r : radiusScaled(r, k))),
      }
    if (shape.type === "circle") {
      const [cx, cy] = at([shape.cx, shape.cy])
      return { ...shape, cx, cy, r: round(shape.r * k) }
    }
    if (shape.type === "rect") {
      const [x, y] = at([shape.x, shape.y])
      const pill = shape.r >= Math.min(shape.w, shape.h) / 2 - 0.001
      const r = pill ? round(shape.r * k) : radiusScaled(shape.r, k)
      return { ...shape, x, y, w: round(shape.w * k), h: round(shape.h * k), r }
    }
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
      if (command === "H") out.push(String(round(to[0] + (take() - 8) * k)))
      else if (command === "V") out.push(String(round(to[1] + (take() - 8) * k)))
      else if (command === "A") {
        const radii = [round(take() * k), round(take() * k)]
        const flags = [take(), take(), take()]
        out.push(...radii.map(String), ...flags.map(String), ...at([take(), take()]).map(String))
      } else out.push(...at([take(), take()]).map(String))
    }
    return { ...shape, d: out.join(" ").replace(/([A-Za-z]) /g, "$1") }
  })
}

/** A four-point sparkle, the curve of core's sparkles at any size */
export function sparkle(cx: number, cy: number, r: number): IconShape {
  const a = round(r * 0.084)
  const b = round(r * 0.379)
  const p = (x: number, y: number) => `${round(cx + x)} ${round(cy + y)}`
  return {
    type: "path",
    d:
      `M${p(0, -r)} C${p(a, -b)} ${p(b, -a)} ${p(r, 0)} C${p(b, a)} ${p(a, b)} ${p(0, r)} ` +
      `C${p(-a, b)} ${p(-b, a)} ${p(-r, 0)} C${p(-b, -a)} ${p(-a, -b)} ${p(0, -r)} Z`,
    part: "sparkle",
  }
}

/**
 * The set's sparkle mark (the designer's sparkle rule): a bare fill, no stroke, four sharp points and concave sides, so
 * a small one stays crisp instead of turning into the round blob a stroked solid sparkle becomes. Every icon with
 * sparkles uses `sparkles`: the heavy one at the bottom, where it cuts a notch out of its object, a medium one in one top
 * corner, and a dot in the other. Never the heavy one at the top, it reads heavy there
 */
export function sparkleFill(cx: number, cy: number, r: number): IconShape {
  // Fuller sides when small, so a small one doesn't pinch away
  const waist = r < 1.5 ? 0.5 : 0.3
  const a = round(r * waist * 0.5)
  const b = round(r * (0.3 + waist * 0.3))
  const p = (x: number, y: number) => `${round(cx + x)} ${round(cy + y)}`
  return {
    type: "path",
    d:
      `M${p(0, -r)} C${p(a, -b)} ${p(b, -a)} ${p(r, 0)} C${p(b, a)} ${p(a, b)} ${p(0, r)} ` +
      `C${p(-a, b)} ${p(-b, a)} ${p(-r, 0)} C${p(-b, -a)} ${p(-a, -b)} ${p(0, -r)} Z`,
    fill: true,
    part: "sparkle",
  }
}
export const sparkles = {
  /** The heavy sparkle, low, cutting its object: give the object `underSparkle` so the notch keeps a detail's gap */
  heavy: (cx: number, cy: number): IconShape => ({ ...sparkleFill(cx, cy, 2.25), cut: "around" }),
  /** The medium sparkle, in a top corner */
  medium: (cx: number, cy: number): IconShape => sparkleFill(cx, cy, 1.5),
  /** The sparkle that is only a dot, in the other top corner */
  dot: (cx: number, cy: number): IconShape => ({ ...markDot(cx, cy), part: "sparkle" }),
}
/** The object a heavy sparkle cuts: the notch keeps a detail's 0.75 gap instead of a badge's 1.5 */
export const underSparkle = (shapes: IconShape[]): IconShape[] => shapes.map((shape) => ({ ...shape, under: true }))

/** Core's refresh: an open circle whose end runs straight into the head, so both arms read, at any size */
export const refreshArrow: IconShape[] = [
  {
    type: "path",
    d: "M13.48 8.5 A5.5 5.5 0 1 1 8 2.5 C9.55 2.5 11.05 3.15 12.15 4.2 L13.5 5.5",
    part: "arrow",
  },
  { ...line([13.5, 2.25], [13.5, 5.5], [10.25, 5.5]), part: "arrow" },
]

/**
 * core's users: user at 0.83, and the same figure shifted 3.75 right behind it, heads level and bottoms on one line.
 * The front figure cuts the one behind with the usual gap; only the back body's right half is drawn, so nothing peeks
 * out between the front figure's shoulders. The front body lies `under` badges, so they cut it too
 */
export const usersOutline: IconShape[] = [
  { type: "circle", cx: 9.875, cy: 5.2, r: 2.3 },
  { type: "path", d: "M9.875 8.95 C12.3 8.95 14.25 10.7 14.25 13.1" },
  { type: "circle", cx: 6.125, cy: 5.2, r: 2.3, cut: "around" },
  {
    type: "path",
    d: "M1.75 13.1 C1.75 10.7 3.7 8.95 6.125 8.95 C8.55 8.95 10.5 10.7 10.5 13.1",
    cut: "around",
    under: true,
  },
]

/** The cloud lifted 1.5, leaving room below for an arrow or a badge (cloud-download, cloud-backup) */
export const cloudRaised: IconShape = nudge([cloudOutline], 0, -1.5)[0]!
/** The cloud at 0.8, high in the canvas, leaving room below for rain, snow or fog */
export const cloudSmall: IconShape = scaled([cloudOutline], 0.8, [8, 5.25])[0]!

// A small gear: a ring with eight spokes, since a toothed outline closes up this small. Six spokes read as a sun or a
// ship's wheel at 16px, eight as a gear.
const cog = (cx: number, cy: number, r: number, reach: number): IconShape[] =>
  [{ type: "circle", cx, cy, r } as IconShape].concat(
    Array.from({ length: 8 }, (_, index) => {
      const angle = (index * Math.PI) / 4 - Math.PI / 2
      const at = (distance: number): Point => [
        round(cx + Math.cos(angle) * distance),
        round(cy + Math.sin(angle) * distance),
      ]
      return line(at(r), at(reach))
    }),
  )

/**
 * A base icon's shapes by name, so its variants in other files draw from the base itself: a fix to the base reaches
 * every variant. Only for icons already in the list, so look up across files, or earlier in an incrementally built list
 */
export function shapesOf(icons: IconDraft[], name: string): IconShape[] {
  const icon = icons.find((entry) => entry.name === name)
  if (!icon) throw new Error(`shapesOf: no icon ${name}`)
  return icon.shapes
}

/** Marks every shape as a badge that cuts 1.5 out of what's drawn before it; a shape's own part (hands, arrow) wins */
export const badge = (...shapes: IconShape[]): IconShape[] =>
  shapes.map((shape) => ({ part: "badge", ...shape, cut: "around" }) as IconShape)
const closed = (radius: number, ...points: Point[]): LineShape => ({ type: "line", points, closed: true, radius })
const head = (...points: Point[]): LineShape => ({ ...line(...points), part: "head" })
/** Filled inside its stroke, for small marks that read as a silhouette (star, bolt, sparkle, play) */
export const solid = <T extends IconShape>(shape: T): T => ({ ...shape, solid: true })
/**
 * A solid mark with round holes knocked out (views' eye and its pupil): one path,
 * the holes wound against the outline so they stay open. A hole's `r` is what shows: the stroke rings each hole, so it's
 * cut half a stroke wider
 */
export function knockout(outer: IconShape, ...holes: { cx: number; cy: number; r: number }[]): IconShape {
  const d =
    outer.type === "line"
      ? linePath(outer.points, outer.closed, outer.radius, outer.radii)
      : outer.type === "path"
        ? outer.d
        : outer.type === "rect"
          ? linePath(
              [
                [outer.x, outer.y],
                [outer.x + outer.w, outer.y],
                [outer.x + outer.w, outer.y + outer.h],
                [outer.x, outer.y + outer.h],
              ],
              true,
              outer.r,
            )
          : `M${outer.cx - outer.r} ${outer.cy} A${outer.r} ${outer.r} 0 1 1 ${outer.cx + outer.r} ${outer.cy} A${outer.r} ${outer.r} 0 1 1 ${outer.cx - outer.r} ${outer.cy} Z`
  // Clockwise on screen when the shoelace sum is positive (y runs down); the holes run the other way
  const points = flattenPath(d).flatMap((path) => path.points)
  const area = points.reduce((sum, [x, y], index) => {
    const [nx, ny] = points[(index + 1) % points.length]!
    return sum + x * ny - nx * y
  }, 0)
  const sweep = area > 0 ? 0 : 1
  const hole = ({ cx, cy, r: shown }: { cx: number; cy: number; r: number }) => {
    const r = shown + iconGrid.stroke / 2
    return `M${cx - r} ${cy} A${r} ${r} 0 1 ${sweep} ${cx + r} ${cy} A${r} ${r} 0 1 ${sweep} ${cx - r} ${cy} Z`
  }
  return {
    type: "path",
    d: [d, ...holes.map(hole)].join(" "),
    solid: true,
    ...(outer.part ? { part: outer.part } : {}),
  }
}
/** A solid badge: 0.85 of its drawing around the far corner (15.25, 15.25), since a filled mark looks bigger */
const solidBadge = (...shapes: IconShape[]): IconShape[] => badge(...scaled(shapes, 0.85, [9.0875, 9.0875]))

/**
 * A solid disc with a stroke's outline knocked out of it, one path (a filled clock and its hands). The hole is the
 * line `points` widened by the stroke on both sides plus `width`, with round ends; the disc's own stroke rings the hole,
 * so what shows is a gap `width` wide
 */
function discWithGap(cx: number, cy: number, r: number, points: Point[], width: number): IconShape {
  const h = width / 2 + iconGrid.stroke / 2
  const unit = ([ax, ay]: Point, [bx, by]: Point): Point => {
    const length = Math.hypot(bx - ax, by - ay)
    return [(bx - ax) / length, (by - ay) / length]
  }
  const directions = points.slice(1).map((point, index) => unit(points[index]!, point))
  // One side of the line, offset by h, mitred where segments meet
  const side = (sign: number): Point[] =>
    points.map((point, index) => {
      const before = directions[index - 1]
      const after = directions[index]
      const normal = (d: Point): Point => [-d[1] * sign, d[0] * sign]
      if (!before || !after) {
        const n = normal((before ?? after)!)
        return [point[0] + n[0] * h, point[1] + n[1] * h]
      }
      const [n1, n2] = [normal(before), normal(after)]
      const miter: Point = [n1[0] + n2[0], n1[1] + n2[1]]
      const scale = h / (1 + n1[0] * n2[0] + n1[1] * n2[1])
      return [point[0] + miter[0] * scale, point[1] + miter[1] * scale]
    })
  // A round end: half a circle around `center`, from `from` turning through `toward`
  const cap = (center: Point, from: Point, steps = 8): Point[] => {
    const start = Math.atan2(from[1] - center[1], from[0] - center[0])
    return Array.from({ length: steps - 1 }, (_, index) => {
      const angle = start - (Math.PI * (index + 1)) / steps
      return [center[0] + Math.cos(angle) * h, center[1] + Math.sin(angle) * h] as Point
    })
  }
  const left = side(1)
  const right = side(-1).reverse()
  let hole: Point[] = [...left, ...cap(points.at(-1)!, left.at(-1)!), ...right, ...cap(points[0]!, right.at(-1)!)]
  const area = hole.reduce((sum, [x, y], index) => {
    const [nx, ny] = hole[(index + 1) % hole.length]!
    return sum + x * ny - nx * y
  }, 0)
  // The disc runs clockwise on screen (positive), so the hole runs the other way
  if (area > 0) hole = hole.reverse()
  const d =
    `M${cx - r} ${cy} A${r} ${r} 0 1 1 ${cx + r} ${cy} A${r} ${r} 0 1 1 ${cx - r} ${cy} Z ` +
    `M${hole.map(([x, y]) => `${round(x)} ${round(y)}`).join(" L")} Z`
  return { type: "path", d, solid: true }
}

// The corner badges, the only source for every icon's stacked mark. They sit in the bottom right and run
// into the padding: the far centerline is on 15.25, so the stroke's edge touches the canvas edge. Most fit the box
// 10.25 to 15.25; round and tall marks reach further up and left. Spread one after the base shapes:
//   { name: "folder-plus", shapes: [...folder, ...badges.plus] }
// Silhouette test: a mark that still reads as a filled shape with no inner lines (star, bolt, sparkle, play) is solid;
// one built from strokes or with inner detail (plus, gear) stays a line, and so do the heart and the padlock, which
// read as blobs filled. The clock is solid with its hands knocked out, the designer's small-attachment style; the
// shield is half solid. Solid badges are 0.85 of a line badge's size around the same far corner, since a filled
// shape looks bigger than a line one. Tips have no corner radius.
export const badges = {
  plus: badge(line([12.75, 10.25], [12.75, 15.25]), line([10.25, 12.75], [15.25, 12.75])),
  minus: badge(line([10.25, 12.75], [15.25, 12.75])),
  x: badge(line([11.25, 11.25], [15.25, 15.25]), line([15.25, 11.25], [11.25, 15.25])),
  check: badge(line([10.25, 13.5], [12, 15.25], [15.25, 11.75])),
  // Narrow marks sit toward the corner, so they don't float in the middle of the badge's box
  alert: badge(line([13.75, 9.25], [13.75, 12.75]), markDot(13.75, 15.25)),
  question: badge(
    {
      type: "path",
      d: "M11.75 10.6 C11.75 9.85 12.5 9.25 13.5 9.25 C14.5 9.25 15.25 9.85 15.25 10.6 C15.25 11.35 14.5 11.55 14 11.8 C13.7 11.95 13.5 12.15 13.5 12.35 V12.75",
    },
    markDot(13.5, 15.25),
  ),
  info: badge(markDot(13.75, 9.25), line([13.75, 11.75], [13.75, 15.25])),
  // A body tall enough to stay open inside and a wide shackle, so it doesn't close up into a blob at 16px
  lock: badge(
    { type: "rect", x: 10.25, y: 11.75, w: 5, h: 3.5, r: 1 },
    {
      type: "path",
      d: "M11.25 11.75 V10.5 A1.5 1.5 0 0 1 14.25 10.5 V11.75",
      part: "shackle",
    },
  ),
  // Solid, like the other small marks, its hands knocked out; drawn at a solid badge's 0.85 size around the corner
  clock: badge({
    ...discWithGap(
      12.5,
      12.5,
      2.75,
      [
        [12.5, 11],
        [12.5, 12.5],
        [13.5, 13.25],
      ],
      // The hands cut out as wide as a stroke, so they read like drawn hands
      iconGrid.stroke,
    ),
    part: "hands",
  }),
  search: badge(
    { type: "circle", cx: 12, cy: 12, r: 2.25 },
    { ...line([13.75, 13.75], [15.25, 15.25]), part: "handle" },
  ),
  // A pencil along the diagonal, its nib a sharp point bottom left
  pen: badge({
    ...closed(0.5, [9.25, 15.25], [9.75, 12.75], [13.25, 9.25], [15.25, 11.25], [11.75, 14.75]),
    radii: [0],
  }),
  settings: badge(...cog(12.25, 12.25, 1.75, 3).map((shape) => ({ ...shape, part: "gear" }))),
  sparkle: solidBadge(solid(sparkle(12.25, 12.25, 3))),
  heart: badge({
    type: "path",
    d: "M12.5 15.25 C12.5 15.25 9.75 13.7 9.75 11.8 C9.75 10.85 10.45 10.3 11.25 10.3 C11.8 10.3 12.3 10.6 12.5 11 C12.7 10.6 13.2 10.3 13.75 10.3 C14.55 10.3 15.25 10.85 15.25 11.8 C15.25 13.7 12.5 15.25 12.5 15.25 Z",
  }),
  star: solidBadge(solid(closed(0, ...starPoints(12.15, 12.6, 5, 3.25, 1.5)))),
  // Head and shoulders, both closed so they fill; 0.75 clear between them
  user: solidBadge(
    solid({ type: "circle", cx: 12.5, cy: 10.5, r: 1 }),
    solid({ type: "path", d: "M10 15.25 C10 14.25 11.1 13.5 12.5 13.5 C13.9 13.5 15 14.25 15 15.25 Z" }),
  ),
  // The designer's users badge: a solid front figure, and the one behind as a single line: the front outline shifted
  // right, from behind the front head over the back head, through the neck and down the shoulder. That line lies
  // `under` the front figure, which cuts it with the small detail gap
  users: badge(
    {
      type: "path",
      d: "M11.99 9.43 A1.525 1.525 0 0 1 13.83 11.83 C14.83 12.43 15.375 13.13 15.375 14.43 L15.375 15.25",
      under: true,
    },
    solid({ type: "circle", cx: 10.75, cy: 10.75, r: 0.9 }),
    solid({ type: "path", d: "M8.75 15.25 C8.75 14.1 9.6 13.4 10.75 13.4 C11.9 13.4 12.75 14.1 12.75 15.25 Z" }),
  ),
  // The flag curves in and down from the stem's top, like a note's flag
  music: badge({ type: "circle", cx: 11.5, cy: 14, r: 1.25 }, line([12.75, 14], [12.75, 9.25]), {
    type: "path",
    d: "M12.75 9.25 C13.25 10.5 15.25 10.25 15.25 12",
  }),
  key: badge({ type: "circle", cx: 11.5, cy: 13.5, r: 1.75 }, line([12.75, 12.25], [15.25, 9.75]), {
    ...line([14.25, 10.75], [15.25, 11.75]),
    part: "tooth",
  }),
  // Starts low like the other badges, so it bites less into the base; the notch's points are sharp
  // A line: filled it reads too heavy for its size. The points stay sharp
  bookmark: badge({
    ...closed(0.75, [11.25, 10.25], [15.25, 10.25], [15.25, 15.25], [13.25, 13.75], [11.25, 15.25]),
    radii: [undefined, undefined, 0, 0, 0],
  }),
  link: badge(
    { type: "path", d: "M10.5 11.25 A2 2 0 0 0 10.5 15.25" },
    { type: "path", d: "M13.25 11.25 A2 2 0 0 1 13.25 15.25" },
    line([10.75, 13.25], [13, 13.25]),
  ),
  cloud: badge({ ...scaled([cloudOutline], 0.56, [11.75, 12.8])[0]!, part: "badge" }),
  // core's refresh circle small, with a head longer than its scaled copy (2.25 arms), so it still reads as an arrow
  sync: badge(
    { ...scaled([refreshArrow[0]!], 0.55, [12.225, 12.25])[0]!, part: "arrow" },
    { ...line([15.25, 8.625], [15.25, 10.875], [13, 10.875]), part: "arrow" },
  ),
  // Turning back: the refresh mirrored, its head bottom left. The circle starts below its left point, so the head's
  // corner keeps clear of it
  history: badge(
    { type: "path", d: "M9.5 13.5 A3 3 0 1 0 12.25 9.25 C11.45 9.25 10.65 9.6 10.1 10.15 L9.25 11", part: "arrow" },
    { ...line([9.25, 9], [9.25, 11], [11.25, 11]), part: "arrow" },
  ),
  share: badge(line([10, 15.25], [15.25, 10]), line([11.5, 10], [15.25, 10], [15.25, 13.75])),
  reply: badge(
    { type: "path", d: "M15.25 15.25 V14 A2.25 2.25 0 0 0 13 11.75 H10.25" },
    line([12, 10], [10.25, 11.75], [12, 13.5]),
  ),
  ban: badge({ type: "circle", cx: 12.25, cy: 12.25, r: 3 }, line([10.13, 10.13], [14.37, 14.37])),
  // An outline with its right half solid, lit from one side, so it reads as a shield and not a blob
  shield: badge(
    {
      type: "path",
      d: "M12.75 9.5 L15.25 10.25 V12.25 C15.25 13.6 14.1 14.7 12.75 15.25 C11.4 14.7 10.25 13.6 10.25 12.25 V10.25 Z",
    },
    // Filled without a stroke, so the lit half ends exactly on the centre line instead of half a stroke past it
    { type: "path", d: "M12.75 9.5 L15.25 10.25 V12.25 C15.25 13.6 14.1 14.7 12.75 15.25 Z", fill: true },
  ),
  code: badge(line([11.5, 10.25], [9.25, 12.75], [11.5, 15.25]), line([13, 10.25], [15.25, 12.75], [13, 15.25])),
  up: badge(line([12.75, 15.25], [12.75, 10.25]), head([10.25, 12.75], [12.75, 10.25], [15.25, 12.75])),
  down: badge(line([12.75, 10.25], [12.75, 15.25]), head([10.25, 12.75], [12.75, 15.25], [15.25, 12.75])),
  left: badge(line([15.25, 12.75], [10.25, 12.75]), head([12.75, 10.25], [10.25, 12.75], [12.75, 15.25])),
  right: badge(line([10.25, 12.75], [15.25, 12.75]), head([12.75, 10.25], [15.25, 12.75], [12.75, 15.25])),
  switch: badge(
    line([10, 10.5], [15.25, 10.5]),
    line([14, 9.25], [15.25, 10.5], [14, 11.75]),
    line([15.25, 14], [10, 14]),
    line([11.25, 12.75], [10, 14], [11.25, 15.25]),
  ),
  pointer: solidBadge(solid(closed(0, [9.75, 9.75], [15.25, 11.75], [12.75, 12.75], [11.75, 15.25]))),
  // Eyes and a smile without the ring, which would crowd them this small
  smile: badge(markDot(11.25, 11.25), markDot(14.75, 11.25), {
    type: "path",
    d: "M11 14 C12.1 15.55 13.9 15.55 15 14",
  }),
  // The full badge box before scaling, so the solid triangle stays big enough for its points to read
  play: solidBadge(solid(closed(0, [11, 10.25], [15.25, 12.75], [11, 15.25]))),
  flag: solidBadge(
    line([10.5, 9.75], [10.5, 15.25]),
    solid(closed(0, [10.5, 9.75], [15.25, 9.75], [14.25, 11.5], [15.25, 13], [10.5, 13])),
  ),
  // Bigger than the box, with 0.75 clear between the meridian and the ring, so it stays open instead of a dark disc
  globe: badge(
    { type: "circle", cx: 11.75, cy: 11.75, r: 3.5 },
    { type: "path", d: "M11.75 8.25 C9.75 10.25 9.75 13.25 11.75 15.25 C13.75 13.25 13.75 10.25 11.75 8.25 Z" },
    line([8.25, 11.75], [15.25, 11.75]),
  ),
  // Stays a line: it needs its dot to read as a place
  pin: badge(
    {
      type: "path",
      d: "M12.5 15.25 C12.5 15.25 9.75 13.05 9.75 11.4 A2.75 2.75 0 0 1 15.25 11.4 C15.25 13.05 12.5 15.25 12.5 15.25 Z",
    },
    markDot(12.5, 11.4),
  ),
  message: solidBadge(
    solid({
      ...closed(
        1,
        [9.75, 9.75],
        [15.25, 9.75],
        [15.25, 13.5],
        [12.25, 13.5],
        [10.25, 15.25],
        [10.25, 13.5],
        [9.75, 13.5],
      ),
      radii: [undefined, undefined, undefined, 0.25, 0, 0.25, 0.25],
    }),
  ),
  // Across the corner at the box's middle, so the row cuts the base's corner like any badge
  dots: badge(dot(9.5, 12.75), dot(12.25, 12.75), dot(15, 12.75)),
  // The designer's bolt (second drawing): two solid wedges whose outer edges just meet (5 × 8 at stroke 1.25), moved so its far
  // corner sits on the badge corner
  bolt: badge(
    solid(closed(0, [13.84, 9.46], [11.84, 12.46], [13.09, 12.46])),
    solid(closed(0, [13.25, 15.25], [15.25, 12.25], [14, 12.25])),
  ),
  clip: badge({
    type: "path",
    d: "M13.05 13.05 V10.05 A1.1 1.1 0 0 1 15.25 10.05 V13.05 A2.2 2.2 0 0 1 10.85 13.05 V9.2",
  }),
  phone: badge(...phoneBadge),
  // Drawn small, then 1.2 times around the far corner, so the tuft reads at 16px
  paintbrush: badge(
    ...scaled(
      [
        line([15.25, 10], [12.75, 12.5]),
        {
          type: "path",
          d: "M11.95 11.95 C10.7 11.95 10 12.9 10 14 C10 14.55 9.75 15 9.5 15.25 C11.55 15.25 13.05 14.7 13.05 13.05 Z",
        },
      ],
      1.2,
      [6.55, 6.55],
    ),
  ),
  // A rosette and its two ribbon tails
  award: badge(
    { type: "circle", cx: 12.75, cy: 11.5, r: 1.75 },
    {
      ...line([11.5, 12.75], [11.25, 15.25], [12.75, 14.5], [14.25, 15.25], [14, 12.75]),
      radius: 0.25,
      radii: [undefined, 0, undefined, 0],
    },
    // The ribbon filled, a bare fill up to the ring's centreline: the ring's stroke covers its top edge, so the
    // rosette's inside stays blank
    {
      type: "path",
      d: "M11.5 12.75 L11.25 15.25 L12.75 14.5 L14.25 15.25 L14 12.75 A1.75 1.75 0 0 1 11.5 12.75 Z",
      fill: true,
    },
  ),
  // A cube in perspective: the outline and the three edges meeting at its near corner. Taller than the box, like the
  // round marks, so its faces stay open at 16px
  cube: badge(
    {
      ...line([12.5, 9.25], [15.25, 10.75], [15.25, 13.75], [12.5, 15.25], [9.75, 13.75], [9.75, 10.75]),
      closed: true,
      radius: 0.5,
    },
    { ...line([9.75, 10.75], [12.5, 12.25], [15.25, 10.75]), radius: 0.25 },
    line([12.5, 12.25], [12.5, 15.25]),
  ),
  // text.ts's headphones mark in the corner: the band and two solid ear pads
  headphones: badge(
    { type: "path", d: "M10.25 15.25 V13 A2.5 2.5 0 0 1 15.25 13 V15.25" },
    { ...line([10.25, 13.5], [11.5, 13.5], [11.5, 15.25], [10.25, 15.25]), closed: true, radius: 0.25, solid: true },
    { ...line([15.25, 13.5], [14, 13.5], [14, 15.25], [15.25, 15.25]), closed: true, radius: 0.25, solid: true },
  ),
  document: badge(
    {
      ...closed(1.5, [9.25, 8], [12.5, 8], [15.25, 10.75], [15.25, 15.25], [9.25, 15.25]),
      radii: [undefined, 0.5, 0.5],
    },
    { ...line([12.5, 8], [12.5, 10.75], [15.25, 10.75]), radius: 0.5 },
  ),
  // A line: filled it reads as a drop
  fire: badge({
    type: "path",
    d: "M12.65 15.25 A2.6 2.6 0 0 1 10 12.65 C10 11 11.55 10 12.25 8.4 C13.2 9.35 13.35 10.15 13.2 11 C13.75 10.7 14.15 10.3 14.3 9.75 C15 10.45 15.25 11.55 15.25 12.65 A2.6 2.6 0 0 1 12.65 15.25 Z",
  }),
  gavel: badge(
    closed(0.5, [13.5, 10.75], [12.25, 9.5], [9.5, 12.25], [10.75, 13.5]),
    line([12.25, 12.25], [15.25, 15.25]),
  ),
  leaf: solidBadge(
    solid({
      type: "path",
      d: "M10.25 15.25 C10.25 11.95 11.95 10.25 15.25 10.25 C15.25 13.55 13.55 15.25 10.25 15.25 Z",
    }),
  ),
  // core's video camera small: the body a line, the lens beside it solid
  video: badge(
    { type: "rect", x: 8.25, y: 11, w: 5, h: 4.25, r: 1 },
    { ...closed(0.25, [13.25, 12.625], [15.25, 11.75], [15.25, 14.5], [13.25, 13.625]), part: "lens", solid: true },
  ),
  // Snooze: a Z in the corner, attached like any badge
  snooze: badge({ ...line([11.25, 11.25], [15.25, 11.25], [11.25, 15.25], [15.25, 15.25]), part: "z" }),
}
export type BadgeName = keyof typeof badges

// A shape's centerline bounds, for moving badges between anchors
function bounds(shapes: IconShape[]): [number, number, number, number] {
  const box: [number, number, number, number] = [Infinity, Infinity, -Infinity, -Infinity]
  const add = ([x, y]: Point) => {
    box[0] = Math.min(box[0], x)
    box[1] = Math.min(box[1], y)
    box[2] = Math.max(box[2], x)
    box[3] = Math.max(box[3], y)
  }
  for (const shape of shapes) {
    if (shape.type === "circle") {
      add([shape.cx - shape.r, shape.cy - shape.r])
      add([shape.cx + shape.r, shape.cy + shape.r])
    } else if (shape.type === "rect") {
      add([shape.x, shape.y])
      add([shape.x + shape.w, shape.y + shape.h])
    } else {
      const d = shape.type === "line" ? linePath(shape.points, shape.closed, shape.radius, shape.radii) : shape.d
      for (const path of flattenPath(d)) path.points.forEach(add)
    }
  }
  return box
}

/**
 * A kit badge at another anchor, same shape and size. Bottom right stays the default; direction marks go where the motion
 * is. `top-right` mirrors the badge's place (not its drawing) to the top right corner: its far edge on 0.75 instead of
 * 15.25, for "top" variants (rows-plus-top). `top-center` also centers it, for an arrow into or out of a tray or
 * container through its top edge (inbox-arrow-down)
 */
export function badgeAt(shapes: IconShape[], anchor: "top-right" | "top-center"): IconShape[] {
  const [x0, y0, x1, y1] = bounds(shapes)
  // Quarter units, so the moved badge stays on the grid
  const quarter = (value: number) => Math.round(value * 4) / 4
  const dy = quarter(16 - y1 - y0)
  const dx = anchor === "top-center" ? quarter(8 - (x0 + x1) / 2) : 0
  return nudge(shapes, dx, dy)
}
