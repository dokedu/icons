import { coreIcons } from "./core.ts"
// Account, security, notifications and social
import type { IconDraft, IconShape, Point } from "./engine.ts"
import {
  badges,
  bellOutline,
  dot,
  markDot,
  line,
  nudge,
  octagonOutline,
  ring,
  scaled,
  starPoints,
  turn,
  shapesOf,
  squareOutline,
} from "./kit.ts"

const slash: IconShape = { ...line([2.75, 13.25], [13.25, 2.75]), part: "slash", cut: "left" }

// The one seal for every badge-* icon (here, commerce.ts, text.ts): eight scallops with dents deep enough to read
export const seal: IconShape = { type: "line", points: starPoints(8, 8, 8, 6.5, 4.75), closed: true, radius: 1 }

// Core's bell, exactly where core has it, for every bell variant: badges cut into it, the bell never moves
const bell: IconShape[] = shapesOf(coreIcons, "bell")

// Also the base of media.ts's promotion
export const bookmark: IconShape = shapesOf(coreIcons, "bookmark")[0]!

const card: IconShape[] = shapesOf(coreIcons, "credit-card")

const eyes = [markDot(5.75, 6.5), markDot(10.25, 6.5)]
// Narrow and a little higher, so its ends keep 1 clear of the ring
const frown: IconShape = { type: "path", d: "M5.75 11 C6.9 9.5 9.1 9.5 10.25 11" }

// Round bubble with its tail at the bottom left
const bubble: IconShape = { type: "path", d: "M5.14 13.39 L1.75 14.25 L2.61 10.86 A6.1 6.1 0 1 1 5.14 13.39 Z" }
const smallHeart = (cy: number): IconShape => ({
  type: "path",
  solid: true,
  d: `M8 ${cy + 2.25} C8 ${cy + 2.25} 5.25 ${cy + 0.9} 5.25 ${cy - 0.75} C5.25 ${cy - 1.55} 5.9 ${cy - 2.25} 6.65 ${cy - 2.25} C7.2 ${cy - 2.25} 7.75 ${cy - 1.9} 8 ${cy - 1.4} C8.25 ${cy - 1.9} 8.8 ${cy - 2.25} 9.35 ${cy - 2.25} C10.1 ${cy - 2.25} 10.75 ${cy - 1.55} 10.75 ${cy - 0.75} C10.75 ${cy + 0.9} 8 ${cy + 2.25} 8 ${cy + 2.25} Z`,
})

// Taller than chat, so a mark fits inside with room around it
const square: IconShape = {
  type: "line",
  points: [
    [1.75, 1.75],
    [14.25, 1.75],
    [14.25, 11.25],
    [8.5, 11.25],
    [4.75, 14.25],
    [4.75, 11.25],
    [1.75, 11.25],
  ],
  closed: true,
  radius: 2.5,
  radii: [undefined, undefined, undefined, 0.5, 0.5, 0.5],
}
const chat: IconShape = {
  type: "line",
  points: [
    [1.75, 2.5],
    [14.25, 2.5],
    [14.25, 11],
    [8.5, 11],
    [4.75, 13.75],
    [4.75, 11],
    [1.75, 11],
  ],
  closed: true,
  radius: 2.5,
  radii: [undefined, undefined, undefined, 0.5, 0.5, 0.5],
}

const shield: IconShape = shapesOf(coreIcons, "shield")[0]!
const user: IconShape[] = shapesOf(coreIcons, "user")
const tag: IconShape[] = shapesOf(coreIcons, "tag")
const percent: IconShape[] = [line([5.75, 10.25], [10.25, 5.75]), markDot(5.75, 5.75), markDot(10.25, 10.25)]

// --- Round 2 -------------------------------------------------------------------------------------------------------

// The round bubble at any size, its tail at the bottom left like message-circle's (center 8, 8, r 6.1)
function roundBubble(cx: number, cy: number, r: number, mirror = false): IconShape {
  const k = r / 6.1
  const sx = mirror ? -1 : 1
  const p = (dx: number, dy: number) =>
    `${Math.round((cx + sx * dx * k) * 100) / 100} ${Math.round((cy + dy * k) * 100) / 100}`
  return {
    type: "path",
    d: `M${p(-2.86, 5.39)} L${p(-6.25, 6.25)} L${p(-5.39, 2.86)} A${Math.round(r * 100) / 100} ${Math.round(r * 100) / 100} 0 1 ${mirror ? 0 : 1} ${p(-2.86, 5.39)} Z`,
  }
}
// message-circle drawn in dashes: arcs around the same circle, the tail as one piece
const dashedBubble: IconShape[] = (() => {
  const at = (deg: number) => {
    const a = (deg * Math.PI) / 180
    return `${Math.round((8 + 6.1 * Math.cos(a)) * 100) / 100} ${Math.round((8 + 6.1 * Math.sin(a)) * 100) / 100}`
  }
  // The tail's ends sit at 118° and 152° and run on into half a dash each way, so the tail starts the circle; six
  // dashes, 1.5 times as long as their gaps, share the rest
  const count = 6
  const dash = 326 / (count + 1 + (count + 1) / 1.5)
  const gap = dash / 1.5
  const half = dash / 2
  const arcs: IconShape[] = Array.from({ length: count }, (_, index) => {
    const start = 152 + half + gap + index * (dash + gap)
    return { type: "path", d: `M${at(start)} A6.1 6.1 0 0 1 ${at(start + dash)}` }
  })
  return [
    ...arcs,
    {
      type: "path",
      d: `M${at(118 - half)} A6.1 6.1 0 0 1 5.14 13.39 L1.75 14.25 L2.61 10.86 A6.1 6.1 0 0 1 ${at(152 + half)}`,
    },
  ]
})()

