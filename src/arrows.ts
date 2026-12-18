import { coreIcons } from "./core.ts"
// Arrows, navigation and cursors
import { renderShapes, round, type IconDraft, type IconShape, type Point } from "./engine.ts"
import {
  badges,
  cloudRaised,
  dot,
  markDot,
  line,
  nudge,
  rectangleHorizontal,
  ring,
  radiusFor,
  scaled,
  slashAt,
} from "./kit.ts"
import { glyphOne } from "./text.ts"

// Families are drawn once, pointing up (or up-right for diagonals), and turned or mirrored around the canvas center
type Turn = (point: Point) => Point
const cw: Turn = ([x, y]) => [16 - y, x]
const half: Turn = ([x, y]) => [16 - x, 16 - y]
const ccw: Turn = ([x, y]) => [y, 16 - x]
const flipX: Turn = ([x, y]) => [16 - x, y]

// Absolute M L C A Z paths only; a mirror flips each arc's sweep
function turnPath(d: string, turn: Turn, mirrored: boolean): string {
  const tokens = d.match(/[A-Za-z]|-?\d*\.?\d+/g) ?? []
  const out: string[] = []
  let index = 0
  while (index < tokens.length) {
    const command = tokens[index++]!
    out.push(command)
    if (command === "Z") continue
    const take = () => Number(tokens[index++])
    const pair = () => {
      const [x, y] = turn([take(), take()])
      out.push(`${x} ${y}`)
    }
    const isNumber = () => index < tokens.length && !/[A-Za-z]/.test(tokens[index]!)
    while (isNumber()) {
      if (command === "A") {
        const rx = take()
        const ry = take()
        const rotation = take()
        const large = take()
        const sweep = take()
        out.push(`${rx} ${ry} ${rotation} ${large} ${mirrored ? 1 - sweep : sweep}`)
      }
      pair()
    }
  }
  return out.join(" ").replace(/ ([A-Z])/g, " $1")
}

function turned(shapes: IconShape[], turn: Turn, mirrored = false): IconShape[] {
  return shapes.map((shape) => {
    if (shape.type === "line") return { ...shape, points: shape.points.map(turn) }
    if (shape.type === "circle") {
      const [cx, cy] = turn([shape.cx, shape.cy])
      return { ...shape, cx, cy }
    }
    if (shape.type === "rect") {
      const [ax, ay] = turn([shape.x, shape.y])
      const [bx, by] = turn([shape.x + shape.w, shape.y + shape.h])
      return { ...shape, x: Math.min(ax, bx), y: Math.min(ay, by), w: Math.abs(bx - ax), h: Math.abs(by - ay) }
    }
    return { ...shape, d: turnPath(shape.d, turn, mirrored) }
  })
}

// Four icons from one drawn pointing up: {dir} becomes up, right, down, left
function fourWays(name: string, up: IconShape[]): IconDraft[] {
  return [
    { name: name.replace("{dir}", "up"), shapes: up },
    { name: name.replace("{dir}", "right"), shapes: turned(up, cw) },
    { name: name.replace("{dir}", "down"), shapes: turned(up, half) },
    { name: name.replace("{dir}", "left"), shapes: turned(up, ccw) },
  ]
}

// Four icons from one drawn pointing up-right
function fourDiagonals(name: string, upRight: IconShape[]): IconDraft[] {
  return [
    { name: name.replace("{dir}", "up-right"), shapes: upRight },
    { name: name.replace("{dir}", "down-right"), shapes: turned(upRight, cw) },
    { name: name.replace("{dir}", "down-left"), shapes: turned(upRight, half) },
    { name: name.replace("{dir}", "up-left"), shapes: turned(upRight, ccw) },
  ]
}

const shapesOf = (name: string): IconShape[] => {
  const icon = coreIcons.find((entry) => entry.name === name)
  if (!icon) throw new Error(`core icon ${name} is missing`)
  return icon.shapes
}

const head = (points: Point[]): IconShape => ({ ...line(...points), part: "head" })
const square: IconShape = shapesOf("square")[0]!

// Block arrow, pointing up. Every big arrow has the same slim shape (the designer's pick): a head 8 wide and 5 tall, a
// stem 3 wide. The tip and the head's two ends are sharp (tips); the inner corners where the stem meets the head stay
// tight, so the head reads as one plate; the stem's foot rounds by its width (radiusFor)
const bigArrowRadii = [radiusFor(3), 0.25, 0, 0, 0, 0.25, radiusFor(3)]
const bigArrowPoints = (tip: number, base: number, foot: number): Point[] => [
  [6.5, foot],
  [6.5, base],
  [4, base],
  [8, tip],
  [12, base],
  [9.5, base],
  [9.5, foot],
]
const bigArrow: IconShape = {
  type: "line",
  points: bigArrowPoints(2.25, 7.25, 13.75),
  closed: true,
  radius: 1,
  radii: bigArrowRadii,
}
const bigArrowDash: IconShape[] = [
  {
    type: "line",
    points: bigArrowPoints(2, 7, 10.75),
    closed: true,
    radius: 1,
    radii: bigArrowRadii,
  },
  line([6.5, 13.75], [9.5, 13.75]),
]

// Sorting: an arrow on the left, two marks stacked on the right
const sortArrow = (down: boolean): IconShape[] =>
  down
    ? [
        line([4.5, 2.75], [4.5, 13.25]),
        head([
          [1.75, 10.5],
          [4.5, 13.25],
          [7.25, 10.5],
        ]),
      ]
    : [
        line([4.5, 13.25], [4.5, 2.75]),
        head([
          [1.75, 5.5],
          [4.5, 2.75],
          [7.25, 5.5],
        ]),
      ]
// Every glyph sits on one column and two rows, 4 tall
const glyphColumn = 12
const glyphTop = 2.25
const glyphBottom = 9.75
const glyphHeight = 4
// The A's legs, and its crossbar ending exactly on them so its caps stay inside the legs' strokes
const aHalf = 1.75
const aBar = 2.75
const aBarHalf = aHalf * (aBar / glyphHeight)
const glyph = {
  zero: (y: number): IconShape => ({ type: "rect", x: glyphColumn - 1.5, y, w: 3, h: glyphHeight, r: 1.5 }),
  // text.ts's 1 (flag, stem, foot), as wide as the 0 so they line up
  one: (y: number): IconShape[] => glyphOne(glyphColumn, y, y + glyphHeight, 3),
  a: (y: number): IconShape[] => [
    line([glyphColumn - aHalf, y + glyphHeight], [glyphColumn, y], [glyphColumn + aHalf, y + glyphHeight]),
    line([glyphColumn - aBarHalf, y + aBar], [glyphColumn + aBarHalf, y + aBar]),
  ],
  z: (y: number): IconShape => ({
    type: "line",
    points: [
      [glyphColumn - 1.75, y],
      [glyphColumn + 1.75, y],
      [glyphColumn - 1.75, y + glyphHeight],
      [glyphColumn + 1.75, y + glyphHeight],
    ],
  }),
}
const sortIcon = (name: string, down: boolean, marks: IconShape[]): IconDraft => ({
  name,
  shapes: nudge([...sortArrow(down), ...marks], 0.25, 0),
})
// Bars 4 apart, closer than the arrow is long, so they read as one list
const sortBars = (lengths: number[]) =>
  lengths.map((length, index) => line([10.25, 4 + index * 4], [10.25 + length, 4 + index * 4]))
