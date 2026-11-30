import { coreIcons } from "./core.ts"
// Text, letters, digits and math
import { round, type IconDraft, type IconShape, type Point } from "./engine.ts"
import {
  badges,
  dot,
  markDot,
  line,
  mirrorX,
  mirrorY,
  nudge,
  ring,
  slashAcross,
  refreshArrow,
  starPoints,
  starTips,
  turn,
  rectangleHorizontal,
  scaled,
  shapesOf,
  squareOutline,
  sparkles,
  underSparkle,
} from "./kit.ts"
import { seal } from "./people.ts"

const slash: IconShape = { ...line([2.75, 13.25], [13.25, 2.75]), part: "slash", cut: "left" }

const quarter = (value: number) => Math.round(value * 4) / 4

// The one capital A, at any height: a flat top 1 across, so the counter stays open even when small, legs spreading 2
// per 7 down, and a crossbar at 0.64 of the height that stops inside the legs, so its caps hide in their strokes
export function glyphA(cx: number, top: number, bottom: number): IconShape[] {
  const height = bottom - top
  const half = quarter(0.5 + (height * 2) / 7)
  const depth = quarter(height * 0.64)
  const reach = Math.floor((0.5 + ((half - 0.5) * depth) / height) * 4) / 4
  return [
    { ...line([cx - half, bottom], [cx - 0.5, top], [cx + 0.5, top], [cx + half, bottom]), radius: 0.5 },
    line([cx - reach, top + depth], [cx + reach, top + depth]),
  ]
}

// The one capital N (letter-n, nigerian-naira): sharp, round-joined bends, since a rounded acute bend sits higher than
// the stems' caps and looks short
export const glyphN = (left: number, right: number, top: number, bottom: number): IconShape => ({
  type: "line",
  points: [
    [left, bottom],
    [left, top],
    [right, bottom],
    [right, top],
  ],
})

// A lowercase a: a round bowl with its stem on the right, standing on `bottom`
const glyphLowerA = (cx: number, bottom: number, r: number): IconShape[] => [
  { type: "circle", cx, cy: bottom - r, r },
  line([cx + r, bottom - r * 2], [cx + r, bottom]),
]

// A capital B, `width` across from the stem: the bottom bowl a little wider than the top
function glyphB(x: number, top: number, bottom: number, width: number): IconShape[] {
  // Bowl heights on half units, so their radii and ends stay on quarters
  const mid = top + Math.round((bottom - top) * 0.47 * 2) / 2
  const topR = (mid - top) / 2
  const bottomR = (bottom - mid) / 2
  return [
    {
      type: "path",
      d: `M${x} ${top} H${x + width - 0.5 - topR} A${topR} ${topR} 0 0 1 ${x + width - 0.5 - topR} ${mid} H${x} Z`,
    },
    {
      type: "path",
      d: `M${x} ${mid} H${x + width - bottomR} A${bottomR} ${bottomR} 0 0 1 ${x + width - bottomR} ${bottom} H${x} Z`,
    },
  ]
}

// The squareOutline container, like check-square

// Core's book, an open book with a spine
const book: IconShape[] = shapesOf(coreIcons, "book")

// Core's clipboard: the board opens at the clip
const clipboard: IconShape[] = shapesOf(coreIcons, "clipboard")

// Core's copy: the back sheet ends on the front's edges, marks center on the front sheet (9.75, 9.75)
const copy: IconShape[] = shapesOf(coreIcons, "copy")

// Core's search lens and handle
const lens: IconShape[] = shapesOf(coreIcons, "search")

// The list lines under every list-* mark (list-plus, list-x, list-check; media's list-music and list-video draw the
// same), long to short so the mark fits bottom right
export const listLines: IconShape[] = [
  line([2.75, 4], [13.25, 4]),
  line([2.75, 8], [9.25, 8]),
  line([2.75, 12], [6.75, 12]),
]

// The delete key, pointing left; delete-right mirrors it
const deleteKey: IconShape[] = [
  {
    type: "line",
    points: [
      [5.25, 3.25],
      [14.25, 3.25],
      [14.25, 12.75],
      [5.25, 12.75],
      [1.75, 8],
    ],
    closed: true,
    radius: 2,
    radii: [1, undefined, undefined, 1, 1],
  },
  line([7.75, 6.25], [11.25, 9.75]),
  line([11.25, 6.25], [7.75, 9.75]),
]

// Core's grid tiles, the bottom-right one left out for a mark
const tile = (x: number, y: number): IconShape => ({ type: "rect", x, y, w: 4.75, h: 4.75, r: 1.5 })
// core grid without its bottom right tile
const threeTiles: IconShape[] = shapesOf(coreIcons, "grid").slice(0, 3)

// The heading H, left of a digit set between x 10 and 14 and y 3.25 and 12.75. Every heading uses these as they are,
// with no nudge, so the H and the digit sit in the same place from 1 to 6.
export const headingH: IconShape[] = [line([2, 3.25], [2, 12.75]), line([7, 3.25], [7, 12.75]), line([2, 8], [7, 8])]

// The one 1, at any size: a flag half the foot's width out to the left, a stem, and a foot `width` across, so a 1 fills
// its column as wide as a 0 beside it. heading-1, binary, file-digit and the sort icons all draw this one.
export const glyphOne = (cx: number, top: number, bottom: number, width: number): IconShape[] => [
  // A sharp top corner: a rounded one would pull the stem below the top of the digits beside it
  line([cx - width / 2, top + quarter(width * 0.4375)], [cx, top], [cx, bottom]),
  line([cx - width / 2, bottom], [cx + width / 2, bottom]),
]
// Small digits 4.5 tall around `cx`. The 0 is a 3-wide pill and the 1 keeps a 3.5 foot: a closed 0 carries more ink
// than a 1, so the narrower 0 keeps them the same weight at 16px
const digitOne = (cx: number, top: number): IconShape[] => glyphOne(cx, top, top + 4.5, 3.5)
const digitZero = (cx: number, top: number): IconShape => ({
  type: "rect",
  x: cx - 1.5,
  y: top,
  w: 3,
  h: 4.5,
  r: 1.5,
})

const tilde = (y: number): IconShape => ({
  type: "path",
  d: `M2.75 ${y} C4.5 ${y - 1.5} 6 ${y - 1.5} 8 ${y} C10 ${y + 1.5} 11.5 ${y + 1.5} 13.25 ${y}`,
})

const pen: Point[] = [
  [3.25, 10.25],
  [10.5, 3],
  [13, 5.5],
  [5.75, 12.75],
  [2.75, 13.25],
]

// The text-plus, -minus and -x card: two lines, so the badge has the bottom right to itself
const textCard: IconShape[] = [squareOutline, line([5, 5.5], [11, 5.5]), line([5, 8.5], [8.5, 8.5])]

// A table pulled apart between two rows: the upper part's bottom end (open at the top), a dashed cut in
// panel-top-dashed's rhythm, the lower part's top end (open at the bottom), both with the same columns.
// table-columns-split is it turned
const tableRowsSplit: IconShape[] = [
  { type: "path", d: "M1.75 1.75 V3.25 A2 2 0 0 0 3.75 5.25 H12.25 A2 2 0 0 0 14.25 3.25 V1.75" },
  line([6, 1.75], [6, 5.25]),
  line([10, 1.75], [10, 5.25]),
  line([1.75, 8], [3.25, 8]),
  line([5.75, 8], [6.75, 8]),
  line([9.25, 8], [10.25, 8]),
  line([12.75, 8], [14.25, 8]),
  { type: "path", d: "M1.75 14.25 V12.75 A2 2 0 0 1 3.75 10.75 H12.25 A2 2 0 0 1 14.25 12.75 V14.25" },
  line([6, 10.75], [6, 14.25]),
  line([10, 10.75], [10, 14.25]),
]

// A base drawn in another file, reused as it is so the variant never drifts from it

// A small four-point star that cuts, for spots other than the badge corner (eraser, text-a); corner sparkles come from
// kit.ts's badges
const sparkle = (cx: number, cy: number, r = 2.25): IconShape => {
  const k = round(r * 0.3)
  return {
    type: "path",
    d:
      `M${cx} ${cy - r} C${cx + 0.1} ${cy - k} ${cx + k} ${cy - 0.1} ${cx + r} ${cy} ` +
      `C${cx + k} ${cy + 0.1} ${cx + 0.1} ${cy + k} ${cx} ${cy + r} ` +
      `C${cx - 0.1} ${cy + k} ${cx - k} ${cy + 0.1} ${cx - r} ${cy} ` +
      `C${cx - k} ${cy - 0.1} ${cx - 0.1} ${cy - k} ${cx} ${cy - r} Z`,
    part: "sparkle",
  }
}
const sparkleAt = (cx: number, cy: number, r = 2.25): IconShape => ({
  ...sparkle(cx, cy, r),
  cut: "around",
  solid: true,
})

// A closed book, its pages a band along the bottom; the cover leaves a 9.5 tall field for a mark around 8, 6.5
export const bookClosed: IconShape = {
  type: "path",
  d: "M2.75 12.75 V4 A2.25 2.25 0 0 1 5 1.75 H12.25 A1 1 0 0 1 13.25 2.75 V13.25 A1 1 0 0 1 12.25 14.25 H4.25 A1.5 1.5 0 0 1 4.25 11.25 H13.25",
}

// A small filled caret, like the kit's d-caret: `w` across its base, half as tall, its tip sharp
const fieldCaret = (cx: number, cy: number, w: number, dir: "up" | "down"): IconShape => {
  const h = w / 2
  const [base, tip] = dir === "down" ? [cy - h / 2, cy + h / 2] : [cy + h / 2, cy - h / 2]
  return { ...line([cx - w / 2, base], [cx + w / 2, base], [cx, tip]), closed: true, solid: true }
}
// Small headphones for a mark inside an object (book-headphones, files.ts's file-headphone): the band runs straight
// down into the cups' outer walls, like core's headphones, and the cups are solid, since an outlined cup closes up
// this small. `bottom` is the cups' bottom
export const headphonesMark = (cx: number, bottom: number): IconShape[] => [
  {
    type: "path",
    d: `M${cx - 2.5} ${bottom} V${bottom - 2.25} A2.5 2.5 0 0 1 ${cx + 2.5} ${bottom - 2.25} V${bottom}`,
  },
  {
    ...line([cx - 2.5, bottom - 1.75], [cx - 1.25, bottom - 1.75], [cx - 1.25, bottom], [cx - 2.5, bottom]),
    closed: true,
    radius: 0.25,
    solid: true,
  },
  {
    ...line([cx + 2.5, bottom - 1.75], [cx + 1.25, bottom - 1.75], [cx + 1.25, bottom], [cx + 2.5, bottom]),
    closed: true,
    radius: 0.25,
    solid: true,
  },
]