// The certificate's seal cuts the paper like a badge; corner badges come from kit.ts
const cornerBadge = (shape: IconShape): IconShape => ({ ...shape, part: "badge", cut: "around" })

// A document seal: the badge-* seal small, in front of the paper's corner, no ribbon
const rosette: IconShape[] = scaled([seal], 0.5, [11.25, 10.75]).map(cornerBadge)

// The raised open hand: three finger arches, the right one running into the palm, and the thumb looping out left
const hand: IconShape[] = nudge(
  [
    { type: "path", d: "M8.25 7.5 V4.75 A1.5 1.5 0 0 0 5.25 4.75 V10" },
    { type: "path", d: "M11.25 7.25 V3.75 A1.5 1.5 0 0 0 8.25 3.75 V5" },
    {
      type: "path",
      d: "M11.25 7 V5.25 A1.5 1.5 0 0 1 14.25 5.25 V9.5 C14.25 12.25 12.25 14.25 9.5 14.25 H8.75 C7.4 14.25 6.4 13.8 5.4 12.9 L2.6 10.25 A1.25 1.25 0 0 1 4.35 8.5 L5.25 9.4",
    },
  ],
  -0.25,
  -0.25,
)
// A hand from the left, palm up: the cuff, the thumb on top and the fingers curling up at the right. The fingers end
// on the thumb's round tip, so the hand reads as one connected shape
const handPalmUp: IconShape[] = [
  line([1.75, 8.75], [1.75, 14.25]),
  { type: "path", d: "M4.75 8.75 H8.5 A1.5 1.5 0 0 1 8.5 11.75 H6.75" },
  {
    type: "path",
    d: "M4.75 14.25 H9.75 C10.6 14.25 11.35 13.9 11.9 13.35 L13.85 11.3 A1.3 1.3 0 0 0 11.95 9.5 L9.8 11",
  },
]
// A capsule `length` long and `width` wide, turned `degrees` clockwise, with its seam across the middle
function capsule(cx: number, cy: number, length: number, width: number, degrees: number): IconShape[] {
  const a = (degrees * Math.PI) / 180
  const [ux, uy] = [Math.cos(a), Math.sin(a)]
  const [nx, ny] = [-uy, ux]
  const r = width / 2
  const reach = length / 2 - r
  const at = (u: number, n: number) =>
    `${Math.round((cx + ux * u + nx * n) * 100) / 100} ${Math.round((cy + uy * u + ny * n) * 100) / 100}`
  return [
    {
      type: "path",
      d: `M${at(-reach, -r)} L${at(reach, -r)} A${r} ${r} 0 0 1 ${at(reach, r)} L${at(-reach, r)} A${r} ${r} 0 0 1 ${at(-reach, -r)} Z`,
    },
    { type: "path", d: `M${at(0, -r)} L${at(0, r)}` },
  ]
}
// The outline key: a square bow with a hole (a dot, so it keeps clear of the bow), the shaft two lines apart and two
// teeth below it, as one outline. Drawn lying down with the bow on the left, then turned 45° so the shaft runs up to
// the right like core's key
const outlineKey: IconShape[] = (() => {
  // Lying down, then turned 45° counterclockwise around the center (and moved by `shift`, to center the result)
  const shift: Point = [-0.5, -0.25]
  const turned = ([x, y]: Point): Point => {
    const [dx, dy] = [x - 8, y - 8]
    const c = Math.SQRT1_2
    return [
      Math.round((8 + dx * c + dy * c + shift[0]) * 100) / 100,
      Math.round((8 - dx * c + dy * c + shift[1]) * 100) / 100,
    ]
  }
  const points: Point[] = [
    [1.5, 5.5],
    [6.5, 5.5],
    [6.5, 7],
    [14.5, 7],
    [14.5, 11],
    [12.75, 11],
    [12.75, 9],
    [10.5, 9],
    [10.5, 10.5],
    [9, 10.5],
    [9, 9],
    [6.5, 9],
    [6.5, 10.5],
    [1.5, 10.5],
  ]
  return [
    {
      type: "line",
      points: points.map(turned),
      closed: true,
      radii: [1.75, 1.75, 0.5, 0.75, 0.5, 0.5, 0.25, 0.25, 0.5, 0.5, 0.25, 0.5, 1.75, 1.75],
    },
    markDot(...turned([4, 8])),
  ]
})()
const userCircle: IconShape[] = coreIcons.find((icon) => icon.name === "user-circle")!.shapes
const userLaptop: IconShape[] = [
  { type: "circle", cx: 6, cy: 4.5, r: 2.5 },
  { type: "path", d: "M1.75 12.75 C2.25 10.5 3.9 9.25 5.75 9.25" },
  {
    type: "line",
    points: [
      [8.25, 8.75],
      [14.25, 8.75],
      [12.5, 13.75],
      [6.5, 13.75],
    ],
    closed: true,
    radius: 0.75,
  },
  line([3.5, 13.75], [6.5, 13.75]),
]