const narrowWide = sortBars([1.25, 2.5, 3.75])
const wideNarrow = sortBars([3.75, 2.5, 1.25])

// Axis icons, drawn with a vertical axis and marks to the left and right. Named by the axis: this drawing is -vertical,
// its quarter turn -horizontal
const axis = [line([8, 2.75], [8, 13.25])]
const dashedAxis = [line([8, 2.75], [8, 4.25]), line([8, 7.25], [8, 8.75]), line([8, 11.75], [8, 13.25])]
const arrowsFrom = [
  line([11, 8], [14.25, 8]),
  head([
    [12, 5.75],
    [14.25, 8],
    [12, 10.25],
  ]),
  line([5, 8], [1.75, 8]),
  head([
    [4, 5.75],
    [1.75, 8],
    [4, 10.25],
  ]),
]
const arrowsTo = [
  line([14.25, 8], [11, 8]),
  head([
    [13.25, 5.75],
    [11, 8],
    [13.25, 10.25],
  ]),
  line([1.75, 8], [5, 8]),
  head([
    [2.75, 5.75],
    [5, 8],
    [2.75, 10.25],
  ]),
]
const chevronsFrom = [line([11.25, 5], [14.25, 8], [11.25, 11]), line([4.75, 5], [1.75, 8], [4.75, 11])]
const chevronsTo = [line([14.25, 5], [11.25, 8], [14.25, 11]), line([1.75, 5], [4.75, 8], [1.75, 11])]
// A divider you drag is the same drawing as chevrons leaving an axis, so the separator names point here
const axisAliases: Record<string, string[]> = {
  "chevrons-from-axis-vertical": ["separator-vertical"],
  "chevrons-from-axis-horizontal": ["separator-horizontal"],
}
const axisPair = (name: string, shapes: IconShape[]): IconDraft[] =>
  [
    { name: `${name}-vertical`, shapes },
    { name: `${name}-horizontal`, shapes: turned(shapes, cw) },
  ].map((icon) => (axisAliases[icon.name] ? { ...icon, aliases: axisAliases[icon.name] } : icon))

// A diagonal exit from an open circle, pointing up-right
const circleExit: IconShape[] = [
  { type: "path", d: "M6.75 1.88 A6.25 6.25 0 1 0 14.12 9.25" },
  { ...line([8, 8], [13.75, 2.25]), part: "arrow" },
  { ...line([9.75, 2.25], [13.75, 2.25], [13.75, 6.25]), part: "arrow" },
]

// An open square with an arrow coming in from the top right, pointing down-left
const squareEnter: IconShape[] = [
  {
    type: "line",
    points: [
      [6.25, 2.75],
      [2.75, 2.75],
      [2.75, 13.25],
      [13.25, 13.25],
      [13.25, 9.75],
    ],
    radius: 2.5,
  },
  { ...line([13.25, 2.75], [6.75, 9.25]), part: "arrow" },
  { ...line([6.75, 5.75], [6.75, 9.25], [10.25, 9.25]), part: "arrow" },
]

const circleArrowUp = [
  ring,
  line([8, 11.25], [8, 4.75]),
  head([
    [5, 7.75],
    [8, 4.75],
    [11, 7.75],
  ]),
]
const chevronUp = line([5, 9.5], [8, 6.5], [11, 9.5])
// Closer than two free chevrons, and nudged 0.25 toward where they point, so the pair looks centered in its frame
const chevronsUp = [line([5.75, 7.25], [8, 5], [10.25, 7.25]), line([5.75, 10.5], [8, 8.25], [10.25, 10.5])]
const squareArrowUp = [
  square,
  line([8, 11], [8, 5]),
  head([
    [5.25, 7.75],
    [8, 5],
    [10.75, 7.75],
  ]),
]
const squareArrowUpRight = [
  square,
  line([5.5, 10.5], [10.5, 5.5]),
  head([
    [6.5, 5.5],
    [10.5, 5.5],
    [10.5, 9.5],
  ]),
]

// Corners, drawn going down and turning left; the other seven are its mirrors and turns
const transpose: Turn = ([x, y]) => [y, x]
const antiTranspose: Turn = ([x, y]) => [16 - y, 16 - x]
const flipY: Turn = ([x, y]) => [x, 16 - y]
const cornerDownLeft: IconShape[] = [
  {
    type: "line",
    points: [
      [12.75, 2.75],
      [12.75, 10],
      [3, 10],
    ],
    radius: 2.5,
  },
  head([
    [6.25, 6.75],
    [3, 10],
    [6.25, 13.25],
  ]),
]

// Two arcs chasing each other clockwise, each with core refresh's head
const refreshArc: IconShape[] = [
  { type: "path", d: "M2.52 7.5 A5.5 5.5 0 0 1 8 2.5 C9.55 2.5 11.05 3.15 12.15 4.2 L13.5 5.5" },
  head([
    [13.5, 2.25],
    [13.5, 5.5],
    [10.25, 5.5],
  ]),
]
const refreshCw = [...refreshArc, ...turned(refreshArc, half)]
const refreshCcw = turned(refreshCw, flipX, true)
const slash: IconShape = { ...line([2.75, 13.25], [13.25, 2.75]), part: "slash", cut: "left" }
const off = (shapes: IconShape[]): IconShape[] => [...shapes, slash]

// Cutters for arrows through a cloud; corner badges come from kit.ts
const badge = (shape: IconShape): IconShape => ({ ...shape, part: "badge", cut: "around" })