// The one serif T for every T that stands for type (letter-t stays a plain letter), with core type's proportions: the
// bar's ends drop a sixth of the height, the foot is 0.42 of the bar, never smaller than a readable serif (drop 1,
// foot 2.5). Shared with files.ts and layout.ts
export const serifT = (cx: number, top: number, bottom: number, width: number): IconShape[] => {
  const drop = Math.max(1, quarter((bottom - top) / 6))
  const foot = Math.max(2.5, quarter(width * 0.42))
  const [left, right] = [cx - width / 2, cx + width / 2]
  return [
    line([left, top + drop], [left, top], [right, top], [right, top + drop]),
    line([cx, top], [cx, bottom]),
    line([cx - foot / 2, bottom], [cx + foot / 2, bottom]),
  ]
}

// A form field and the marks it carries (dropdown, select, number-input): wide and low like a real input, with a
// filled caret, since a chevron crowds a field this low
const field: IconShape = { type: "rect", x: 1.75, y: 5, w: 12.5, h: 6, r: 2 }
const fieldText = line([4.5, 8], [6.5, 8])
const fieldCaretDown = fieldCaret(10, 8, 2.5, "down")
// select and number-input: a shorter field, the up and down carets beside it, where they have room
const fieldShort: IconShape = { type: "rect", x: 1.75, y: 5, w: 8, h: 6, r: 2 }
const fieldCarets: IconShape[] = [fieldCaret(12.75, 5.75, 3, "up"), fieldCaret(12.75, 10.25, 3, "down")]
// The field on top, for an open dropdown
const fieldTop: IconShape[] = [
  { type: "rect", x: 1.75, y: 1.75, w: 12.5, h: 6, r: 2 },
  fieldCaret(10.5, 4.75, 2.5, "down"),
]

// Turns shapes around the canvas center, for objects drawn upright and laid along the diagonal
function tilt(shapes: IconShape[], degrees = 45): IconShape[] {
  const a = (degrees * Math.PI) / 180
  const move = ([x, y]: Point): Point => [
    Math.round((8 + (x - 8) * Math.cos(a) - (y - 8) * Math.sin(a)) * 100) / 100,
    Math.round((8 + (x - 8) * Math.sin(a) + (y - 8) * Math.cos(a)) * 100) / 100,
  ]
  return shapes.map((shape) => (shape.type === "line" ? { ...shape, points: shape.points.map(move) } : shape))
}

// The tall T beside a mark (type-scale, text-size-change, text-scale-y)
const tallT: IconShape[] = serifT(5.25, 2.75, 13.25, 7)

// Small marks in a table: centered on its left edge (columns) or its top edge (rows), cutting the edge open
const mark = (shape: IconShape): IconShape => ({ ...shape, part: "mark", cut: "around" })
const xMarkAt = (cx: number, cy: number): IconShape[] => [
  mark(line([cx - 1.5, cy - 1.5], [cx + 1.5, cy + 1.5])),
  mark(line([cx + 1.5, cy - 1.5], [cx - 1.5, cy + 1.5])),
]
const plusMarkAt = (cx: number, cy: number): IconShape[] => [
  mark(line([cx, cy - 1.75], [cx, cy + 1.75])),
  mark(line([cx - 1.75, cy], [cx + 1.75, cy])),
]

// Core's grid tile, and the same tile left empty: only its four corners, shortened so the gaps read at 16px
const tileCorners = (x: number, y: number): IconShape[] => tileCornersAt(x, y, 4.75)
function tileCornersAt(x: number, y: number, s: number): IconShape[] {
  const r = 1.5
  const corner = (cx: number, cy: number, from: number) => {
    const a = ((from + 12) * Math.PI) / 180
    const b = ((from + 78) * Math.PI) / 180
    const at = (angle: number) => `${round(cx + Math.cos(angle) * r)} ${round(cy + Math.sin(angle) * r)}`
    return { type: "path", d: `M${at(a)} A${r} ${r} 0 0 1 ${at(b)}` } as IconShape
  }
  return [
    corner(x + r, y + r, 180),
    corner(x + s - r, y + r, 270),
    corner(x + s - r, y + s - r, 0),
    corner(x + r, y + s - r, 90),
  ]
}

const coreShapes = (name: string) => shapesOf(coreIcons, name)
// The pen keeps more than 1.75 clear of a corner badge on its own, so its badges skip the cut
const uncut = (shapes: IconShape[]): IconShape[] =>
  shapes.map(({ cut: _cut, ...shape }) => ({ ...shape, part: "badge" }) as IconShape)

// Centering offsets from scripts/icon-check.ts, applied below so the drawings keep their plain coordinates
const offsets: Record<string, [number, number]> = {
  "a-large-small": [0, -0.75],
  subscript: [0, -0.75],
  superscript: [0, 0.75],
  eraser: [0, -1.25],
  // eraser's offset, so the variant keeps the eraser where eraser has it
  "eraser-sparkle": [0, -1.25],
  "list-chevrons-down-up": [-0.5, 0],
  "list-chevrons-up-down": [-0.5, 0],
  summary: [0, -0.5],
  ligature: [-0.25, 0.25],
  "list-end": [0, -0.5],
  "list-start": [0, 0.5],
  "dropdown-list": [0, 0.5],
  bookmarks: [0, 0.25],
  "text-scale-y": [0.25, 0],
  "pilcrow-right": [0.25, 0],
  "text-initial": [0, 0.75],
  "text-search": [-0.5, -0.25],
  "text-wrap": [0, -0.75],
  "line-height": [0.25, 0],
  signature: [0, -0.25],
  sigma: [-0.5, 0],
  pi: [0, -0.75],
  angle: [-0.25, 0],
  regex: [-0.75, 0.75],
  "pencil-line": [0, -0.25],
  "letter-c": [0.75, 0],
  "letter-m": [0, -0.75],
  "letter-v": [0, 0.5],
  "letter-w": [0, 0.75],
  "list-restart": [-0.25, -0.5],
}

// Bases with variants in this list, so a fix to the base reaches them
const equalShapes: IconShape[] = [line([3.25, 6], [12.75, 6]), line([3.25, 10], [12.75, 10])]
const equalApproximatelyShapes: IconShape[] = [tilde(6), tilde(10)]
const squarePlusShapes: IconShape[] = [squareOutline, line([8, 5], [8, 11]), line([5, 8], [11, 8])]
const weightShapes: IconShape[] = [
  { type: "circle", cx: 8, cy: 4.5, r: 2.25 },
  {
    type: "line",
    points: [
      [4.25, 6.75],
      [11.75, 6.75],
      [13.75, 13.75],
      [2.25, 13.75],
    ],
    closed: true,
    radius: 1.5,
  },
]
const link2Shapes: IconShape[] = [
  { type: "path", d: "M6.25 4.75 H5 A3.25 3.25 0 0 0 5 11.25 H6.25" },
  { type: "path", d: "M9.75 4.75 H11 A3.25 3.25 0 0 1 11 11.25 H9.75" },
  line([5.25, 8], [10.75, 8]),
]
const copiesShapes: IconShape[] = [
  { type: "rect", x: 1.75, y: 7.75, w: 12.5, h: 6.5, r: 2 },
  line([3.25, 4.75], [12.75, 4.75]),
  line([4.75, 1.75], [11.25, 1.75]),
]
const grid3x3Shapes: IconShape[] = [
  squareOutline,
  line([6, 1.75], [6, 14.25]),
  line([10, 1.75], [10, 14.25]),
  line([1.75, 6], [14.25, 6]),
  line([1.75, 10], [14.25, 10]),
]
const gridSquareCircleShapes: IconShape[] = [
  tile(1.75, 1.75),
  { type: "circle", cx: 12, cy: 4, r: 2.25 },
  { type: "circle", cx: 4, cy: 12, r: 2.25 },
  tile(9.5, 9.5),
]
const penShapes: IconShape[] = [{ type: "line", points: pen, closed: true, radius: 1 }]
// The sparkle rule (kit.ts's sparkles): the medium one top left, the dot at the top, the heavy one low right. It stays
// just clear of the pen: an upright sparkle beside the pen's 45° edge cuts either a long gap or two notches (pen-sparkle)
const penSparkles: IconShape[] = [sparkles.medium(4.5, 4.5), sparkles.heavy(11.75, 11.5), sparkles.dot(8.25, 2.25)]
const eraserShapes: IconShape[] = [
  {
    type: "line",
    points: [
      [13.25, 13.75],
      [5.25, 13.75],
      [2.25, 10.75],
      [8.75, 4.25],
      [12.75, 8.25],
      [7.25, 13.75],
    ],
    radius: 1,
  },
  line([5.25, 7.75], [9.25, 11.75]),
]

// Two columns merging: the divider opens around an arrow into the right column
const tableColMergeRight: IconShape[] = [
  { type: "rect", x: 1.75, y: 2.75, w: 12.5, h: 10.5, r: 2.5 },
  line([8, 2.75], [8, 4.75]),
  line([8, 11.25], [8, 13.25]),
  { ...line([4.75, 8], [11.25, 8]), part: "arrow" },
  { ...line([9.5, 6.25], [11.25, 8], [9.5, 9.75]), part: "arrow" },
]