// Bases from core, so a fix to the base reaches every variant
const heart = shapesOf(coreIcons, "heart")
const copy = shapesOf(coreIcons, "copy")
const star = shapesOf(coreIcons, "star")

export const peopleIcons: IconDraft[] = [
  { name: "badge", shapes: [seal] },
  { name: "badge-check", shapes: [seal, { ...line([5.5, 8], [7.25, 9.75], [10.5, 6.25]), part: "check" }] },
  { name: "badge-minus", shapes: [seal, line([5.5, 8], [10.5, 8])] },
  { name: "badge-plus", shapes: [seal, line([5.5, 8], [10.5, 8]), line([8, 5.5], [8, 10.5])] },
  { name: "badge-x", shapes: [seal, line([6.25, 6.25], [9.75, 9.75]), line([9.75, 6.25], [6.25, 9.75])] },
  { name: "badge-exclamation-point", shapes: [seal, line([8, 5], [8, 8]), markDot(8, 10.75)] },
  {
    name: "badge-question-mark",
    shapes: [seal, { type: "path", d: "M6.25 6.5 A1.75 1.75 0 1 1 8.75 8.1 C8.25 8.35 8 8.6 8 9" }, markDot(8, 11.25)],
  },
  { name: "bell-check", shapes: [...bell, ...badges.check] },
  { name: "bell-minus", shapes: [...bell, ...badges.minus] },
  { name: "bell-plus", shapes: [...bell, ...badges.plus] },
  {
    name: "bell-dot",
    shapes: [...bell, { type: "circle", cx: 12.25, cy: 3.5, r: 1.75, part: "badge", cut: "around" }],
  },
  {
    name: "bell-ring",
    shapes: nudge(
      [
        bellOutline(8, 4.25, 12, 3, 1),
        { ...line([6.75, 14.25], [9.25, 14.25]), part: "clapper" },
        { type: "path", d: "M2 7.25 C2 5.5 2.7 4 3.75 3", part: "wave" },
        { type: "path", d: "M14 7.25 C14 5.5 13.3 4 12.25 3", part: "wave" },
      ],
      0,
      -0.5,
    ),
  },
  { name: "bookmark-check", shapes: [bookmark, ...badges.check] },
  { name: "bookmark-minus", shapes: [bookmark, ...badges.minus] },
  { name: "bookmark-plus", shapes: [bookmark, ...badges.plus] },
  { name: "bookmark-x", shapes: [bookmark, ...badges.x] },
  { name: "credit-card-check", shapes: [...card, ...badges.check] },
  { name: "credit-card-minus", shapes: [...card, ...badges.minus] },
  { name: "credit-card-plus", shapes: [...card, ...badges.plus] },
  { name: "credit-card-x", shapes: [...card, ...badges.x] },
  {
    name: "eye-closed",
    shapes: nudge(
      [
        { type: "path", d: "M1.75 6 C3.25 8.75 5.5 10.25 8 10.25 C10.5 10.25 12.75 8.75 14.25 6", part: "lid" },
        line([8, 10.25], [8, 12.75]),
        line([4.4, 9.1], [3.25, 11.25]),
        line([11.6, 9.1], [12.75, 11.25]),
      ],
      0,
      -1.5,
    ),
  },
  {
    name: "laugh",
    shapes: [ring, ...eyes, { type: "path", d: "M5 9.25 H11 C11 10.9 9.65 12 8 12 C6.35 12 5 10.9 5 9.25 Z" }],
  },
  { name: "meh", shapes: [ring, ...eyes, line([5.75, 10.25], [10.25, 10.25])] },
  { name: "frown", shapes: [ring, ...eyes, frown] },
  {
    name: "face-expressionless",
    shapes: [
      ring,
      line([4.75, 6.5], [6.75, 6.5]),
      line([9.25, 6.5], [11.25, 6.5]),
      line([5.75, 10.25], [10.25, 10.25]),
    ],
  },
  {
    name: "angry",
    shapes: [ring, line([4.75, 5.75], [6.75, 6.75]), line([11.25, 5.75], [9.25, 6.75]), frown],
  },
  {
    name: "glasses",
    // Seen from a little above: two round lenses on a bridge, a hinge out of each lens's top outer corner, and the
    // temples running back from it, bending down at the end to hook over the ears
    shapes: nudge(
      [
        { type: "circle", cx: 4.75, cy: 10.25, r: 2.25 },
        { type: "circle", cx: 11.25, cy: 10.25, r: 2.25 },
        { type: "path", d: "M6.871 9.5 C7.45 8.9 8.55 8.9 9.129 9.5" },
        { ...line([2.734, 9.25], [2.25, 9.25], [2.75, 5], [4.25, 6]), radius: 0.25, radii: [undefined, 0.25, 1] },
        { ...line([13.266, 9.25], [13.75, 9.25], [13.25, 5], [11.75, 6]), radius: 0.25, radii: [undefined, 0.25, 1] },
      ],
      0,
      -1,
    ),
  },
  { name: "heart-crack", shapes: [...heart, line([8, 3.75], [6.75, 6.5], [9.25, 8.25], [8, 10.75])] },
  { name: "heart-minus", shapes: [...heart, ...badges.minus] },
  { name: "heart-plus", shapes: [...heart, ...badges.plus] },
  { name: "heart-x", shapes: [...heart, ...badges.x] },
  { name: "heart-off", shapes: [...heart, slash] },
  { name: "message-circle", shapes: [bubble] },
  { name: "message-circle-check", shapes: [bubble, ...badges.check] },
  {
    name: "message-circle-code",
    shapes: [bubble, line([6.25, 6], [4.75, 8], [6.25, 10]), line([9.75, 6], [11.25, 8], [9.75, 10])],
  },
  { name: "message-circle-exclamation-point", shapes: [bubble, ...badges.alert] },
  // The one mark that also reads inside the bubble, like alert-circle's (the designer asked for both)
  { name: "message-circle-exclamation-point-inside", shapes: [bubble, line([8, 4.75], [8, 8.5]), markDot(8, 11)] },
  { name: "message-circle-heart", shapes: [bubble, ...badges.heart] },
  { name: "message-circle-more", shapes: [bubble, dot(5, 8), dot(8, 8), dot(11, 8)] },
  { name: "message-circle-off", shapes: [bubble, slash] },
  { name: "message-circle-plus", shapes: [bubble, ...badges.plus] },
  { name: "message-circle-question-mark", shapes: [bubble, ...badges.question] },
  {
    name: "message-circle-reply",
    shapes: [
      bubble,
      { type: "path", d: "M11 10.25 V9.75 A2 2 0 0 0 9 7.75 H5.25" },
      { ...line([7, 6], [5.25, 7.75], [7, 9.5]), part: "head" },
    ],
  },
  { name: "message-circle-text", shapes: [bubble, line([5.25, 6.5], [10.75, 6.5]), line([5.25, 9.5], [9, 9.5])] },
  { name: "message-circle-x", shapes: [bubble, ...badges.x] },
  { name: "message-square-check", shapes: [square, { ...line([5.25, 6.5], [7, 8.25], [10.75, 4.75]), part: "check" }] },
  {
    name: "message-square-code",
    shapes: [square, line([6.25, 4.75], [4.5, 6.5], [6.25, 8.25]), line([9.75, 4.75], [11.5, 6.5], [9.75, 8.25])],
  },
  {
    name: "message-square-dot",
    shapes: [chat, { type: "circle", cx: 12.75, cy: 3.25, r: 1.5, part: "badge", cut: "around" }],
  },
  { name: "message-square-exclamation-point", shapes: [square, line([8, 4.5], [8, 6]), markDot(8, 8.5)] },
  { name: "message-square-heart", shapes: [square, smallHeart(6.5)] },
  { name: "message-square-plus", shapes: [square, line([8, 4.75], [8, 8.25]), line([6.25, 6.5], [9.75, 6.5])] },
  {
    name: "message-square-reply",
    shapes: [
      square,
      { type: "path", d: "M11 8.25 V7.75 A1.75 1.75 0 0 0 9.25 6 H5" },
      { ...line([6.75, 4.25], [5, 6], [6.75, 7.75]), part: "head" },
    ],
  },
  { name: "message-square-text", shapes: [square, line([4.75, 5], [11.25, 5]), line([4.75, 8], [9, 8])] },
  { name: "message-square-x", shapes: [square, line([6.25, 4.75], [9.75, 8.25]), line([9.75, 4.75], [6.25, 8.25])] },
  { name: "shield-plus", shapes: [shield, line([8, 5.75], [8, 10.25]), line([5.75, 8], [10.25, 8])] },
  { name: "shield-minus", shapes: [shield, line([5.75, 8], [10.25, 8])] },
  { name: "shield-x", shapes: [shield, line([6.25, 6.25], [9.75, 9.75]), line([9.75, 6.25], [6.25, 9.75])] },
  {
    name: "shield-question-mark",
    shapes: [
      shield,
      { type: "path", d: "M6.25 6.25 A1.75 1.75 0 1 1 8.75 7.85 C8.25 8.1 8 8.35 8 8.75" },
      markDot(8, 11),
    ],
  },
  { name: "shield-ellipsis", shapes: [shield, dot(5.25, 8), dot(8, 8), dot(10.75, 8)] },
  { name: "shield-half", shapes: [shield, line([8, 1.75], [8, 14.25])] },
  { name: "shield-off", shapes: [shield, slash] },
  {
    name: "shield-ban",
    shapes: [shield, { type: "circle", cx: 8, cy: 7.75, r: 2.5 }, line([6.25, 6], [9.75, 9.5])],
  },
  { name: "shield-keyhole", shapes: [shield, markDot(8, 6.75), line([8, 6.75], [8, 9.75])] },
  {
    name: "shield-user",
    shapes: [
      shield,
      { type: "circle", cx: 8, cy: 6, r: 1.25 },
      { type: "path", d: "M5.75 11 C6 9.9 6.9 9.25 8 9.25 C9.1 9.25 10 9.9 10.25 11" },
    ],
  },
  {
    name: "user-exclamation-point",
    shapes: [...user, ...badges.alert],
  },
  {
    name: "user-search",
    shapes: [...user, ...badges.search],
  },
  {
    name: "user-star",
    shapes: [...user, ...badges.star],
  },
  {
    name: "user-key",
    shapes: [...user, ...badges.key],
  },
  {
    name: "user-lock",
    shapes: [...user, ...badges.lock],
  },
  {
    name: "user-shield",
    shapes: [...user, ...badges.shield],
  },
  {
    name: "square-user",
    shapes: [
      squareOutline,
      { type: "circle", cx: 8, cy: 6, r: 1.75 },
      { type: "path", d: "M4.5 14.25 C4.75 12 6.25 10.75 8 10.75 C9.75 10.75 11.25 12 11.5 14.25" },
    ],
  },
  { name: "square-exclamation-point", shapes: [squareOutline, line([8, 4.75], [8, 8.5]), markDot(8, 11)] },
  { name: "square-percent", shapes: [squareOutline, ...percent] },
  { name: "circle-percent", shapes: [ring, ...percent] },
  {
    name: "octagon-x",
    shapes: [octagonOutline, line([5.75, 5.75], [10.25, 10.25]), line([10.25, 5.75], [5.75, 10.25])],
  },
  {
    name: "check-line",
    shapes: [line([2.75, 6.25], [6, 9.5], [13.25, 1.75]), line([2.75, 13.75], [13.25, 13.75])],
  },
  {
    name: "x-line-top",
    shapes: [line([2.75, 2.25], [13.25, 2.25]), line([4.25, 6.25], [11.75, 13.75]), line([11.75, 6.25], [4.25, 13.75])],
  },
  {
    name: "copy-x",
    shapes: [...copy, line([8.25, 8.25], [11.25, 11.25]), line([11.25, 8.25], [8.25, 11.25])],
  },
  { name: "star-check", shapes: [...star, ...badges.check] },
  { name: "star-minus", shapes: [...star, ...badges.minus] },
  { name: "star-plus", shapes: [...star, ...badges.plus] },
  { name: "star-x", shapes: [...star, ...badges.x] },
  { name: "tag-plus", shapes: [...tag, ...badges.plus] },
  { name: "tag-x", shapes: [...tag, ...badges.x] },
  {
    name: "thumbs-down",
    shapes: [
      {
        type: "path",
        d: "M5.25 9.25 L7.75 14.25 C8.85 14.25 9.75 13.35 9.75 12.25 V10.25 H12.6 A1.65 1.65 0 0 0 14.2 8.2 L13.15 3.6 A2 2 0 0 0 11.2 2.05 H5.25 Z",
      },
      { type: "rect", x: 1.75, y: 2, w: 3.5, h: 7.25, r: 1 },
    ],
  },
  {
    name: "sliders-vertical",
    // Core's sliders turned upright: two tracks, the same knobs
    shapes: turn(coreIcons.find((icon) => icon.name === "sliders")!.shapes, 3),
  },
  {
    name: "sun-dim",
    shapes: [
      { type: "circle", cx: 8, cy: 8, r: 2.5, part: "disc" },
      ...[0, 1, 2, 3, 4, 5, 6, 7].map((index) => {
        const angle = (index * Math.PI) / 4
        return {
          ...markDot(
            Math.round((8 + Math.cos(angle) * 5.5) * 100) / 100,
            Math.round((8 + Math.sin(angle) * 5.5) * 100) / 100,
          ),
          part: "rays",
        }
      }),
    ],
  },
  {
    name: "closed-caption",
    shapes: [
      { type: "rect", x: 1.75, y: 3.25, w: 12.5, h: 9.5, r: 2 },
      { type: "path", d: "M6.5 6.5 H6 A1.5 1.5 0 0 0 6 9.5 H6.5" },
      { type: "path", d: "M11.5 6.5 H11 A1.5 1.5 0 0 0 11 9.5 H11.5" },
    ],
  },
  {
    name: "scan-face",
    shapes: [
      {
        type: "line",
        points: [
          [1.75, 5],
          [1.75, 1.75],
          [5, 1.75],
        ],
        radius: 1.5,
      },
      {
        type: "line",
        points: [
          [11, 1.75],
          [14.25, 1.75],
          [14.25, 5],
        ],
        radius: 1.5,
      },
      {
        type: "line",
        points: [
          [14.25, 11],
          [14.25, 14.25],
          [11, 14.25],
        ],
        radius: 1.5,
      },
      {
        type: "line",
        points: [
          [5, 14.25],
          [1.75, 14.25],
          [1.75, 11],
        ],
        radius: 1.5,
      },
      markDot(6.25, 6.5),
      markDot(9.75, 6.5),
      { type: "path", d: "M5.75 9.75 C6.9 11.1 9.1 11.1 10.25 9.75" },
    ],
  },
  {
    name: "person-standing",
    aliases: ["accessibility"],
    shapes: [
      { type: "circle", cx: 8, cy: 3, r: 1.25 },
      line([4, 7], [12, 7]),
      line([8, 7], [8, 10.25]),
      line([5.25, 14.25], [8, 10.25], [10.75, 14.25]),
    ],
  },

  // --- Round 2
  {
    name: "certificate",
    shapes: [
      { type: "rect", x: 1.75, y: 2.25, w: 12.5, h: 9.5, r: 2 },
      line([4.75, 5.5], [11.25, 5.5]),
      line([4.75, 8.5], [7.25, 8.5]),
      ...rosette,
    ],
  },
  {
    name: "license",
    shapes: [
      { type: "rect", x: 2.75, y: 1.75, w: 10.5, h: 12.5, r: 2.5 },
      line([5.75, 5], [10.25, 5]),
      line([5.75, 8], [8.25, 8]),
      markDot(10, 11),
    ],
  },
  {
    name: "contact",
    shapes: [
      { type: "rect", x: 2.25, y: 1.75, w: 9.5, h: 12.5, r: 2 },
      { type: "circle", cx: 7, cy: 6.25, r: 1.5 },
      { type: "path", d: "M4.5 11.25 C4.75 9.9 5.75 9 7 9 C8.25 9 9.25 9.9 9.5 11.25" },
      line([11.75, 5], [14.25, 5]),
      line([11.75, 8], [14.25, 8]),
      line([11.75, 11], [14.25, 11]),
    ],
  },
  {
    name: "content-notification",
    shapes: [
      squareOutline,
      line([4.75, 6.5], [10.25, 6.5]),
      line([4.75, 9.5], [8.25, 9.5]),
      { type: "circle", cx: 12.5, cy: 3.5, r: 1.75, part: "badge", cut: "around" },
    ],
  },
  {
    name: "notification",
    shapes: [squareOutline, { type: "circle", cx: 12.5, cy: 3.5, r: 1.75, part: "badge", cut: "around" }],
  },
  {
    name: "fingerprint-pattern",
    note: "Ridges around one core, 3 apart: the outer one breaks off on the right, the inner ones run out at the bottom",
    shapes: [
      { type: "path", d: "M2.25 11.75 V8 A5.75 5.75 0 0 1 13.12 5.39" },
      { type: "path", d: "M13.75 8.25 V10.25" },
      { type: "path", d: "M5.25 14.25 V8 A2.75 2.75 0 0 1 10.75 8 V9.5 C10.75 11.25 11.5 12.75 12.5 13.75" },
      { type: "path", d: "M8 8 V11 C8 12.25 8.5 13.5 9.25 14.25" },
    ],
  },
  { name: "hand", shapes: hand },
  {
    name: "hand-ban",
    shapes: [...hand, ...badges.ban],
  },
  {
    name: "hand-shield",
    shapes: [...hand, ...badges.shield],
  },
  {
    name: "hand-wave",
    shapes: [...hand, { type: "path", d: "M1.75 4.75 A3 3 0 0 1 3.75 2", part: "wave" }],
  },
  { name: "hand-helping", shapes: nudge(handPalmUp, 0, -3.5) },
  { name: "hand-heart", shapes: [...handPalmUp, smallHeart(4)] },
  {
    name: "hand-coins",
    shapes: [...handPalmUp, { type: "circle", cx: 9.5, cy: 4, r: 2.25 }, line([9.5, 3.25], [9.5, 4.75])],
  },
  {
    name: "hand-check",
    shapes: [...handPalmUp, { ...line([6.75, 4], [8.5, 5.75], [12, 2.25]), part: "check" }],
  },
  {
    name: "hand-holding-box",
    shapes: [...handPalmUp, { type: "rect", x: 6.75, y: 1.75, w: 5.5, h: 4.5, r: 1 }, line([9.5, 1.75], [9.5, 3.5])],
  },
  {
    name: "hand-holding-medicine",
    shapes: [
      ...handPalmUp,
      // A capsule tipped over the palm
      ...capsule(9.75, 4.5, 7, 3.5, -25),
    ],
  },
  {
    name: "hand-holding-key",
    shapes: [
      ...handPalmUp,
      { type: "circle", cx: 6.5, cy: 4, r: 1.75 },
      { ...line([8.25, 4], [13.25, 4], [13.25, 5.5]), radius: 0.25 },
      line([11.25, 4], [11.25, 5.25]),
    ],
  },
  {
    name: "hand-holding-gift",
    shapes: [
      // A big gift sitting low in the hand: the hand is drawn after it and cuts its bottom, like a badge
      { type: "rect", x: 5.25, y: 3, w: 8.5, h: 5.25, r: 1 },
      line([9.5, 3], [9.5, 8.25]),
      { ...line([7.5, 1.75], [9.5, 3], [11.5, 1.75]), part: "bow" },
      ...handPalmUp.map((shape): IconShape => ({ ...shape, cut: "around" })),
    ],
  },
  {
    name: "hand-cube",
    shapes: [
      ...handPalmUp,
      {
        type: "line",
        points: [
          [9.5, 1.75],
          [12, 3],
          [12, 5.5],
          [9.5, 6.75],
          [7, 5.5],
          [7, 3],
        ],
        closed: true,
        radius: 0.5,
      },
      { ...line([7, 3], [9.5, 4.25], [12, 3]), radius: 0.25 },
      line([9.5, 4.25], [9.5, 6.75]),
    ],
  },
  {
    name: "hand-platter",
    shapes: [
      ...handPalmUp,
      line([4.25, 6], [14.25, 6]),
      { type: "path", d: "M5.75 6 A3.5 3.5 0 0 1 12.75 6" },
      markDot(9.25, 2),
    ],
  },
  {
    name: "heart-handshake",
    shapes: [
      ...heart,
      { type: "path", d: "M8 3.75 L5.9 5.85 A1.2 1.2 0 0 0 7.6 7.55 L8.75 6.5 C9.25 6.05 10 6.05 10.5 6.5 L12.75 8.5" },
    ],
  },
  {
    name: "incognito",
    shapes: nudge(
      [
        line([1.75, 6.75], [14.25, 6.75]),
        { type: "path", d: "M4 6.75 L5 2.75 C6.25 3.25 9.75 3.25 11 2.75 L12 6.75" },
        { type: "circle", cx: 4.75, cy: 11.75, r: 2.25 },
        { type: "circle", cx: 11.25, cy: 11.75, r: 2.25 },
        { type: "path", d: "M7 11.5 C7.5 11 8.5 11 9 11.5" },
      ],
      0,
      -0.25,
    ),
  },
  {
    name: "key-square",
    note: "The outline key: bow, shaft and teeth as one outline, the bow square with a round hole",
    shapes: outlineKey,
  },
  {
    name: "lock-circle",
    shapes: [
      { type: "circle", cx: 8, cy: 10, r: 4.25 },
      { type: "path", d: "M5.25 6.76 V4.75 A2.75 2.75 0 0 1 10.75 4.75 V6.76", part: "shackle" },
      line([8, 9.25], [8, 10.75]),
    ],
  },
  {
    name: "lock-password",
    shapes: [
      { type: "rect", x: 4.25, y: 5.75, w: 7.5, h: 4.5, r: 1.5 },
      { type: "path", d: "M6 5.75 V4.5 A2 2 0 0 1 10 4.5 V5.75", part: "shackle" },
      dot(3.5, 13.25),
      dot(6.5, 13.25),
      dot(9.5, 13.25),
      dot(12.5, 13.25),
    ],
  },
  { name: "message-circle-dashed", shapes: dashedBubble },
  { name: "message-circle-clock", shapes: [bubble, ...badges.clock] },
  { name: "message-circle-flag", shapes: [bubble, ...badges.flag] },
  { name: "message-circle-lock", shapes: [bubble, ...badges.lock] },
  { name: "message-circle-pen", shapes: [bubble, ...badges.pen] },
  { name: "message-circle-sparkle", shapes: [bubble, ...badges.sparkle] },
  { name: "message-circle-star", shapes: [bubble, ...badges.star] },
  { name: "message-circle-user", shapes: [bubble, ...badges.user] },
  { name: "message-circle-info", shapes: [bubble, ...badges.info] },
  // The i inside the bubble, like info's
  { name: "message-circle-info-inside", shapes: [bubble, markDot(8, 5), line([8, 7.5], [8, 11.25])] },
  {
    name: "message-circle-right",
    shapes: [bubble, line([4.75, 8], [11, 8]), { ...line([8.75, 5.75], [11, 8], [8.75, 10.25]), part: "head" }],
  },
  {
    name: "message-circle-forward",
    shapes: [
      bubble,
      { type: "path", d: "M5 10.25 V9.75 A2 2 0 0 1 7 7.75 H10.75" },
      { ...line([9, 6], [10.75, 7.75], [9, 9.5]), part: "head" },
    ],
  },
  {
    name: "message-circle-task",
    shapes: [bubble, line([5.25, 6.25], [7.25, 8], [5.25, 9.75]), line([8.75, 9.75], [11, 9.75])],
  },
  { name: "message-square-pen", shapes: [square, ...badges.pen] },
  {
    name: "message-square-pen-text",
    shapes: [square, line([4.75, 5], [11.25, 5]), line([4.75, 8], [8, 8]), ...badges.pen],
  },
  {
    name: "message-square-pen-smile",
    shapes: [
      square,
      markDot(6, 4.75),
      markDot(10, 4.75),
      { type: "path", d: "M5.75 7.5 C6.75 8.75 9.25 8.75 10.25 7.5" },
      ...badges.pen,
    ],
  },
  {
    name: "messages-circle",
    shapes: [roundBubble(6.5, 6.25, 4.5), { ...roundBubble(10.25, 10.25, 3.75, true), cut: "around" }],
  },
  {
    name: "messages-square",
    shapes: [
      {
        type: "line",
        points: [
          [6.25, 6.25],
          [14.25, 6.25],
          [14.25, 14.25],
          [11.25, 11.75],
          [6.25, 11.75],
        ],
        closed: true,
        radius: 2,
        radii: [undefined, undefined, 0.5, 0.5],
      },
      {
        type: "line",
        points: [
          [6.25, 9.25],
          [4.25, 9.25],
          [1.75, 11.75],
          [1.75, 1.75],
          [11.25, 1.75],
          [11.25, 6.25],
        ],
        radius: 2,
        radii: [undefined, 0.5, 0.5],
      },
    ],
  },
  {
    name: "user-circle-progress",
    shapes: [
      userCircle[1]!,
      userCircle[2]!,
      { type: "path", d: "M8 1.75 A6.25 6.25 0 1 0 14.25 8", part: "progress" },
      { type: "path", d: "M10.64 2.34 A6.25 6.25 0 0 1 13.66 5.36", part: "progress" },
    ],
  },
  {
    name: "speech",
    shapes: nudge(
      [
        { type: "circle", cx: 5.5, cy: 5, r: 2.5 },
        { type: "path", d: "M1.75 14 C1.75 11.6 3.4 10 5.5 10 C7.6 10 9.25 11.6 9.25 14" },
        { type: "path", d: "M9.6 2.13 A5 5 0 0 1 9.6 7.87", part: "wave" },
        { type: "path", d: "M13.02 2.26 A8 8 0 0 1 13.02 7.74", part: "wave" },
      ],
      0.25,
      0,
    ),
  },
  {
    name: "tags",
    shapes: nudge(
      [
        {
          type: "line",
          points: [
            [4.75, 1.75],
            [9.5, 1.75],
            [14.25, 6.5],
            [9.5, 11.25],
            [4.75, 6.5],
          ],
          closed: true,
          radius: 1.5,
        },
        markDot(7.25, 4.25),
        { ...line([1.75, 4.75], [1.75, 8.75], [6.5, 13.5]), radius: 1.5 },
      ],
      0.25,
      0.25,
    ),
  },
  { name: "user-laptop", shapes: userLaptop },
  {
    name: "voice-caption",
    note: "core's mic at 0.6 on the right, its caption lines beside it and running under it, all 4 apart",
    shapes: [
      ...scaled(shapesOf(coreIcons, "mic"), 0.6, [10.95, 6.75]),
      line([1.75, 5], [5.75, 5]),
      line([1.75, 9], [5.75, 9]),
      line([1.75, 13], [14.25, 13]),
    ],
  },
  { name: "user-circle-check", shapes: [...userCircle, ...badges.check] },
  { name: "user-circle-minus", shapes: [...userCircle, ...badges.minus] },
  { name: "user-circle-plus", shapes: [...userCircle, ...badges.plus] },
]