// A globe with its bottom right quarter left open for a mark: ring, equator and meridians all end on each other, so
// nothing floats. The marks are compact, to keep 1.5 clear of the open quarter's edges.
const globeOpen: IconShape[] = [
  { type: "path", d: "M14.25 8 A6.25 6.25 0 1 0 8 14.25" },
  { type: "path", d: "M8 1.75 C6 3.5 5.25 5.75 5.25 8 C5.25 10.25 6 12.5 8 14.25" },
  { type: "path", d: "M8 1.75 C10 3.5 10.75 5.75 10.75 8" },
  line([1.75, 8], [14.25, 8]),
]
// Every globe mark sits in the room the ban sign cuts: the globe is cut once by the ban sign, and the other marks are
// drawn into that same opening without cutting more, so equator, meridian and ring end in the same place for all four
const globeCut = renderShapes([...globeOpen, ...badges.ban]).slice(0, globeOpen.length)
const uncut = (shapes: IconShape[]): IconShape[] => shapes.map((shape) => ({ ...shape, cut: undefined }))
const globeMarks = {
  check: uncut(badges.check),
  plus: uncut(badges.plus),
  x: uncut(badges.x),
  ban: uncut(badges.ban),
}

// Map pin with its inner circle swapped for a mark
const pinOutline = shapesOf("map-pin")[0]!
const insideMarks: Record<string, IconShape[]> = {
  check: [line([6.25, 6.75], [7.5, 8], [9.75, 5.5])],
  minus: [line([6, 6.75], [10, 6.75])],
  plus: [line([8, 4.75], [8, 8.75]), line([6, 6.75], [10, 6.75])],
  x: [line([6.5, 5.25], [9.5, 8.25]), line([9.5, 5.25], [6.5, 8.25])],
}

// Cursors: the arrow alone, and the arrow with a tail. The tip (first point) is sharp like every tip; the other corners
// round. Every small cursor is this one scaled, so its radii scale with it and the tip stays sharp
const cursor: IconShape = {
  type: "line",
  points: [
    [3, 3],
    [13, 6.75],
    [8.25, 8.25],
    [6.75, 13],
  ],
  closed: true,
  radius: 1,
  radii: [0],
}
const classicCursor: IconShape = {
  type: "line",
  points: [
    [4.25, 2],
    [11.5, 9.25],
    [9, 9.25],
    [10.5, 13],
    [8, 14],
    [6.5, 10.25],
    [4.25, 12.5],
  ],
  closed: true,
  radius: 0.75,
  // A sharp tip; tight inner corners keep the tail's slot open
  radii: [0, undefined, 0.25, 0.5, 0.5, 0.25, undefined],
}
// The cursor at 0.725 (7.25 across), its tip at dx, dy. A small mark inside a frame, so it reads as a silhouette
const cursorSmall = (dx: number, dy: number): IconShape => ({
  ...scaled([cursor], 0.725, [dx + 3.625, dy + 3.625])[0]!,
  solid: true,
})

const cloudUp = [cloudRaised]

// Core map with its outline opened at the left fold's foot: the badge would cut the bottom edge into a stub there
const mapOpen: IconShape[] = [
  {
    type: "line",
    points: [
      [5.75, 12.25],
      [1.75, 13.75],
      [1.75, 3.75],
      [5.75, 2.25],
      [10.25, 3.75],
      [14.25, 2.25],
      [14.25, 12.25],
    ],
    radius: 1,
  },
  line([5.75, 2.25], [5.75, 12.25]),
  line([10.25, 3.75], [10.25, 13.75]),
]

const signPlate: IconShape = {
  type: "line",
  points: [
    [2.75, 4],
    [10.75, 4],
    [13.25, 6.5],
    [10.75, 9],
    [2.75, 9],
  ],
  closed: true,
  radius: 1.5,
  radii: [undefined, undefined, 0.75],
}
const milestone: IconShape[] = [signPlate, line([8, 1.75], [8, 4]), line([8, 9], [8, 14.25])]
const plate = (points: Point[]): IconShape => ({ type: "line", points, closed: true, radius: 1 })

// Round two: arcs, dashes and small heads shared by the families below
// A horizontal drawing and its quarter turn, named -x and -y
const pairXY = (name: string, shapes: IconShape[]): IconDraft[] => [
  { name: `${name}-x`, shapes },
  { name: `${name}-y`, shapes: turned(shapes, cw) },
]
// An arc around the canvas center, clockwise from `from` to `to` degrees (0 is 3 o'clock)
const arcAt = (r: number, deg: number): Point => {
  const angle = (deg * Math.PI) / 180
  return [round(8 + Math.cos(angle) * r), round(8 + Math.sin(angle) * r)]
}
const arc = (r: number, from: number, to: number): IconShape => {
  const [ax, ay] = arcAt(r, from)
  const [bx, by] = arcAt(r, to)
  return { type: "path", d: `M${ax} ${ay} A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${bx} ${by}` }
}
// Core refresh's head and the curve that leads into it, from the top of the circle; the rest of the circle varies
const refreshHead: IconShape[] = [
  { type: "path", d: "M8 2.5 C9.55 2.5 11.05 3.15 12.15 4.2 L13.5 5.5", part: "arrow" },
  head([
    [13.5, 2.25],
    [13.5, 5.5],
    [10.25, 5.5],
  ]),
]
const refreshShapes = shapesOf("refresh")
const rotateCcw = turned(refreshShapes, flipX, true)
// The refresh circle solid from 9 o'clock into the head, the rest as three dashes 3 apart like the dashed axis, ending
// where core refresh's circle ends. A long solid run, so the arrow reads before the dashes do
const refreshDashed: IconShape[] = [
  { type: "path", d: "M2.5 8 A5.5 5.5 0 0 1 8 2.5 C9.55 2.5 11.05 3.15 12.15 4.2 L13.5 5.5", part: "arrow" },
  refreshHead[1]!,
  ...Array.from({ length: 3 }, (_, index) => {
    const span = (180 - 5.2) / 3
    const gap = (3 / 5.5) * (180 / Math.PI)
    const end = 180 - index * span - gap
    return arc(5.5, round(end - (span - gap)), round(end))
  }),
]
// The circle starts at a dot, 0.75 clear of the arc's end
const refreshDot: IconShape[] = [
  {
    type: "path",
    d: `M${arcAt(5.5, 56).join(" ")} A5.5 5.5 0 1 1 8 2.5 C9.55 2.5 11.05 3.15 12.15 4.2 L13.5 5.5`,
    part: "arrow",
  },
  refreshHead[1]!,
  dot(...arcAt(5.5, 30)),
]
// History's head with a short arc, the rest of the circle trailing off in dots
const rotateDotted: IconShape[] = [
  {
    type: "path",
    d: "M13.48 8.5 A5.5 5.5 0 0 0 8 2.5 C6.45 2.5 4.95 3.15 3.85 4.2 L2.5 5.5",
    part: "arrow",
  },
  head([
    [2.5, 2.25],
    [2.5, 5.5],
    [5.75, 5.5],
  ]),
  ...[35, 70, 105, 140].map((deg) => markDot(...arcAt(5.5, deg))),
]