const drafts: IconDraft[] = [
  // Formatting
  {
    name: "text-align-justify",
    shapes: [
      line([2.75, 3.5], [13.25, 3.5]),
      line([2.75, 6.5], [13.25, 6.5]),
      line([2.75, 9.5], [13.25, 9.5]),
      line([2.75, 12.5], [13.25, 12.5]),
    ],
  },
  {
    name: "text-align-justify-start",
    shapes: [
      line([2.75, 3.5], [13.25, 3.5]),
      line([2.75, 6.5], [13.25, 6.5]),
      line([2.75, 9.5], [13.25, 9.5]),
      line([2.75, 12.5], [7.75, 12.5]),
    ],
  },
  // A foot under the 1 fills the digit's box like the other digits do
  {
    name: "heading-1",
    shapes: [...headingH, ...glyphOne(12.25, 3.25, 12.75, 4)],
  },
  {
    name: "heading-2",
    shapes: [
      ...headingH,
      { type: "path", d: "M10 5.25 C10 4.1 10.9 3.25 12 3.25 C13.1 3.25 14 4.1 14 5.25 C14 7.75 10 9.5 10 12.75 H14" },
    ],
  },
  {
    name: "heading-3",
    shapes: [
      ...headingH,
      {
        type: "path",
        d: "M10 4.25 C10.4 3.6 11.1 3.25 12 3.25 C13.1 3.25 14 4 14 5.4 C14 6.75 13 7.75 11.5 7.75 C13 7.75 14 8.9 14 10.4 C14 11.9 13.1 12.75 12 12.75 C11.1 12.75 10.4 12.4 10 11.75",
      },
    ],
  },
  // A closed 4 in one line. Sharp, round-joined bends (like glyphN), since a rounded acute bend would sit below the H's
  // caps and look short
  {
    name: "heading-4",
    shapes: [...headingH, line([13, 12.75], [13, 3.25], [10, 9.75], [14.25, 9.75])],
  },
  {
    name: "heading-5",
    shapes: [
      ...headingH,
      {
        type: "path",
        d: "M13.75 3.25 H10.5 L10.25 7.5 C10.7 7.15 11.3 7 12 7 C13.2 7 14 8 14 9.85 C14 11.6 13.1 12.75 11.9 12.75 C11.05 12.75 10.4 12.4 10 11.75",
      },
    ],
  },
  {
    name: "heading-6",
    shapes: [
      ...headingH,
      { type: "circle", cx: 12, cy: 10.75, r: 2 },
      { type: "path", d: "M13.25 3.5 C11.25 4.25 10 6.5 10 10.75" },
    ],
  },
  {
    name: "text-cursor",
    shapes: [
      { type: "path", d: "M5.5 2.25 C6.9 2.25 8 3 8 4.25 C8 3 9.1 2.25 10.5 2.25" },
      { type: "path", d: "M5.5 13.75 C6.9 13.75 8 13 8 11.75 C8 13 9.1 13.75 10.5 13.75" },
      line([8, 4.25], [8, 11.75]),
    ],
  },
  // A text field with typed text, and text-cursor's I-beam, smaller, standing through the field's edges. Only the stem
  // cuts, so the field keeps its edges; the serifs sit in the stem's gap, 0.75 clear of the edges' ends
  {
    name: "text-cursor-input",
    shapes: [
      { type: "rect", x: 1.75, y: 3.75, w: 12.5, h: 8.5, r: 2.5 },
      line([4.5, 8], [6, 8]),
      { ...line([9, 3.25], [9, 12.75]), part: "cursor", cut: "around" },
      { type: "path", d: "M7.5 1.75 C8.4 1.75 9 2.25 9 3.25 C9 2.25 9.6 1.75 10.5 1.75", part: "cursor" },
      { type: "path", d: "M7.5 14.25 C8.4 14.25 9 13.75 9 12.75 C9 13.75 9.6 14.25 10.5 14.25", part: "cursor" },
    ],
  },
  { name: "case-upper", shapes: [...glyphA(4.75, 3.5, 12.5), ...glyphB(10.25, 3.5, 12.5, 4)] },
  {
    name: "case-lower",
    shapes: [
      { type: "circle", cx: 4, cy: 10.5, r: 2.25 },
      line([6.25, 8.25], [6.25, 12.75]),
      line([9.25, 3.25], [9.25, 12.75]),
      { type: "circle", cx: 11.5, cy: 10.5, r: 2.25 },
    ],
  },
  {
    name: "case-sensitive",
    shapes: [...glyphA(4.75, 3.5, 12.5), ...glyphLowerA(12.25, 12.5, 2)],
  },
  {
    name: "a-arrow-up",
    shapes: [
      ...glyphA(4.75, 3.5, 12.5),
      { ...line([12, 12.5], [12, 3.5]), part: "arrow" },
      { ...line([10, 5.5], [12, 3.5], [14, 5.5]), part: "arrow" },
    ],
  },
  {
    name: "a-arrow-down",
    shapes: [
      ...glyphA(4.75, 3.5, 12.5),
      { ...line([12, 3.5], [12, 12.5]), part: "arrow" },
      { ...line([10, 10.5], [12, 12.5], [14, 10.5]), part: "arrow" },
    ],
  },
  {
    name: "a-large-small",
    shapes: [...glyphA(4.75, 4.25, 13.25), ...glyphA(12.25, 7.75, 13.25)],
  },
  { name: "baseline", shapes: [...glyphA(8, 2.25, 10.75), line([2.75, 13.75], [13.25, 13.75])] },
  // The common x₂ and x²: a letter with a small 2 low or high on its right
  {
    name: "subscript",
    shapes: [
      line([2, 3.25], [8, 10.25]),
      line([8, 3.25], [2, 10.25]),
      {
        type: "path",
        d: "M11 10.75 C11 9.9 11.65 9.25 12.5 9.25 C13.35 9.25 14 9.9 14 10.75 C14 12.1 11 12.6 11 14.25 H14",
      },
    ],
  },
  {
    name: "superscript",
    shapes: [
      line([2, 5.75], [8, 12.75]),
      line([8, 5.75], [2, 12.75]),
      {
        type: "path",
        d: "M11 3.25 C11 2.4 11.65 1.75 12.5 1.75 C13.35 1.75 14 2.4 14 3.25 C14 4.6 11 5.1 11 6.75 H14",
      },
    ],
  },
  {
    name: "pilcrow",
    shapes: [
      { type: "path", d: "M12.75 2.75 H6.5 A3 3 0 0 0 6.5 8.75 H9" },
      line([9, 2.75], [9, 13.25]),
      line([12, 2.75], [12, 13.25]),
    ],
  },
  {
    name: "pilcrow-left",
    shapes: [
      { type: "path", d: "M12.75 1.75 H7.75 A2.25 2.25 0 0 0 7.75 6.25 H9.75" },
      line([9.75, 1.75], [9.75, 9.5]),
      line([12.75, 1.75], [12.75, 9.5]),
      { ...line([13.25, 12.5], [2.75, 12.5]), part: "arrow" },
      { ...line([4.5, 10.75], [2.75, 12.5], [4.5, 14.25]), part: "arrow" },
    ],
  },
  {
    name: "pilcrow-right",
    shapes: [
      { type: "path", d: "M9.25 1.75 H4.25 A2.25 2.25 0 0 0 4.25 6.25 H6.25" },
      line([6.25, 1.75], [6.25, 9.5]),
      line([9.25, 1.75], [9.25, 9.5]),
      { ...line([2.75, 12.5], [13.25, 12.5]), part: "arrow" },
      { ...line([11.5, 10.75], [13.25, 12.5], [11.5, 14.25]), part: "arrow" },
    ],
  },
  {
    name: "text-quote",
    shapes: [
      line([2.75, 3.25], [13.25, 3.25]),
      line([2.75, 8], [2.75, 12.75]),
      line([5.75, 8], [13.25, 8]),
      line([5.75, 12.75], [10.75, 12.75]),
    ],
  },
  {
    name: "text-initial",
    shapes: [
      { type: "rect", x: 1.75, y: 1.75, w: 5, h: 4.75, r: 1.5 },
      line([9.75, 2.5], [14.25, 2.5]),
      line([9.75, 5.75], [14.25, 5.75]),
      line([1.75, 9.5], [14.25, 9.5]),
      line([1.75, 12.75], [11.25, 12.75]),
    ],
  },
  {
    name: "text-search",
    shapes: [
      line([2.75, 3.25], [13.25, 3.25]),
      line([2.75, 7.75], [5.75, 7.75]),
      line([2.75, 12.25], [5.75, 12.25]),
      { type: "circle", cx: 11, cy: 10, r: 2.25 },
      { ...line([12.75, 11.75], [14.25, 13.25]), part: "handle" },
    ],
  },
  {
    name: "text-wrap",
    shapes: [
      line([2.75, 3.25], [13.25, 3.25]),
      { type: "path", d: "M2.75 8 H11 A2.25 2.25 0 0 1 11 12.5 H8", part: "arrow" },
      { ...line([9.5, 11], [8, 12.5], [9.5, 14]), part: "arrow" },
      line([2.75, 12.5], [5, 12.5]),
    ],
  },
  {
    name: "letter-spacing",
    // The A over a double arrow: the room it takes up
    shapes: [
      ...glyphA(8, 1.75, 8.75),
      line([2.75, 12.75], [13.25, 12.75]),
      { ...line([4.25, 11.25], [2.75, 12.75], [4.25, 14.25]), part: "left" },
      { ...line([11.75, 11.25], [13.25, 12.75], [11.75, 14.25]), part: "right" },
    ],
  },
  {
    name: "line-height",
    shapes: [
      line([3.75, 2.75], [3.75, 13.25]),
      { ...line([2, 4.5], [3.75, 2.75], [5.5, 4.5]), part: "up" },
      { ...line([2, 11.5], [3.75, 13.25], [5.5, 11.5]), part: "down" },
      line([8.5, 4], [13.25, 4]),
      line([8.5, 8], [13.25, 8]),
      line([8.5, 12], [13.25, 12]),
    ],
  },
  {
    name: "whole-word",
    shapes: [
      { type: "circle", cx: 4.5, cy: 6.75, r: 2.25 },
      line([6.75, 4.5], [6.75, 9]),
      line([9.25, 2], [9.25, 9]),
      { type: "circle", cx: 11.5, cy: 6.75, r: 2.25 },
      {
        type: "line",
        points: [
          [2.25, 11.25],
          [2.25, 13.5],
          [13.75, 13.5],
          [13.75, 11.25],
        ],
        radius: 1,
      },
    ],
  },
  {
    name: "space",
    shapes: [
      {
        type: "line",
        points: [
          [2.75, 6.5],
          [2.75, 9.5],
          [13.25, 9.5],
          [13.25, 6.5],
        ],
        radius: 1.5,
      },
    ],
  },
  // Core's type T (bar ends drop, stem on a foot), narrower so the x badge fits: text, its formatting taken away. The
  // foot stays 3 clear of the badge, so its cut never trims the foot's right end off center
  {
    name: "remove-formatting",
    shapes: [
      line([1.75, 4.5], [1.75, 2.75], [9.75, 2.75], [9.75, 4.5]),
      line([5.75, 2.75], [5.75, 13.25]),
      line([4.25, 13.25], [7.25, 13.25]),
      ...badges.x,
    ],
  },
  {
    name: "signature",
    shapes: [
      {
        type: "path",
        d: "M2.25 10.25 C3.75 7 5 3 6.25 3.25 C7.5 3.5 5.5 9.75 6.75 10.25 C7.75 10.65 8.75 7.5 9.75 7.75 C10.6 8 10 10.25 11 10.25 C11.75 10.25 12.75 9.5 13.75 9",
      },
      line([2.25, 13.5], [13.75, 13.5]),
    ],
  },

  // Math and symbols
  { name: "divide", shapes: [line([2.75, 8], [13.25, 8]), markDot(8, 4.5), markDot(8, 11.5)] },
  { name: "equal", shapes: equalShapes },
  {
    name: "equal-not",
    shapes: [...equalShapes, line([10.75, 2.75], [5.25, 13.25])],
  },
  { name: "equal-approximately", shapes: equalApproximatelyShapes },
  { name: "equal-approximately-not", shapes: [...equalApproximatelyShapes, line([10.75, 2.75], [5.25, 13.25])] },
  { name: "circle-divide", shapes: [ring, line([5, 8], [11, 8]), markDot(8, 5), markDot(8, 11)] },
  { name: "circle-equal", shapes: [ring, line([5, 6.5], [11, 6.5]), line([5, 9.5], [11, 9.5])] },
  { name: "square-divide", shapes: [squareOutline, line([5, 8], [11, 8]), markDot(8, 5), markDot(8, 11)] },
  { name: "square-equal", shapes: [squareOutline, line([5, 6.5], [11, 6.5]), line([5, 9.5], [11, 9.5])] },
  { name: "square-plus", shapes: squarePlusShapes },
  { name: "square-minus", shapes: [squareOutline, line([5, 8], [11, 8])] },
  { name: "square-x", shapes: [squareOutline, line([5.75, 5.75], [10.25, 10.25]), line([10.25, 5.75], [5.75, 10.25])] },
  {
    name: "square-asterisk",
    shapes: [
      squareOutline,
      line([8, 4.75], [8, 11.25]),
      line([5.19, 6.38], [10.81, 9.63]),
      line([5.19, 9.63], [10.81, 6.38]),
    ],
  },
  {
    name: "square-plus-corner",
    shapes: [squareOutline, ...badges.plus],
  },
  {
    name: "sigma",
    shapes: [
      {
        type: "line",
        points: [
          [12.25, 2.75],
          [3.75, 2.75],
          [8.75, 8],
          [3.75, 13.25],
          [12.25, 13.25],
        ],
        radius: 0.75,
      },
    ],
  },
  {
    name: "square-sigma",
    shapes: [
      squareOutline,
      {
        type: "line",
        points: [
          [10.5, 5],
          [5.5, 5],
          [8.5, 8],
          [5.5, 11],
          [10.5, 11],
        ],
        radius: 0.5,
      },
    ],
  },
  {
    name: "pi",
    shapes: [
      line([2.75, 4], [13.25, 4]),
      { type: "path", d: "M5.75 4 C5.75 8 5.25 11 4 13" },
      { type: "path", d: "M10.25 4 V11.25 C10.25 12.5 10.9 13.25 12 13.25" },
    ],
  },
  {
    name: "square-pi",
    shapes: [squareOutline, line([4.75, 5.5], [11.25, 5.5]), line([6.5, 5.5], [6.5, 11]), line([9.5, 5.5], [9.5, 11])],
  },
  {
    name: "square-function",
    shapes: [
      squareOutline,
      { type: "path", d: "M10.5 4.75 C9 4.5 8 5.25 7.75 6.75 L7 10 C6.75 11 6 11.5 5 11.25" },
      line([5.75, 7.5], [10, 7.5]),
    ],
  },
  {
    name: "omega",
    shapes: [
      {
        type: "path",
        d: "M2.75 13.25 H5.75 V12 C3.9 11 2.75 9.25 2.75 7.25 C2.75 4.35 5.1 2.25 8 2.25 C10.9 2.25 13.25 4.35 13.25 7.25 C13.25 9.25 12.1 11 10.25 12 V13.25 H13.25",
      },
    ],
  },
  {
    name: "phi",
    shapes: [
      line([8, 1.75], [8, 14.25]),
      { type: "path", d: "M8 4.75 C5 4.75 3 6 3 8 C3 10 5 11.25 8 11.25 C11 11.25 13 10 13 8 C13 6 11 4.75 8 4.75 Z" },
    ],
  },
  {
    name: "lambda",
    shapes: [
      {
        type: "line",
        points: [
          [3.75, 2.75],
          [5.25, 2.75],
          [12.25, 13.25],
        ],
        radius: 1,
      },
      line([3.75, 13.25], [8.25, 7.25]),
    ],
  },
  { name: "tally-1", shapes: [line([8, 2.75], [8, 13.25])] },
  { name: "tally-2", shapes: [line([6.5, 2.75], [6.5, 13.25]), line([9.5, 2.75], [9.5, 13.25])] },
  {
    name: "tally-3",
    shapes: [line([5, 2.75], [5, 13.25]), line([8, 2.75], [8, 13.25]), line([11, 2.75], [11, 13.25])],
  },
  {
    name: "tally-4",
    shapes: [
      line([3.5, 2.75], [3.5, 13.25]),
      line([6.5, 2.75], [6.5, 13.25]),
      line([9.5, 2.75], [9.5, 13.25]),
      line([12.5, 2.75], [12.5, 13.25]),
    ],
  },
  {
    name: "tally-5",
    shapes: [
      line([3.5, 2.75], [3.5, 13.25]),
      line([6.5, 2.75], [6.5, 13.25]),
      line([9.5, 2.75], [9.5, 13.25]),
      line([12.5, 2.75], [12.5, 13.25]),
      line([1.75, 11.75], [14.25, 4.25]),
    ],
  },
  { name: "exclamation-mark", shapes: [line([8, 2.75], [8, 9.5]), markDot(8, 13)] },
  // exclamation-mark turned over: the dot on top, the stem below
  { name: "info-mark", shapes: [markDot(8, 3), line([8, 6.5], [8, 13.25])] },
  {
    name: "question-mark",
    shapes: [
      {
        type: "path",
        d: "M4.75 5.5 C4.75 3.6 6.2 2.25 8 2.25 C9.8 2.25 11.25 3.6 11.25 5.25 C11.25 6.9 10 7.6 9 8.25 C8.4 8.65 8 9.1 8 10",
      },
      markDot(8, 13.75),
    ],
  },
  {
    name: "ampersand",
    shapes: [
      {
        type: "path",
        d: "M12.75 13.25 L5.9 6.4 C5.3 5.8 5 5.2 5 4.5 C5 3.25 6 2.25 7.25 2.25 C8.5 2.25 9.5 3.25 9.5 4.5 C9.5 5.75 8.5 6.6 7.25 7.4 L5 8.85 C3.75 9.65 3 10.6 3 11.5 C3 12.75 4.15 13.75 6 13.75 C8.5 13.75 10.75 11.75 12.75 8.75",
      },
    ],
  },
  {
    name: "angle",
    shapes: [
      {
        type: "line",
        points: [
          [10, 3],
          [2.75, 13],
          [13.25, 13],
        ],
        radius: 0.75,
      },
      { type: "path", d: "M8.25 13 A5.5 5.5 0 0 0 6 8.55" },
    ],
  },
  {
    name: "regex",
    shapes: [
      markDot(4, 12),
      line([10.5, 2.25], [10.5, 9.25]),
      line([7.47, 4], [13.53, 7.5]),
      line([7.47, 7.5], [13.53, 4]),
    ],
  },
  { name: "copyleft", shapes: [ring, { type: "path", d: "M6.06 6.06 A2.75 2.75 0 1 1 6.06 9.94" }] },
  {
    name: "weight",
    shapes: weightShapes,
  },
  {
    name: "weight-tilde",
    shapes: [...weightShapes, { type: "path", d: "M5.5 10.5 C6.25 9.75 7 9.75 8 10.25 C9 10.75 9.75 10.75 10.5 10" }],
  },
  {
    name: "binary",
    shapes: [...digitOne(4.5, 1.75), digitZero(11.5, 1.75), digitZero(4.5, 9.75), ...digitOne(11.5, 9.75)],
  },
  {
    name: "badge-info",
    shapes: [seal, line([8, 7.5], [8, 10.75]), markDot(8, 5.25)],
  },

  // Books, clipboards, copies
  {
    name: "book-open-text",
    shapes: [
      ...book,
      line([3.75, 6], [6, 6]),
      line([3.75, 9], [6, 9]),
      line([10, 6], [12.25, 6]),
      line([10, 9], [12.25, 9]),
    ],
  },
  { name: "book-check", aliases: ["book-open-check"], shapes: [...book, ...badges.check] },
  { name: "book-plus", shapes: [...book, ...badges.plus] },
  { name: "book-minus", shapes: [...book, ...badges.minus] },
  { name: "book-x", shapes: [...book, ...badges.x] },
  {
    name: "book-search",
    shapes: [...book, ...badges.search],
  },
  {
    name: "clipboard-x",
    shapes: [
      ...clipboard,
      { ...line([6, 7.5], [10, 11.5]), part: "mark" },
      { ...line([10, 7.5], [6, 11.5]), part: "mark" },
    ],
  },
  {
    name: "clipboard-plus",
    shapes: [
      ...clipboard,
      { ...line([8, 7.25], [8, 11.75]), part: "mark" },
      { ...line([5.75, 9.5], [10.25, 9.5]), part: "mark" },
    ],
  },
  { name: "clipboard-minus", shapes: [...clipboard, { ...line([5.75, 9.5], [10.25, 9.5]), part: "mark" }] },
  {
    name: "clipboard-list",
    shapes: [
      ...clipboard,
      markDot(5.75, 8),
      line([8.5, 8], [10.5, 8]),
      markDot(5.75, 11.5),
      line([8.5, 11.5], [10.5, 11.5]),
    ],
  },
  { name: "clipboard-type", shapes: [...clipboard, ...serifT(8, 7.25, 11.75, 5)] },
  { name: "copy-plus", shapes: [...copy, line([9.75, 8], [9.75, 11.5]), line([8, 9.75], [11.5, 9.75])] },
  { name: "copy-minus", shapes: [...copy, line([8, 9.75], [11.5, 9.75])] },
  { name: "copy-check", shapes: [...copy, { ...line([7.75, 9.75], [9.25, 11.25], [11.75, 8.25]), part: "check" }] },
  { name: "copy-slash", shapes: [...copy, line([8.25, 11.25], [11.25, 8.25])] },
  {
    name: "square-stack",
    shapes: [
      { type: "rect", x: 7.75, y: 7.75, w: 6.5, h: 6.5, r: 1.5 },
      {
        type: "line",
        points: [
          [7.75, 11.25],
          [4.75, 11.25],
          [4.75, 4.75],
          [11.25, 4.75],
          [11.25, 7.75],
        ],
        radius: 1.5,
      },
      {
        type: "line",
        points: [
          [4.75, 8.25],
          [1.75, 8.25],
          [1.75, 1.75],
          [8.25, 1.75],
          [8.25, 4.75],
        ],
        radius: 1.5,
      },
    ],
  },

  // Search
  { name: "search-check", shapes: [...lens, { ...line([5, 7], [6.5, 8.5], [9, 5.75]), part: "check" }] },
  { name: "search-x", shapes: [...lens, line([5.75, 5.75], [8.25, 8.25]), line([8.25, 5.75], [5.75, 8.25])] },
  { name: "search-slash", shapes: [...lens, line([8.25, 5.75], [5.75, 8.25])] },
  { name: "search-exclamation-point", shapes: [...lens, line([7, 4.75], [7, 6.75]), markDot(7, 9)] },

  // Lists
  { name: "list-plus", shapes: [...listLines, ...badges.plus] },
  { name: "list-x", shapes: [...listLines, ...badges.x] },
  { name: "list-check", shapes: [...listLines, ...badges.check] },
  { name: "list-clock", shapes: [...listLines, ...badges.clock] },
  { name: "list-export", shapes: [...listLines, ...badges.right] },
  {
    name: "list-indent-increase",
    shapes: [
      line([2.75, 2.75], [13.25, 2.75]),
      line([7.75, 6.5], [13.25, 6.5]),
      line([7.75, 9.5], [13.25, 9.5]),
      line([2.75, 13.25], [13.25, 13.25]),
      { ...line([2.75, 6], [4.75, 8], [2.75, 10]), part: "arrow" },
    ],
  },
  {
    name: "list-indent-decrease",
    shapes: [
      line([2.75, 2.75], [13.25, 2.75]),
      line([7.75, 6.5], [13.25, 6.5]),
      line([7.75, 9.5], [13.25, 9.5]),
      line([2.75, 13.25], [13.25, 13.25]),
      { ...line([4.75, 6], [2.75, 8], [4.75, 10]), part: "arrow" },
    ],
  },

  // Grids and tables
  {
    name: "grid-2x2-plus",
    aliases: ["layout-grid-plus"],
    shapes: [...threeTiles, line([12, 9.75], [12, 14.25]), line([9.75, 12], [14.25, 12])],
  },
  {
    name: "grid-2x2-x",
    shapes: [...threeTiles, line([10.25, 10.25], [13.75, 13.75]), line([13.75, 10.25], [10.25, 13.75])],
  },
  {
    name: "grid-2x2-check",
    shapes: [...threeTiles, line([9.75, 12.25], [11.25, 13.75], [14.25, 10.5])],
  },
  {
    name: "grid-3x3",
    shapes: grid3x3Shapes,
  },
  {
    name: "grid-3x2",
    shapes: [
      { type: "rect", x: 1.75, y: 2.75, w: 12.5, h: 10.5, r: 2.5 },
      line([6, 2.75], [6, 13.25]),
      line([10, 2.75], [10, 13.25]),
      line([1.75, 8], [14.25, 8]),
    ],
  },
  {
    name: "table-2",
    shapes: [
      { type: "rect", x: 1.75, y: 2.75, w: 12.5, h: 10.5, r: 2.5 },
      line([1.75, 8], [14.25, 8]),
      line([8, 2.75], [8, 13.25]),
    ],
  },
  {
    name: "sheet",
    shapes: [squareOutline, line([1.75, 6], [14.25, 6]), line([6, 6], [6, 14.25]), line([10, 6], [10, 14.25])],
  },

  // Code and inputs
  {
    name: "code-xml",
    shapes: [
      line([4.75, 4.5], [1.75, 8], [4.75, 11.5]),
      line([11.25, 4.5], [14.25, 8], [11.25, 11.5]),
      line([9.25, 3], [6.75, 13]),
    ],
  },
  {
    name: "square-code",
    shapes: [squareOutline, line([6.5, 5.5], [4.75, 8], [6.5, 10.5]), line([9.5, 5.5], [11.25, 8], [9.5, 10.5])],
  },
  {
    name: "square-text",
    shapes: [squareOutline, line([5, 5], [11, 5]), line([5, 8], [11, 8]), line([5, 11], [9, 11])],
  },
  { name: "delete", shapes: deleteKey },
  { name: "delete-right", shapes: mirrorX(deleteKey) },
  {
    name: "rectangle-ellipsis",
    shapes: [{ type: "rect", x: 1.75, y: 4, w: 12.5, h: 8, r: 2.5 }, dot(5, 8), dot(8, 8), dot(11, 8)],
  },
  {
    name: "rectangle-horizontal-plus",
    shapes: [rectangleHorizontal, ...badges.plus],
  },
  {
    name: "link-2",
    shapes: link2Shapes,
  },
  {
    name: "link-2-off",
    shapes: [
      { type: "path", d: "M6.25 4.75 H5 A3.25 3.25 0 0 0 5 11.25 H6.25" },
      { type: "path", d: "M9.75 4.75 H11 A3.25 3.25 0 0 1 11 11.25 H9.75" },
      // The usual slash cutting above itself, ending higher so it doesn't hang past the left half
      {
        ...slash,
        points: [
          [3.75, 12.25],
          [13.25, 2.75],
        ],
      },
    ],
  },
  // Not chevron-up-down: the divider runs edge to edge and the chevrons stay small, pushing away from it
  {
    name: "scan-text",
    shapes: [
      // core scan without its beam
      ...shapesOf(coreIcons, "scan").slice(0, 4),
      line([5.25, 6.5], [10.75, 6.5]),
      line([5.25, 9.5], [8.75, 9.5]),
    ],
  },
  {
    name: "spell-check",
    shapes: [...glyphA(7, 2.25, 13.25), ...badges.check],
  },

  // Pens
  { name: "pen", shapes: penShapes },
  {
    name: "pen-line",
    shapes: [{ type: "line", points: pen, closed: true, radius: 1 }, line([8.75, 13.25], [13.25, 13.25])],
  },
  {
    name: "pencil-line",
    shapes: [
      { type: "line", points: pen, closed: true, radius: 1 },
      line([9, 4.5], [11.5, 7]),
      line([8.75, 13.25], [13.25, 13.25]),
    ],
  },
  {
    name: "eraser",
    // One line: the floor, then around the eraser, whose right side comes down onto the floor
    shapes: eraserShapes,
  },

  // Shelves and notebooks
  {
    name: "library",
    shapes: [
      line([2.75, 2.25], [2.75, 13.75]),
      line([5.75, 4.25], [5.75, 13.75]),
      line([8.75, 3.25], [8.75, 13.75]),
      line([10.75, 3.25], [13.75, 13.75]),
    ],
  },
  {
    name: "notebook-text",
    shapes: [...shapesOf(coreIcons, "notebook"), line([8.25, 5.75], [11.25, 5.75]), line([8.25, 8.75], [11.25, 8.75])],
  },
  {
    name: "notepad-text",
    shapes: [
      { type: "rect", x: 2.75, y: 3.25, w: 10.5, h: 11, r: 2 },
      line([5, 1.75], [5, 4.75]),
      line([8, 1.75], [8, 4.75]),
      line([11, 1.75], [11, 4.75]),
      line([5.5, 8], [10.5, 8]),
      line([5.5, 11], [8.5, 11]),
    ],
  },

  // Letters, capitals 10.5 tall between y 2.75 and 13.25
  { name: "letter-a", shapes: glyphA(8, 2.75, 13.25) },
  { name: "letter-c", shapes: [{ type: "path", d: "M11.75 4.25 A5.3 5.3 0 1 0 11.75 11.75" }] },
  { name: "letter-d", shapes: [{ type: "path", d: "M3.75 2.75 H7 A5.25 5.25 0 0 1 7 13.25 H3.75 Z" }] },
  { name: "letter-e", shapes: [line([12, 2.75], [4, 2.75], [4, 13.25], [12, 13.25]), line([4, 8], [10.5, 8])] },
  { name: "letter-f", shapes: [line([12, 2.75], [4, 2.75], [4, 13.25]), line([4, 8], [10.5, 8])] },
  { name: "letter-g", shapes: [{ type: "path", d: "M11.75 4.25 A5.3 5.3 0 1 0 13.3 8 H9" }] },
  {
    name: "letter-i",
    shapes: [line([8, 2.75], [8, 13.25]), line([5.25, 2.75], [10.75, 2.75]), line([5.25, 13.25], [10.75, 13.25])],
  },
  { name: "letter-j", shapes: [{ type: "path", d: "M7.25 2.75 H11 V10 A3.25 3.25 0 0 1 4.5 10" }] },
  {
    name: "letter-k",
    shapes: [line([4, 2.75], [4, 13.25]), line([12, 2.75], [4, 10]), line([7, 7.25], [12.25, 13.25])],
  },
  { name: "letter-l", shapes: [line([4.25, 2.75], [4.25, 13.25], [11.75, 13.25])] },
  {
    name: "letter-m",
    shapes: [
      {
        type: "line",
        points: [
          [2.75, 13.25],
          [2.75, 2.75],
          [8, 10],
          [13.25, 2.75],
          [13.25, 13.25],
        ],
        radius: 0.75,
      },
    ],
  },
  { name: "letter-n", shapes: [glyphN(3.75, 12.25, 2.75, 13.25)] },
  { name: "letter-o", shapes: [{ type: "rect", x: 3.25, y: 2.75, w: 9.5, h: 10.5, r: 4.75 }] },
  { name: "letter-p", shapes: [{ type: "path", d: "M4 13.25 V2.75 H8.5 A3 3 0 0 1 8.5 8.75 H4" }] },
  {
    name: "letter-q",
    shapes: [{ type: "rect", x: 3.25, y: 2.75, w: 9.5, h: 10.5, r: 4.75 }, line([9.5, 10.25], [12.75, 13.5])],
  },
  {
    name: "letter-r",
    shapes: [{ type: "path", d: "M4 13.25 V2.75 H8.5 A3 3 0 0 1 8.5 8.75 H4" }, line([8.25, 8.75], [12, 13.25])],
  },
  {
    name: "letter-s",
    shapes: [
      {
        type: "path",
        d: "M11.25 4.25 C10.8 3.05 9.6 2.25 8 2.25 C6.2 2.25 4.75 3.3 4.75 4.85 C4.75 8 11.25 7.6 11.25 10.95 C11.25 12.6 9.8 13.75 8 13.75 C6.3 13.75 5 12.9 4.6 11.75",
      },
    ],
  },
  { name: "letter-u", shapes: [{ type: "path", d: "M3.75 2.75 V9 A4.25 4.25 0 0 0 12.25 9 V2.75" }] },
  {
    name: "letter-v",
    shapes: [
      {
        type: "line",
        points: [
          [3, 2.75],
          [8, 13.25],
          [13, 2.75],
        ],
        radius: 0.75,
      },
    ],
  },
  {
    name: "letter-w",
    shapes: [
      {
        type: "line",
        points: [
          [1.75, 2.75],
          [4.5, 13.25],
          [8, 5.25],
          [11.5, 13.25],
          [14.25, 2.75],
        ],
        radius: 0.75,
      },
    ],
  },
  { name: "letter-x", shapes: [line([3.5, 2.75], [12.5, 13.25]), line([12.5, 2.75], [3.5, 13.25])] },
  { name: "letter-y", shapes: [line([3.25, 2.75], [8, 8.25], [12.75, 2.75]), line([8, 8.25], [8, 13.25])] },
  { name: "letter-z", shapes: [line([3.75, 2.75], [12.25, 2.75], [3.75, 13.25], [12.25, 13.25])] },
  { name: "letter-b", shapes: glyphB(4, 2.75, 13.25, 8.25) },
  { name: "letter-t", shapes: [line([3.25, 2.75], [12.75, 2.75]), line([8, 2.75], [8, 13.25])] },
  // A serif f and i set close, the f's hook reaching over toward the i, each stem on a foot
  {
    name: "ligature",
    shapes: [
      { type: "path", d: "M5 13.25 V5 A2.75 2.75 0 0 1 7.75 2.25 C8.85 2.25 9.75 2.75 10.25 3.5" },
      line([2.75, 6.5], [7.25, 6.5]),
      line([2.75, 13.25], [7.25, 13.25]),
      line([10.25, 6.5], [12, 6.5], [12, 13.25]),
      line([10.25, 13.25], [13.75, 13.25]),
    ],
  },

  // Books
  { name: "book-closed", shapes: [bookClosed] },
  { name: "book-type", shapes: [bookClosed, ...serifT(8, 4.25, 8.5, 5.5)] },
  {
    name: "book-audio",
    shapes: [bookClosed, line([5.25, 5.5], [5.25, 7.5]), line([8, 4.25], [8, 8.75]), line([10.75, 5.5], [10.75, 7.5])],
  },
  {
    name: "book-headphones",
    shapes: [bookClosed, ...headphonesMark(8, 9)],
  },
  {
    name: "book-copy",
    shapes: [
      {
        type: "path",
        d: "M5.25 10 V3.75 A2 2 0 0 1 7.25 1.75 H13.25 A1 1 0 0 1 14.25 2.75 V10.25 A1 1 0 0 1 13.25 11.25 H6.5 A1.25 1.25 0 0 1 6.5 8.75 H14.25",
      },
      { ...line([2.25, 4.75], [2.25, 14.25], [11.25, 14.25]), radius: 2 },
    ],
  },
  {
    name: "bookmarked-book",
    // A single strap hanging from the right page's top edge
    shapes: [...book, line([11.5, 2.6], [11.5, 7.75])],
  },
  {
    name: "bookmarks",
    shapes: [
      {
        type: "line",
        points: [
          [2.75, 4.75],
          [10.25, 4.75],
          [10.25, 14],
          [6.5, 11.5],
          [2.75, 14],
        ],
        closed: true,
        radius: 1.5,
        radii: [undefined, undefined, 0, 0.75, 0],
      },
      { ...line([5.75, 4.75], [5.75, 1.75], [13.25, 1.75], [13.25, 11.75]), radius: 1.5 },
    ],
  },
  {
    name: "blog",
    shapes: [squareOutline, line([5, 5], [11, 5]), line([5, 8], [11, 8]), line([5, 11], [7.5, 11]), ...badges.pen],
  },

  // Copies
  {
    name: "copies",
    shapes: copiesShapes,
  },
  {
    name: "copies-plus",
    shapes: [...copiesShapes, ...badges.plus],
  },
  {
    name: "copy-id",
    shapes: [
      ...copy,
      line([7.75, 8.25], [7.75, 11.25]),
      { type: "path", d: "M10 8.25 H10.5 A1.5 1.5 0 0 1 10.5 11.25 H10 Z" },
    ],
  },
  {
    name: "sticky-notes",
    shapes: [
      {
        type: "line",
        points: [
          [4.75, 4.75],
          [14.25, 4.75],
          [14.25, 10.75],
          [10.75, 14.25],
          [4.75, 14.25],
        ],
        closed: true,
        radius: 2,
        radii: [undefined, undefined, 0.5, 0.5],
      },
      { ...line([10.75, 14.25], [10.75, 10.75], [14.25, 10.75]), radius: 1 },
      { ...line([4.75, 11.25], [1.75, 11.25], [1.75, 1.75], [11.25, 1.75], [11.25, 4.75]), radius: 2 },
    ],
  },

  // Symbols
  { name: "copyright", shapes: [ring, { type: "path", d: "M9.94 6.06 A2.75 2.75 0 1 0 9.94 9.94" }] },
  {
    name: "creative-commons",
    shapes: [
      ring,
      // Open c's, big enough to read: each a 240° arc of r 2, so they don't close up into o's at 16px
      { type: "path", d: "M7 6.27 A2 2 0 1 0 7 9.73" },
      { type: "path", d: "M11.5 6.27 A2 2 0 1 0 11.5 9.73" },
    ],
  },
  // A page section: a block between the content above and below it
  {
    name: "section",
    shapes: [
      line([2.75, 2.25], [13.25, 2.25]),
      { type: "rect", x: 1.75, y: 5.25, w: 12.5, h: 5.5, r: 1.5 },
      line([2.75, 13.75], [13.25, 13.75]),
    ],
  },
  // The section sign, §
  {
    // Two S strokes, the lower the upper turned half way round; each ends before it would run beside the other
    name: "section-sign",
    shapes: [
      {
        type: "path",
        d: "M10.5 3.25 C10 2.5 9.1 2 8 2 C6.5 2 5.5 2.75 5.5 3.9 C5.5 6 10.5 6.25 10.5 8.75",
      },
      {
        type: "path",
        d: "M5.5 12.75 C6 13.5 6.9 14 8 14 C9.5 14 10.5 13.25 10.5 12.1 C10.5 10 5.5 9.75 5.5 7.25",
      },
    ],
  },
  { name: "greater-than", shapes: [line([4, 3], [12, 8], [4, 13])] },
  { name: "less-than", shapes: [line([12, 3], [4, 8], [12, 13])] },
  { name: "equal-greater-than", shapes: [line([4, 2.5], [12, 6.5], [4, 10.5]), line([4, 13.5], [12, 13.5])] },
  { name: "equal-less-than", shapes: [line([12, 2.5], [4, 6.5], [12, 10.5]), line([4, 13.5], [12, 13.5])] },
  {
    name: "math-function",
    shapes: [
      // A swung italic f and x, like a formula's
      {
        type: "path",
        d: "M9 3 C8.75 2.5 8.25 2.25 7.75 2.25 C6.75 2.25 6.25 3 6 4.25 L5 11.75 C4.75 13 4.25 13.75 3.25 13.75 C2.75 13.75 2.25 13.5 2 13",
      },
      line([3.75, 6.25], [8.25, 6.25]),
      { type: "path", d: "M9.25 8.75 C9.75 8.25 10.5 8.25 10.9 9.25 L12.1 12.25 C12.5 13.25 13.25 13.25 13.75 12.75" },
      { type: "path", d: "M13.75 8.25 C12.5 9.25 10.75 11.75 9.5 13.25" },
    ],
  },
  // A loop drawn in one go, like line-squiggle
  {
    name: "line-loop",
    shapes: [
      {
        type: "path",
        d: "M2.25 13.25 C5.5 11.75 9.75 9 9.75 5.5 C9.75 3.75 8.75 2.5 7.25 2.5 C5.75 2.5 4.75 3.75 4.75 6 C4.75 10 7.75 13.25 10.75 13.25 C12 13.25 13 12.75 13.75 12",
      },
    ],
  },

  // Dropdowns, selects and inputs
  { name: "dropdown", shapes: [field, fieldText, fieldCaretDown] },
  {
    name: "dropdown-list",
    shapes: [...fieldTop, line([2.75, 10.75], [13.25, 10.75]), line([2.75, 13.75], [9.25, 13.75])],
  },
  // The open menu under the field, the pointer picking from it
  {
    name: "dropdown-menu",
    shapes: [...fieldTop, { type: "rect", x: 1.75, y: 10, w: 12.5, h: 4.25, r: 1.5 }, ...badges.pointer],
  },
  // The pointer at 0.8 around its far corner, so it keeps clear of the caret instead of cutting it
  { name: "dropdown-select", shapes: [field, fieldText, fieldCaretDown, ...scaled(badges.pointer, 0.8, [9.45, 9.45])] },
  { name: "number-input", shapes: [fieldShort, ...glyphOne(5.75, 6.5, 9.5, 2.5), ...fieldCarets] },
  { name: "input-search", shapes: [field, fieldText, ...badges.search] },
  // The AirPlay-style mark for picking an audio output: sound rings over a triangle
  {
    name: "select-speaker",
    shapes: [
      { type: "path", d: "M3.58 12.42 A6.25 6.25 0 1 1 12.42 12.42" },
      { type: "path", d: "M5.35 10.65 A3.75 3.75 0 1 1 10.65 10.65" },
      { type: "path", d: "M6.92 8.63 A1.25 1.25 0 1 1 9.08 8.63" },
      // A wide triangle, its top sharp
      { ...line([4.25, 14.25], [11.75, 14.25], [8, 10.75]), closed: true, radius: 0.5, radii: [0.5, 0.5, 0] },
    ],
  },
  {
    name: "form",
    shapes: [
      line([2.75, 2.25], [8.25, 2.25]),
      { type: "rect", x: 1.75, y: 5.25, w: 12.5, h: 3.5, r: 1.25 },
      // The button under the field's left edge, where the label starts
      { type: "rect", x: 1.75, y: 11.75, w: 6.5, h: 2.5, r: 1.25 },
    ],
  },
  {
    name: "text-area",
    shapes: [
      { type: "rect", x: 1.75, y: 2.75, w: 12.5, h: 10.5, r: 2.5 },
      line([4.75, 6], [11.25, 6]),
      line([4.75, 9], [7.75, 9]),
      // The resize grip: short, tucked into the corner
      line([12, 9.75], [10.75, 11]),
    ],
  },

  // Grids
  {
    name: "grid-3x3-off",
    shapes: [
      squareOutline,
      line([6, 1.75], [6, 14.25]),
      line([10, 1.75], [10, 14.25]),
      line([1.75, 6], [14.25, 6]),
      line([1.75, 10], [14.25, 10]),
      // Corner to corner through the grid's rounded corners, as far past them as the live area allows (the side cut
      // moves it 0.75 down right, onto the diagonal)
      {
        ...slash,
        points: [
          [1.1, 13.85],
          [13.85, 1.1],
        ],
      },
    ],
  },
  {
    // core's grid-list with circles for its tiles: each circle where a tile sits, two lines beside it
    name: "grid-circle-list",
    shapes: [
      { type: "circle", cx: 4.125, cy: 4.125, r: 2.375 },
      line([9.5, 2.5], [14.25, 2.5]),
      line([9.5, 5.75], [12.75, 5.75]),
      { type: "circle", cx: 4.125, cy: 11.875, r: 2.375 },
      line([9.5, 10.25], [14.25, 10.25]),
      line([9.5, 13.5], [12.75, 13.5]),
    ],
  },
  {
    name: "grid-circle-plus",
    shapes: [
      { type: "circle", cx: 4, cy: 4, r: 2.25 },
      { type: "circle", cx: 12, cy: 4, r: 2.25 },
      { type: "circle", cx: 4, cy: 12, r: 2.25 },
      line([12, 9.75], [12, 14.25]),
      line([9.75, 12], [14.25, 12]),
    ],
  },
  {
    name: "grid-square-circle",
    shapes: gridSquareCircleShapes,
  },
  {
    name: "grid-square-circle-plus",
    shapes: [
      tile(1.75, 1.75),
      { type: "circle", cx: 12, cy: 4, r: 2.25 },
      { type: "circle", cx: 4, cy: 12, r: 2.25 },
      line([12, 9.75], [12, 14.25]),
      line([9.75, 12], [14.25, 12]),
    ],
  },
  {
    name: "grid-empty-bottom-left",
    shapes: [tile(1.75, 1.75), tile(9.5, 1.75), ...tileCorners(1.75, 9.5), tile(9.5, 9.5)],
  },
  { name: "grid-empty-bottom-right", shapes: [...threeTiles, ...tileCorners(9.5, 9.5)] },
  {
    name: "grid-snap-to-top-left",
    shapes: [tile(1.75, 1.75), ...tileCorners(9.5, 1.75), ...tileCorners(1.75, 9.5), ...tileCorners(9.5, 9.5)],
  },
  {
    name: "grid-snap-to-top-right",
    shapes: [...tileCorners(1.75, 1.75), tile(9.5, 1.75), ...tileCorners(1.75, 9.5), ...tileCorners(9.5, 9.5)],
  },
  {
    name: "grid-snap-to-bottom-left",
    shapes: [...tileCorners(1.75, 1.75), ...tileCorners(9.5, 1.75), tile(1.75, 9.5), ...tileCorners(9.5, 9.5)],
  },
  {
    name: "grid-snap-to-bottom-right",
    shapes: [...tileCorners(1.75, 1.75), ...tileCorners(9.5, 1.75), ...tileCorners(1.75, 9.5), tile(9.5, 9.5)],
  },
  {
    name: "grid-layout-rows-sparkle",
    shapes: [
      { type: "rect", x: 1.75, y: 1.75, w: 12.5, h: 4.75, r: 1.5 },
      { type: "rect", x: 1.75, y: 9.5, w: 12.5, h: 4.75, r: 1.5 },
      ...badges.sparkle,
    ],
  },
  // A 12-column grid read as a type scale: three dashes, two halves, one full row
  {
    name: "grid-system",
    shapes: [
      line([2.75, 4], [4.25, 4]),
      line([7.25, 4], [8.75, 4]),
      line([11.75, 4], [13.25, 4]),
      line([2.75, 8], [6.5, 8]),
      line([9.5, 8], [13.25, 8]),
      line([2.75, 12], [13.25, 12]),
    ],
  },

  // Lists
  {
    name: "list-chevrons-down-up",
    shapes: [
      line([2.75, 4], [7.75, 4]),
      line([2.75, 8], [7.75, 8]),
      line([2.75, 12], [7.75, 12]),
      line([10.75, 3.25], [12.5, 5], [14.25, 3.25]),
      line([10.75, 12.75], [12.5, 11], [14.25, 12.75]),
    ],
  },
  {
    name: "list-chevrons-up-down",
    shapes: [
      line([2.75, 4], [7.75, 4]),
      line([2.75, 8], [7.75, 8]),
      line([2.75, 12], [7.75, 12]),
      line([10.75, 5], [12.5, 3.25], [14.25, 5]),
      line([10.75, 11], [12.5, 12.75], [14.25, 11]),
    ],
  },
  {
    name: "list-collapse",
    shapes: [
      line([2.75, 2.25], [4.75, 4.25], [2.75, 6.25]),
      line([2.75, 9.75], [4.75, 11.75], [2.75, 13.75]),
      line([8, 4.25], [13.25, 4.25]),
      line([8, 8], [13.25, 8]),
      line([8, 11.75], [13.25, 11.75]),
    ],
  },
  {
    name: "list-end",
    shapes: [
      line([2.75, 3.25], [10.25, 3.25]),
      line([2.75, 7.75], [10.25, 7.75]),
      line([2.75, 12.25], [6.25, 12.25]),
      { type: "path", d: "M13.25 3.25 V10.25 A2 2 0 0 1 11.25 12.25 H9.25", part: "arrow" },
      { ...line([11, 10.5], [9.25, 12.25], [11, 14]), part: "arrow" },
    ],
  },
  {
    name: "list-start",
    shapes: mirrorY([
      line([2.75, 3.25], [10.25, 3.25]),
      line([2.75, 7.75], [10.25, 7.75]),
      line([2.75, 12.25], [6.25, 12.25]),
      { type: "path", d: "M13.25 3.25 V10.25 A2 2 0 0 1 11.25 12.25 H9.25", part: "arrow" },
      { ...line([11, 10.5], [9.25, 12.25], [11, 14]), part: "arrow" },
    ]),
  },
  {
    name: "list-star",
    shapes: [
      {
        type: "line",
        points: starPoints(4.5, 4.5, 5, 2.75, 1.3),
        closed: true,
        radius: 0.25,
        radii: starTips(5, 0.25),
        solid: true,
      },
      line([9.25, 4.5], [14, 4.5]),
      {
        type: "line",
        points: starPoints(4.5, 11.75, 5, 2.75, 1.3),
        closed: true,
        radius: 0.25,
        radii: starTips(5, 0.25),
        solid: true,
      },
      line([9.25, 11.75], [14, 11.75]),
    ],
  },
  {
    name: "list-multiple-choice",
    shapes: [
      { type: "rect", x: 2.25, y: 2.25, w: 4, h: 4, r: 1 },
      line([9, 4.25], [13.75, 4.25]),
      line([2.5, 10], [6, 13.5]),
      line([6, 10], [2.5, 13.5]),
      line([9, 11.75], [13.75, 11.75]),
    ],
  },
  {
    name: "list-radio",
    shapes: [
      { type: "circle", cx: 4.25, cy: 4.25, r: 2.25 },
      markDot(4.25, 4.25),
      line([9, 4.25], [13.75, 4.25]),
      { type: "circle", cx: 4.25, cy: 11.75, r: 2.25 },
      line([9, 11.75], [13.75, 11.75]),
    ],
  },
  {
    name: "list-ordered",
    shapes: [
      ...glyphOne(3.75, 2.25, 6.25, 3),
      {
        type: "path",
        d: "M2.25 11.25 C2.25 10.4 2.9 9.75 3.75 9.75 C4.6 9.75 5.25 10.4 5.25 11.25 C5.25 12.4 2.25 12.75 2.25 13.75 H5.25",
      },
      line([8.25, 4.25], [13.75, 4.25]),
      line([8.25, 11.75], [13.75, 11.75]),
    ],
  },
  {
    name: "list-restart",
    shapes: [
      line([2.75, 3.25], [13.25, 3.25]),
      line([2.75, 8], [4.75, 8]),
      line([2.75, 12.75], [4.75, 12.75]),
      // core's refresh turned back (counterclockwise), small, so its head reads like the sync badge's
      ...scaled(mirrorX(refreshArrow), 0.6, [10.25, 10.25]),
    ],
  },
  {
    name: "list-sort-descending",
    shapes: [line([2.75, 4], [13.25, 4]), line([2.75, 8], [9.25, 8]), line([2.75, 12], [6.75, 12])],
  },
  {
    name: "list-sort-ascending",
    shapes: [line([2.75, 4], [6.75, 4]), line([2.75, 8], [9.25, 8]), line([2.75, 12], [13.25, 12])],
  },
  {
    name: "list-tree",
    shapes: [
      // The trunk starts on its own; the top item's line begins where the branches end
      { type: "path", d: "M2.75 3.25 V10.75 A2 2 0 0 0 4.75 12.75 H6.25" },
      { type: "path", d: "M2.75 6 A2 2 0 0 0 4.75 8 H6.25" },
      line([6.25, 3.25], [13.25, 3.25]),
      line([9.25, 8], [13.25, 8]),
      line([9.25, 12.75], [13.25, 12.75]),
    ],
  },
  {
    name: "table-of-contents",
    shapes: [
      line([2.75, 4], [10, 4]),
      line([2.75, 8], [10, 8]),
      line([2.75, 12], [10, 12]),
      markDot(13, 4),
      markDot(13, 8),
      markDot(13, 12),
    ],
  },
  {
    name: "summary",
    shapes: [
      line([5.75, 2.75], [13.25, 2.75]),
      line([5.75, 5.75], [13.25, 5.75]),
      line([5.75, 8.75], [10.25, 8.75]),
      { type: "path", d: "M2.75 2.75 V10.5 A2 2 0 0 0 4.75 12.5 H12.75", part: "arrow" },
      { ...line([11, 10.75], [12.75, 12.5], [11, 14.25]), part: "arrow" },
    ],
  },
  {
    name: "paragraph-spacing",
    shapes: [
      // One paragraph's last line above, the next paragraph's two lines below
      line([2.75, 1.75], [13.25, 1.75]),
      { ...line([8, 4.25], [8, 9]), part: "arrow" },
      { ...line([6.5, 5.5], [8, 4.25], [9.5, 5.5]), part: "arrow" },
      { ...line([6.5, 7.75], [8, 9], [9.5, 7.75]), part: "arrow" },
      line([2.75, 11.25], [13.25, 11.25]),
      line([2.75, 14.25], [9.25, 14.25]),
    ],
  },

  // Tables
  {
    name: "table-cells-merge",
    shapes: [
      squareOutline,
      line([1.75, 6], [14.25, 6]),
      line([1.75, 10], [14.25, 10]),
      line([8, 1.75], [8, 6]),
      line([8, 10], [8, 14.25]),
    ],
  },
  {
    name: "table-cells-split",
    shapes: [squareOutline, line([1.75, 6], [14.25, 6]), line([1.75, 10], [14.25, 10]), line([8, 6], [8, 10])],
  },
  {
    name: "table-properties",
    shapes: [squareOutline, line([1.75, 6], [14.25, 6]), line([1.75, 10], [14.25, 10]), line([10, 1.75], [10, 14.25])],
  },
  { name: "table-columns-split", shapes: turn(tableRowsSplit, 1) },
  { name: "table-rows-split", shapes: tableRowsSplit },
  // Core's columns and rows, a mark on the edge it acts on
  {
    name: "table-column-insert-left",
    aliases: ["columns-2-plus-left"],
    shapes: [...coreShapes("columns"), ...plusMarkAt(3.5, 8)],
  },
  {
    name: "table-column-insert-right",
    aliases: ["columns-2-plus-right"],
    shapes: [...coreShapes("columns"), ...plusMarkAt(12.5, 8)],
  },
  { name: "table-column-delete-left", shapes: [...coreShapes("columns"), ...xMarkAt(3.5, 8)] },
  { name: "table-column-delete-right", shapes: [...coreShapes("columns"), ...xMarkAt(12.5, 8)] },
  { name: "table-column-merge-right", shapes: tableColMergeRight },
  // The mirror of merge-right
  { name: "table-column-merge-left", shapes: mirrorX(tableColMergeRight) },
  { name: "table-row-insert-top", shapes: [...coreShapes("rows"), ...plusMarkAt(8, 3.5)] },
  { name: "table-row-insert-bottom", shapes: [...coreShapes("rows"), ...plusMarkAt(8, 12.5)] },
  { name: "table-row-delete-top", shapes: [...coreShapes("rows"), ...xMarkAt(8, 3.5)] },
  { name: "table-row-delete-bottom", shapes: [...coreShapes("rows"), ...xMarkAt(8, 12.5)] },
  {
    name: "table-row-merge-top",
    shapes: [
      { type: "rect", x: 1.75, y: 2.75, w: 12.5, h: 10.5, r: 2.5 },
      line([1.75, 8], [4.75, 8]),
      line([11.25, 8], [14.25, 8]),
      { ...line([8, 11], [8, 5]), part: "arrow" },
      { ...line([6.25, 6.75], [8, 5], [9.75, 6.75]), part: "arrow" },
    ],
  },
  {
    name: "table-row-merge-bottom",
    shapes: [
      { type: "rect", x: 1.75, y: 2.75, w: 12.5, h: 10.5, r: 2.5 },
      line([1.75, 8], [4.75, 8]),
      line([11.25, 8], [14.25, 8]),
      { ...line([8, 5], [8, 11]), part: "arrow" },
      { ...line([6.25, 9.25], [8, 11], [9.75, 9.25]), part: "arrow" },
    ],
  },

  // Text tools
  // The sparkle rule: the A centred, the heavy sparkle low left cutting its leg, a medium one top right, a dot top left
  { name: "text-background", shapes: [squareOutline, ...glyphA(8, 4.75, 11.25)] },
  { name: "text-overline", shapes: [line([2.75, 2.25], [13.25, 2.25]), ...glyphA(8, 5.25, 13.75)] },
  {
    name: "text-outdent-right",
    shapes: mirrorX([
      line([2.75, 2.75], [13.25, 2.75]),
      line([7.75, 6.5], [13.25, 6.5]),
      line([7.75, 9.5], [13.25, 9.5]),
      line([2.75, 13.25], [13.25, 13.25]),
      { ...line([4.75, 6], [2.75, 8], [4.75, 10]), part: "arrow" },
    ]),
  },
  { name: "text-plus", shapes: [...textCard, ...badges.plus] },
  { name: "text-minus", shapes: [...textCard, ...badges.minus] },
  { name: "text-x", shapes: [...textCard, ...badges.x] },
  {
    name: "text-pen",
    shapes: [
      line([2.75, 3.25], [13.25, 3.25]),
      line([2.75, 7.75], [8.75, 7.75]),
      line([2.75, 12.25], [6.25, 12.25]),
      ...badges.pen,
    ],
  },
  {
    name: "text-prompt",
    shapes: [line([2.75, 4], [13.25, 4]), line([2.75, 8], [13.25, 8]), line([2.75, 12], [6.75, 12]), ...badges.sparkle],
  },
  {
    name: "text-selection",
    shapes: [line([2.75, 4], [13.25, 4]), line([2.75, 8], [8.25, 8]), line([2.75, 12], [6.75, 12]), ...badges.pointer],
  },
  {
    name: "text-scale-x",
    shapes: [
      ...serifT(8, 2.25, 9.25, 7.5),
      { ...line([2.25, 12.75], [13.75, 12.75]), part: "arrow" },
      { ...line([3.75, 11.25], [2.25, 12.75], [3.75, 14.25]), part: "arrow" },
      { ...line([12.25, 11.25], [13.75, 12.75], [12.25, 14.25]), part: "arrow" },
    ],
  },
  {
    name: "text-scale-y",
    shapes: [
      // A short T, like text-scale-x's, so the arrow's height reads
      ...serifT(5, 4.5, 11.5, 6.5),
      { ...line([12, 2.25], [12, 13.75]), part: "arrow" },
      { ...line([10.5, 3.75], [12, 2.25], [13.5, 3.75]), part: "arrow" },
      { ...line([10.5, 12.25], [12, 13.75], [13.5, 12.25]), part: "arrow" },
    ],
  },
  {
    name: "text-size-change",
    shapes: [...tallT, line([10.25, 8.25], [12, 6.5], [13.75, 8.25]), line([10.25, 11.25], [12, 13], [13.75, 11.25])],
  },
  {
    name: "type-scale",
    shapes: [...tallT, ...serifT(11.75, 7.25, 13.25, 5)],
  },
  {
    name: "type-outline",
    shapes: [
      {
        ...line(
          [2.75, 2.25],
          [13.25, 2.25],
          [13.25, 5.25],
          [9.5, 5.25],
          [9.5, 13.75],
          [6.5, 13.75],
          [6.5, 5.25],
          [2.75, 5.25],
        ),
        closed: true,
        radius: 0.75,
      },
    ],
  },
  {
    name: "rename",
    shapes: [
      ...glyphA(5.25, 3.75, 12.25),
      line([12, 3.25], [12, 12.75]),
      { type: "path", d: "M10.25 2.25 C11.25 2.25 12 2.6 12 3.25 C12 2.6 12.75 2.25 13.75 2.25" },
      { type: "path", d: "M10.25 13.75 C11.25 13.75 12 13.4 12 12.75 C12 13.4 12.75 13.75 13.75 13.75" },
    ],
  },
  {
    // A marker drawn upright, tilted 30°: one outline for body, collar and chisel tip, sharp where the two cross lines
    // (the body's end, the collar's end) meet it, so no cap pokes out of a rounded corner. Moved so the tip ends the
    // stroke it left behind
    name: "highlighter",
    shapes: [
      ...nudge(
        tilt(
          [
            {
              ...line([6, 0.5], [10, 0.5], [10, 6.25], [9.25, 8.5], [9.25, 9.5], [6.75, 10.75], [6.75, 8.5], [6, 6.25]),
              closed: true,
              radii: [1.5, 1.5, 0, 0, 0.25, 0, 0, 0],
            },
            line([6, 6.25], [10, 6.25]),
            line([6.75, 8.5], [9.25, 8.5]),
          ],
          30,
        ),
        1.21,
        2.49,
      ),
      line([1.75, 12.25], [6.75, 12.25]),
    ],
  },
  {
    name: "languages",
    shapes: [
      line([1.75, 3.5], [8.75, 3.5]),
      line([5.25, 1.75], [5.25, 3.5]),
      line([3.5, 5.75], [7.75, 10]),
      { type: "path", d: "M2.25 10.25 C4.75 8.75 6.5 6.5 7 3.5" },
      ...glyphA(11.5, 7.75, 14.25),
    ],
  },

  // Search, find and replace
  {
    name: "replace-objects",
    shapes: [
      { type: "rect", x: 1.75, y: 1.75, w: 5, h: 5, r: 1.5 },
      { type: "circle", cx: 11.75, cy: 11.75, r: 2.5 },
      { type: "path", d: "M8.5 4.25 H10 A1.75 1.75 0 0 1 11.75 6 V7.25", part: "arrow" },
      { ...line([10.25, 5.75], [11.75, 7.25], [13.25, 5.75]), part: "arrow" },
      { type: "path", d: "M7.5 11.75 H6 A1.75 1.75 0 0 1 4.25 10 V8.75", part: "arrow" },
      { ...line([2.75, 10.25], [4.25, 8.75], [5.75, 10.25]), part: "arrow" },
    ],
  },

  // Undo, redo and pens
  { name: "undo-dot", shapes: [...coreShapes("undo"), dot(4.25, 13.25)] },
  { name: "redo-dot", shapes: [...coreShapes("redo"), dot(11.75, 13.25)] },
  // The pen lies along the usual slash, so this one runs the other way
  { name: "pen-off", shapes: [...penShapes, slashAcross] },
  { name: "pen-plus", shapes: [...penShapes, ...uncut(badges.plus)] },
  { name: "pen-sparkle", shapes: [...underSparkle(penShapes), ...penSparkles] },
  {
    name: "eraser-sparkle",
    shapes: [...eraserShapes, sparkleAt(12.5, 4.75, 1.75)],
  },
]

export const textIcons: IconDraft[] = drafts.map((icon) => {
  const offset = offsets[icon.name]
  return offset ? { ...icon, shapes: nudge(icon.shapes, ...offset) } : icon
})