// Block arrow to a line: the big arrow, shorter, with the line past its tip
const bigArrowToLine: IconShape[] = [
  {
    type: "line",
    points: bigArrowPoints(4.75, 9.75, 14.25),
    closed: true,
    radius: 1,
    radii: bigArrowRadii,
  },
  // As wide as the head
  line([4, 1.75], [12, 1.75]),
]

// A loop around a box: three sides and the top run back to a head, pointing up-left
const backLoop: IconShape[] = [
  {
    type: "line",
    points: [
      [2.75, 9.25],
      [2.75, 13.25],
      [13.25, 13.25],
      [13.25, 5],
      [3, 5],
    ],
    radius: 2.5,
  },
  head([
    [5.75, 2.25],
    [3, 5],
    [5.75, 7.75],
  ]),
]

// An L with a head at both ends, its corner bottom left
const cornerBoth: IconShape[] = [
  {
    type: "line",
    points: [
      [4.25, 1.75],
      [4.25, 11.75],
      [14.25, 11.75],
    ],
    radius: 2.5,
  },
  head([
    [2, 4],
    [4.25, 1.75],
    [6.5, 4],
  ]),
  head([
    [12, 9.5],
    [14.25, 11.75],
    [12, 14],
  ]),
]

// The open corner of a box, bottom left, for arrows leaving it or coming into it
const boxCorner: IconShape = {
  type: "line",
  points: [
    [2.75, 6.75],
    [2.75, 13.25],
    [9.25, 13.25],
  ],
  radius: 2.5,
}
const fromCorner: IconShape[] = [
  boxCorner,
  { ...line([6.5, 9.5], [13.25, 2.75]), part: "arrow" },
  head([
    [8.5, 2.75],
    [13.25, 2.75],
    [13.25, 7.5],
  ]),
]
const toCorner: IconShape[] = [
  boxCorner,
  { ...line([13.25, 2.75], [6, 10]), part: "arrow" },
  head([
    [6, 6],
    [6, 10],
    [10, 10],
  ]),
]

const hub: IconShape = { type: "circle", cx: 8, cy: 8, r: 1.75 }
// A transaction runs left and right out of the hub; the arrow keeps 0.75 clear of it
const sideOut: IconShape[] = [
  line([4.25, 8], [1.75, 8]),
  head([
    [3.75, 6],
    [1.75, 8],
    [3.75, 10],
  ]),
]

// Two arrows side by side, pointing up, the second one shorter
const twoArrowsUp: IconShape[] = [
  line([5, 13.25], [5, 2.75]),
  head([
    [2.5, 5.25],
    [5, 2.75],
    [7.5, 5.25],
  ]),
  line([11, 13.25], [11, 6.25]),
  head([
    [8.5, 8.75],
    [11, 6.25],
    [13.5, 8.75],
  ]),
]

// Three arcs chasing each other clockwise on one circle, each ending in a head. The head points along the chord of the
// arc's last stretch, not the tangent at its tip, so it follows the curve instead of pointing out of the circle. The
// circle is big (r 5.5) and centered on the canvas, so the heads reach into the padding (allowed in icon-check)
const spinArcs: IconShape[] = [30, 150, 270].flatMap((end) => {
  const r = 5.5
  const tip = arcAt(r, end)
  const from = arcAt(r, end - 22)
  const length = Math.hypot(tip[0] - from[0], tip[1] - from[1])
  const along: Point = [(tip[0] - from[0]) / length, (tip[1] - from[1]) / length]
  const across: Point = [-along[1], along[0]]
  const arm = 2.5 * Math.SQRT1_2
  const at = (side: number): Point => [
    round(Math.round((tip[0] + (side * across[0] - along[0]) * arm) * 4) / 4),
    round(Math.round((tip[1] + (side * across[1] - along[1]) * arm) * 4) / 4),
  ]
  return [arc(r, end - 90, end), head([at(1), tip, at(-1)])]
})

// Carets: triangles with one radius on every corner, the tip included (the designer's pick, an exception to sharp
// tips): 0.75 on the big caret, 0.25 on the small ones, 0 on the four-way ones, too small to round
const caretUp: IconShape = {
  type: "line",
  points: [
    [2.75, 11],
    [13.25, 11],
    [8, 4.5],
  ],
  closed: true,
  radius: 0.75,
}
// The caret itself moved, its tip 3 from the line. The line is as wide as the caret looks with its rounded corners
const caretToLineUp: IconShape[] = [line([4, 3.25], [12, 3.25]), ...nudge([caretUp], 0, 1.75)]
const caretFromLineUp: IconShape[] = [...nudge([caretUp], 0, -1.75), line([4, 12.75], [12, 12.75])]
// The filled caret, like the kit's d-caret: a small solid triangle for menus and toggles, next to the line carets
const caretFilledUp: IconShape = {
  type: "line",
  points: [
    [5.25, 9.5],
    [10.75, 9.5],
    [8, 6.75],
  ],
  closed: true,
  radius: 0.25,
  solid: true,
}
// Small carets pointing out of the canvas, at its edges
const caretSmall = (points: Point[]): IconShape => ({
  type: "line",
  points,
  closed: true,
  radius: 0.25,
})
const caretEdgeRight = caretSmall([
  [10.75, 5],
  [10.75, 11],
  [14.25, 8],
])
const caretEdgeLeft = turned([caretEdgeRight], flipX)[0]!
// Four carets: as big as their corners allow (0.5 clear), and sharp, since a round join on a caret this small leaves a
// blob
const caretFourRight: IconShape = {
  type: "line",
  points: [
    [11.5, 5.75],
    [11.5, 10.25],
    [14.25, 8],
  ],
  closed: true,
}
const caretFourWays = [caretFourRight, ...[cw, half, ccw].map((turn) => turned([caretFourRight], turn)[0]!)]
// Carets around an axis
const caretsFrom = [
  caretSmall([
    [11, 5],
    [11, 11],
    [14.25, 8],
  ]),
  caretSmall([
    [5, 5],
    [5, 11],
    [1.75, 8],
  ]),
]
const caretsTo = [
  caretSmall([
    [14.25, 5],
    [14.25, 11],
    [11, 8],
  ]),
  caretSmall([
    [1.75, 5],
    [1.75, 11],
    [5, 8],
  ]),
]

// Layers: a dashed box where it was, a solid one where it goes
const ghostBox: IconShape[] = [
  {
    type: "line",
    points: [
      [4.5, 2.25],
      [2.25, 2.25],
      [2.25, 6.5],
      [4.5, 6.5],
    ],
    radius: 1.5,
  },
  {
    type: "line",
    points: [
      [11.5, 2.25],
      [13.75, 2.25],
      [13.75, 6.5],
      [11.5, 6.5],
    ],
    radius: 1.5,
  },
  line([7.5, 2.25], [8.5, 2.25]),
  line([7.5, 6.5], [8.5, 6.5]),
]
const moveToBottomBox: IconShape[] = [...ghostBox, { type: "rect", x: 2.25, y: 9.5, w: 11.5, h: 4.25, r: 1.5 }]

// A hand pointing up with its index finger, thumb out to the left. The index finger's edge runs on down into the fist
// and one more line splits it, so the folded fingers read
// The palm runs from the bottom into the thumb in one smooth curve that bulges out, tangent to the bottom edge and to
// the thumb at 45°; the thumb rounds at its tip and its upper edge runs back into the index finger
const hand: IconShape[] = [
  {
    type: "path",
    d: "M5.25 10.45 V3.5 A1.25 1.25 0 0 1 7.75 3.5 V7.25 H11.75 A1.75 1.75 0 0 1 13.5 9 V10.5 C13.5 12.75 11.5 14.25 8.75 14.25 C5.5 14.25 4.2 12.5 2.65 10.95 A1.1 1.1 0 0 1 4.2 9.4 Z",
  },
  line([7.75, 7.25], [7.75, 9.25]),
  line([10.75, 7.25], [10.75, 9.25]),
]
// The hand at 0.8 on the canvas floor, leaving room above the fingertip for a tap ring (touch-tap)
const handSmall = scaled(hand, 0.8, [7.75, 9.25])
// The fingertip's center in handSmall: (6.5, 3.5) in the hand
const tapAt = (degrees: number): Point => {
  const angle = (degrees * Math.PI) / 180
  return [round(6.55 + 3.5 * Math.cos(angle)), round(5.65 + 3.5 * Math.sin(angle))]
}

// The cursor `size` across, its tip at x, y
const cursorAt = (x: number, y: number, size: number): IconShape =>
  scaled([cursor], size / 10, [x + size / 2, y + size / 2])[0]!
const wideCorner: IconShape = {
  type: "line",
  points: [
    [1.75, 6.5],
    [1.75, 4.5],
    [5.25, 4.5],
  ],
  radius: 1,
}

// Bases with variants in this list, so a fix to the base reaches them
const locateShapes: IconShape[] = [
  { type: "circle", cx: 8, cy: 8, r: 4.75 },
  line([8, 1.75], [8, 4.75]),
  line([8, 11.25], [8, 14.25]),
  line([1.75, 8], [4.75, 8]),
  line([11.25, 8], [14.25, 8]),
]

export const arrowsIcons: IconDraft[] = [
  ...fourWays("arrow-big-{dir}", [bigArrow]),
  ...fourWays("arrow-big-{dir}-dash", bigArrowDash),

  ...fourWays("arrow-{dir}-to-line", [
    line([3.25, 2.75], [12.75, 2.75]),
    line([8, 13.25], [8, 5.75]),
    head([
      [4.5, 9.25],
      [8, 5.75],
      [11.5, 9.25],
    ]),
  ]),
  // Turned half way, up-from-line is down-from-line: the line stays where the arrow starts
  ...fourWays("arrow-{dir}-from-line", [
    line([3.25, 13.25], [12.75, 13.25]),
    line([8, 10.25], [8, 2.75]),
    head([
      [4.5, 6.25],
      [8, 2.75],
      [11.5, 6.25],
    ]),
  ]),
  {
    name: "arrows-up-from-line",
    shapes: [
      line([2.75, 13.25], [13.25, 13.25]),
      line([4.25, 10.25], [4.25, 2.75]),
      head([
        [2, 5],
        [4.25, 2.75],
        [6.5, 5],
      ]),
      line([11.75, 10.25], [11.75, 2.75]),
      head([
        [9.5, 5],
        [11.75, 2.75],
        [14, 5],
      ]),
    ],
  },
  {
    name: "arrow-up-from-dot",
    shapes: [
      line([8, 9.75], [8, 2.75]),
      head([
        [4.5, 6.25],
        [8, 2.75],
        [11.5, 6.25],
      ]),
      dot(8, 13.25),
    ],
  },
  {
    name: "arrow-down-to-dot",
    shapes: [
      line([8, 2.75], [8, 9.75]),
      head([
        [4.5, 6.25],
        [8, 9.75],
        [11.5, 6.25],
      ]),
      dot(8, 13.25),
    ],
  },

  sortIcon("arrow-down-0-1", true, [glyph.zero(glyphTop), ...glyph.one(glyphBottom)]),
  sortIcon("arrow-down-1-0", true, [...glyph.one(glyphTop), glyph.zero(glyphBottom)]),
  sortIcon("arrow-up-0-1", false, [glyph.zero(glyphTop), ...glyph.one(glyphBottom)]),
  sortIcon("arrow-up-1-0", false, [...glyph.one(glyphTop), glyph.zero(glyphBottom)]),
  sortIcon("arrow-down-a-z", true, [...glyph.a(glyphTop), glyph.z(glyphBottom)]),
  sortIcon("arrow-down-z-a", true, [glyph.z(glyphTop), ...glyph.a(glyphBottom)]),
  sortIcon("arrow-up-a-z", false, [...glyph.a(glyphTop), glyph.z(glyphBottom)]),
  sortIcon("arrow-up-z-a", false, [glyph.z(glyphTop), ...glyph.a(glyphBottom)]),
  sortIcon("arrow-down-narrow-wide", true, narrowWide),
  sortIcon("arrow-down-wide-narrow", true, wideNarrow),
  sortIcon("arrow-up-narrow-wide", false, narrowWide),
  sortIcon("arrow-up-wide-narrow", false, wideNarrow),

  ...axisPair("arrows-from-axis", [...axis, ...arrowsFrom]),
  ...axisPair("arrows-from-axis-dashed", [...dashedAxis, ...arrowsFrom]),
  ...axisPair("arrows-to-axis", [...axis, ...arrowsTo]),
  ...axisPair("arrows-to-axis-dashed", [...dashedAxis, ...arrowsTo]),
  ...axisPair("chevrons-from-axis", [...axis, ...chevronsFrom]),
  ...axisPair("chevrons-from-axis-dashed", [...dashedAxis, ...chevronsFrom]),
  ...axisPair("chevrons-to-axis", [...axis, ...chevronsTo]),
  ...axisPair("chevrons-to-axis-dashed", [...dashedAxis, ...chevronsTo]),

  { name: "chevron-first", shapes: [line([4.5, 4], [4.5, 12]), line([11.5, 4], [7.5, 8], [11.5, 12])] },
  { name: "chevron-last", shapes: [line([11.5, 4], [11.5, 12]), line([4.5, 4], [8.5, 8], [4.5, 12])] },
  { name: "chevrons-down-up", shapes: [line([5, 2.5], [8, 5.5], [11, 2.5]), line([5, 13.5], [8, 10.5], [11, 13.5])] },
  { name: "chevrons-left-right", shapes: [line([6, 5], [3, 8], [6, 11]), line([10, 5], [13, 8], [10, 11])] },
  {
    name: "chevrons-right-left",
    shapes: [line([2.5, 5], [5.5, 8], [2.5, 11]), line([13.5, 5], [10.5, 8], [13.5, 11])],
  },

  ...fourWays("circle-arrow-{dir}", circleArrowUp),
  ...fourDiagonals("circle-arrow-{dir}-exit", circleExit),
  ...fourWays("circle-chevron-{dir}", [ring, chevronUp]),
  ...fourWays("circle-chevrons-{dir}", [ring, ...chevronsUp]),

  ...fourWays("square-arrow-{dir}", squareArrowUp),
  ...fourDiagonals("square-arrow-{dir}", squareArrowUpRight),
  ...fourWays("square-chevron-{dir}", [square, chevronUp]),
  ...fourWays("square-chevrons-{dir}", [square, ...chevronsUp]),
  // external-link is the up-right exit, logout the right exit, login the right enter, upload and download the rest
  ...fourDiagonals("square-arrow-{dir}-exit", shapesOf("external-link")).filter(
    (icon) => !icon.name.includes("up-right"),
  ),
  { name: "square-arrow-down-exit", shapes: turned(shapesOf("logout"), cw) },
  { name: "square-arrow-left-exit", shapes: turned(shapesOf("logout"), flipX, true) },
  { name: "square-arrow-up-enter", shapes: turned(shapesOf("login"), ccw) },
  { name: "square-arrow-left-enter", shapes: turned(shapesOf("login"), flipX, true) },
  { name: "square-arrow-down-left-enter", shapes: squareEnter },
  { name: "square-arrow-up-left-enter", shapes: turned(squareEnter, cw) },
  { name: "square-arrow-up-right-enter", shapes: turned(squareEnter, half) },
  { name: "square-arrow-down-right-enter", shapes: turned(squareEnter, ccw) },
  // Corners
  { name: "corner-down-left", shapes: cornerDownLeft },
  { name: "corner-down-right", shapes: turned(cornerDownLeft, flipX) },
  { name: "corner-up-left", shapes: turned(cornerDownLeft, flipY) },
  { name: "corner-up-right", shapes: turned(cornerDownLeft, half) },
  { name: "corner-right-up", shapes: turned(cornerDownLeft, transpose) },
  { name: "corner-left-down", shapes: turned(cornerDownLeft, antiTranspose) },
  { name: "corner-left-up", shapes: turned(cornerDownLeft, cw) },
  { name: "corner-right-down", shapes: turned(cornerDownLeft, ccw) },

  // Move: long shafts, small heads
  {
    name: "move",
    shapes: [
      line([8, 1.75], [8, 14.25]),
      line([1.75, 8], [14.25, 8]),
      ...[0, 1, 2, 3].map(
        (index) =>
          turned(
            [
              head([
                [5.75, 4],
                [8, 1.75],
                [10.25, 4],
              ]),
            ],
            [(p: Point) => p, cw, half, ccw][index]!,
          )[0]!,
      ),
    ],
  },
  {
    name: "move-horizontal",
    shapes: [
      line([1.75, 8], [14.25, 8]),
      head([
        [4.5, 5.25],
        [1.75, 8],
        [4.5, 10.75],
      ]),
      head([
        [11.5, 5.25],
        [14.25, 8],
        [11.5, 10.75],
      ]),
    ],
  },
  {
    name: "move-vertical",
    shapes: [
      line([8, 1.75], [8, 14.25]),
      head([
        [5.25, 4.5],
        [8, 1.75],
        [10.75, 4.5],
      ]),
      head([
        [5.25, 11.5],
        [8, 14.25],
        [10.75, 11.5],
      ]),
    ],
  },
  {
    name: "move-diagonal",
    shapes: [
      line([3.25, 12.75], [12.75, 3.25]),
      head([
        [8, 3.25],
        [12.75, 3.25],
        [12.75, 8],
      ]),
      head([
        [3.25, 8],
        [3.25, 12.75],
        [8, 12.75],
      ]),
    ],
  },
  {
    name: "move-diagonal-2",
    shapes: [
      line([3.25, 3.25], [12.75, 12.75]),
      head([
        [3.25, 8],
        [3.25, 3.25],
        [8, 3.25],
      ]),
      head([
        [12.75, 8],
        [12.75, 12.75],
        [8, 12.75],
      ]),
    ],
  },
  ...fourWays("move-{dir}", [
    line([8, 14.25], [8, 1.75]),
    head([
      [5.25, 4.5],
      [8, 1.75],
      [10.75, 4.5],
    ]),
  ]),
  ...fourDiagonals("move-{dir}", [
    line([2.75, 13.25], [13.25, 2.75]),
    head([
      [8.75, 2.75],
      [13.25, 2.75],
      [13.25, 7.25],
    ]),
  ]),

  // Refresh and rotate: core refresh is rotate-cw, history is rotate-ccw-clock
  { name: "refresh-cw", shapes: refreshCw },
  { name: "refresh-ccw", shapes: refreshCcw },
  {
    name: "refresh-ccw-dot",
    shapes: [...refreshCcw, dot(8, 8)],
  },
  { name: "refresh-cw-off", shapes: off(refreshCw) },
  { name: "rotate-ccw", shapes: rotateCcw },
  { name: "rotate-cw-clock", shapes: turned(shapesOf("history"), flipX, true) },
  {
    name: "repeat-2",
    shapes: [
      {
        type: "line",
        points: [
          [7.5, 13.25],
          [4, 13.25],
          [4, 2.75],
        ],
        radius: 2,
      },
      head([
        [1.75, 5],
        [4, 2.75],
        [6.25, 5],
      ]),
      {
        type: "line",
        points: [
          [8.5, 2.75],
          [12, 2.75],
          [12, 13.25],
        ],
        radius: 2,
      },
      head([
        [9.75, 11],
        [12, 13.25],
        [14.25, 11],
      ]),
    ],
  },
  { name: "repeat-off", shapes: off(shapesOf("repeat")) },
  {
    name: "import",
    shapes: [
      {
        type: "line",
        points: [
          [4.25, 5.25],
          [2.75, 5.25],
          [2.75, 13.75],
          [13.25, 13.75],
          [13.25, 5.25],
          [11.75, 5.25],
        ],
        radius: 1.5,
      },
      { ...line([8, 2.25], [8, 10.25]), part: "arrow" },
      { ...line([5.75, 8], [8, 10.25], [10.25, 8]), part: "arrow" },
    ],
  },

  // Locate
  {
    name: "locate",
    shapes: locateShapes,
  },
  {
    name: "locate-fixed",
    shapes: [...locateShapes, markDot(8, 8)],
  },
  {
    name: "locate-off",
    shapes: off(locateShapes),
  },

  // Cursors and navigation
  {
    name: "mouse-pointer-2",
    shapes: [
      {
        type: "line",
        points: [
          [2.75, 2.75],
          [14.25, 6.85],
          [9.05, 9.05],
          [6.85, 14.25],
        ],
        closed: true,
        radius: 1,
        radii: [0.8],
      },
    ],
  },
  // The classic system cursor: an upright arrow, straight left edge, 45° right edge, and a short slanted tail, one
  // outline. mouse-pointer-2 is the arrowhead alone.
  { name: "mouse-pointer", shapes: nudge([classicCursor], 0.75, 0) },
  // A smaller arrow so the ban sign can be big enough to read
  {
    name: "mouse-pointer-ban",
    shapes: [cursorAt(2.25, 2.25, 8.5), ...badges.ban],
  },
  {
    name: "mouse-pointer-click",
    shapes: nudge(
      [
        cursorSmall(6.75, 6.75),
        line([6.75, 1.75], [6.75, 3.25]),
        line([1.75, 6.75], [3.25, 6.75]),
        line([3.25, 3.25], [4, 4]),
      ],
      0.75,
      0.75,
    ),
  },
  {
    name: "square-mouse-pointer",
    shapes: [
      {
        type: "line",
        points: [
          [6.75, 13.25],
          [2.75, 13.25],
          [2.75, 2.75],
          [13.25, 2.75],
          [13.25, 6.75],
        ],
        radius: 2.5,
      },
      cursorSmall(7, 7),
    ],
  },
  {
    name: "navigation-2",
    shapes: [
      {
        type: "line",
        points: [
          [8, 1.75],
          [13, 13.75],
          [8, 11],
          [3, 13.75],
        ],
        closed: true,
        radius: 1,
        radii: [0],
      },
    ],
  },

  // Map pins, maps and globes
  ...Object.entries(insideMarks).map(([mark, shapes]) => ({
    name: `map-pin-${mark}-inside`,
    shapes: [pinOutline, ...shapes],
  })),
  { name: "map-plus", shapes: [...mapOpen, ...badges.plus] },
  { name: "map-minus", shapes: [...mapOpen, ...badges.minus] },
  { name: "globe-check", shapes: [...globeCut, ...globeMarks.check] },
  { name: "globe-plus", shapes: [...globeCut, ...globeMarks.plus] },
  { name: "globe-x", shapes: [...globeCut, ...globeMarks.x] },
  { name: "globe-ban", shapes: [...globeCut, ...globeMarks.ban] },
  // One road winding from the start stop to the end stop, touching both
  {
    name: "route",
    shapes: [
      { type: "circle", cx: 3.5, cy: 12, r: 1.75 },
      { type: "path", d: "M5.25 12 L10.75 12 A2 2 0 0 0 10.75 8 L5.25 8 A2 2 0 0 1 5.25 4 L10.75 4" },
      { type: "circle", cx: 12.5, cy: 4, r: 1.75 },
    ],
  },
  // A signpost: the pole runs through above the sign, so it doesn't read as a hammer
  { name: "milestone", shapes: milestone },
  // Two signs pointing opposite ways on one pole: where paths split
  {
    name: "signpost",
    shapes: [
      plate([
        [5, 2],
        [11.75, 2],
        [13.25, 3.5],
        [11.75, 5],
        [5, 5],
      ]),
      plate([
        [11, 8],
        [4.25, 8],
        [2.75, 9.5],
        [4.25, 11],
        [11, 11],
      ]),
      line([8, 5], [8, 8]),
      line([8, 11], [8, 14.25]),
    ],
  },

  // Clouds: the arrow cuts the cloud's bottom open and starts low enough to leave its top in one piece
  {
    name: "cloud-download",
    shapes: [...cloudUp, badge(line([8, 8], [8, 14.25])), badge(line([5.75, 12], [8, 14.25], [10.25, 12]))],
  },
  {
    name: "cloud-upload",
    shapes: [...cloudUp, badge(line([8, 14.25], [8, 7.5])), badge(line([5.75, 9.75], [8, 7.5], [10.25, 9.75]))],
  },

  // Media
  {
    name: "rectangle-horizontal-play",
    shapes: [
      rectangleHorizontal,
      {
        type: "line",
        points: [
          [6.75, 5.75],
          [10.25, 8],
          [6.75, 10.25],
        ],
        closed: true,
        solid: true,
        radius: radiusFor(4.5, 0.2),
        // The tip is sharp
        radii: [undefined, 0],
      },
    ],
  },

  // Round two
  ...fourWays("arrow-big-{dir}-to-line", bigArrowToLine),
  { name: "arrow-back-to-up-left", shapes: backLoop },
  { name: "arrow-back-to-up-right", shapes: turned(backLoop, flipX) },
  { name: "arrow-back-to-bottom-left", shapes: turned(backLoop, flipY) },
  { name: "arrow-back-to-bottom-right", shapes: turned(backLoop, half) },
  { name: "arrow-corner-up-right", shapes: cornerBoth },
  { name: "arrow-corner-bottom-right", shapes: turned(cornerBoth, flipY) },
  { name: "arrow-corner-bottom-left", shapes: turned(cornerBoth, half) },
  { name: "arrow-dashed-rotate-clockwise", shapes: refreshDashed },
  { name: "arrow-dashed-rotate-anticlockwise", shapes: turned(refreshDashed, flipX, true) },
  { name: "arrow-dot-rotate-clockwise", shapes: refreshDot },
  { name: "arrow-dot-rotate-anticlockwise", shapes: turned(refreshDot, flipX, true) },
  { name: "arrow-dotted-rotate-anticlockwise", shapes: rotateDotted },
  { name: "arrow-from-corner-up-right", shapes: fromCorner },
  { name: "arrow-from-corner-bottom-right", shapes: turned(fromCorner, cw) },
  { name: "arrow-from-corner-bottom-left", shapes: turned(fromCorner, half) },
  { name: "arrow-from-corner-up-left", shapes: turned(fromCorner, ccw) },
  { name: "arrow-to-corner-bottom-left", shapes: toCorner },
  { name: "arrow-to-corner-top-left", shapes: turned(toCorner, cw) },
  { name: "arrow-to-corner-top-right", shapes: turned(toCorner, half) },
  { name: "arrow-to-corner-bottom-right", shapes: turned(toCorner, ccw) },
  { name: "arrows-transaction", shapes: [hub, ...sideOut, ...turned(sideOut, flipX)] },
  {
    name: "arrows-cross",
    shapes: [
      line([2.25, 13.75], [13.75, 2.25]),
      head([
        [10, 2.25],
        [13.75, 2.25],
        [13.75, 6],
      ]),
      line([2.25, 2.25], [6.25, 6.25]),
      line([9.75, 9.75], [13.75, 13.75]),
      head([
        [13.75, 10],
        [13.75, 13.75],
        [10, 13.75],
      ]),
    ],
  },
  {
    name: "arrows-diagonal-opposite-direction",
    shapes: [
      line([2.25, 10.25], [9.25, 3.25]),
      head([
        [5.75, 3.25],
        [9.25, 3.25],
        [9.25, 6.75],
      ]),
      line([13.75, 5.75], [6.75, 12.75]),
      head([
        [10.25, 12.75],
        [6.75, 12.75],
        [6.75, 9.25],
      ]),
    ],
  },
  ...fourWays("arrows-{dir}", twoArrowsUp),
  ...pairXY("arrows-reduce", [
    line([1.75, 8], [6.25, 8]),
    head([
      [4, 5.75],
      [6.25, 8],
      [4, 10.25],
    ]),
    line([14.25, 8], [9.75, 8]),
    head([
      [12, 5.75],
      [9.75, 8],
      [12, 10.25],
    ]),
  ]),
  { name: "arrows-spin", shapes: spinArcs },

  // Carets
  ...fourWays("caret-{dir}", [caretUp]),
  ...fourWays("caret-{dir}-filled", [caretFilledUp]),
  ...fourWays("caret-{dir}-to-line", caretToLineUp),
  ...fourWays("caret-{dir}-from-line", caretFromLineUp),
  ...pairXY("caret-expand", [caretEdgeLeft, caretEdgeRight]),
  { name: "caret-all-directions", shapes: [...caretFourWays, markDot(8, 8)] },
  ...axisPair("carets-from-axis", [...axis, ...caretsFrom]),
  ...axisPair("carets-from-axis-dashed", [...dashedAxis, ...caretsFrom]),
  ...axisPair("carets-to-axis", [...axis, ...caretsTo]),
  ...axisPair("carets-to-axis-dashed", [...dashedAxis, ...caretsTo]),

  {
    name: "conversion",
    shapes: [
      line([2.75, 6.25], [13.25, 6.25]),
      head([
        [10.25, 3.25],
        [13.25, 6.25],
      ]),
      line([13.25, 9.75], [2.75, 9.75]),
      head([
        [5.75, 12.75],
        [2.75, 9.75],
      ]),
    ],
  },
  // A 16:9 frame: the corners are mirrored, not turned, so they stay on one wide rectangle
  {
    name: "expand-wide",
    shapes: [wideCorner, ...turned([wideCorner], flipX), ...turned([wideCorner], flipY), ...turned([wideCorner], half)],
  },
  {
    name: "move-3d",
    shapes: nudge(
      [
        line([4.5, 1.75], [4.5, 11.5], [14.25, 11.5]),
        head([
          [2.25, 4],
          [4.5, 1.75],
          [6.75, 4],
        ]),
        head([
          [12, 9.25],
          [14.25, 11.5],
          [12, 13.75],
        ]),
        line([4.5, 11.5], [9.25, 6.75]),
      ],
      -0.25,
      0.25,
    ),
  },
  { name: "move-to-bottom", shapes: moveToBottomBox },
  { name: "move-to-left", shapes: turned(moveToBottomBox, cw) },
  { name: "move-to-top", shapes: turned(moveToBottomBox, half) },
  { name: "move-to-right", shapes: turned(moveToBottomBox, ccw) },
  { name: "pointer", shapes: hand },
  { name: "pointer-off", shapes: off(hand) },
  // The tap: a ring arc over the fingertip
  {
    name: "touch-tap",
    shapes: [
      ...handSmall,
      { type: "path", d: `M${tapAt(205).join(" ")} A3.5 3.5 0 0 1 ${tapAt(335).join(" ")}`, part: "ring" },
    ],
  },
  { name: "refresh-off", shapes: off(refreshShapes) },
  { name: "refresh-plus", shapes: [...refreshShapes, line([8, 5.75], [8, 10.25]), line([5.75, 8], [10.25, 8])] },
  {
    name: "reposition",
    shapes: [
      { type: "circle", cx: 4, cy: 4.25, r: 2.25 },
      { type: "circle", cx: 4, cy: 11.75, r: 2.25 },
      line([9.75, 5.5], [12, 3.25], [14.25, 5.5]),
      line([9.75, 10.5], [12, 12.75], [14.25, 10.5]),
    ],
  },
  {
    name: "return-key",
    shapes: [
      { type: "rect", x: 1.75, y: 1.75, w: 12.5, h: 12.5, r: 2.5 },
      {
        type: "line",
        points: [
          [11, 5],
          [11, 9.25],
          [5, 9.25],
        ],
        radius: 1.5,
      },
      head([
        [7, 7.25],
        [5, 9.25],
        [7, 11.25],
      ]),
    ],
  },
  { name: "rotate-ccw-check", shapes: [...rotateCcw, line([5.5, 8.25], [7.25, 10], [10.5, 6.5])] },
  // The x sits toward the open bottom right, clear of the head
  {
    name: "rotate-ccw-x",
    shapes: [...rotateCcw, line([7.25, 7.25], [10.25, 10.25]), line([10.25, 7.25], [7.25, 10.25])],
  },
  // The slash moved up left, so it takes the circle's loose start with it instead of leaving a stub. ⟍ would run through
  // the head
  { name: "rotate-ccw-off", shapes: [...rotateCcw, slashAt([2.25, 12.75], [12.75, 2.25])] },
  { name: "rotate-ccw-key", shapes: [...rotateCcw, ...badges.key] },
  // Two text lines, closer than the usual 3 so they read as one block inside the circle
  {
    name: "arrow-anticlockwise-text",
    shapes: [...rotateCcw, line([7, 7.5], [10.5, 7.5]), line([5.5, 10], [10.5, 10])],
  },
]
