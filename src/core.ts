// The first icons, drawn while the rules took shape: navigation, files, people, status, editing, media and more
import { round, type IconDraft, type IconShape, type Point } from "./engine.ts"
import {
  slashAcross,
  badge,
  badges,
  bellOutline,
  cloudOutline,
  dot,
  markDot,
  fileFold,
  fileOutline,
  folderOutline,
  gearPoints,
  gitNode,
  line,
  mirrorX,
  nudge,
  phoneHandset,
  prSource,
  prTarget,
  refreshArrow,
  ring,
  scaled,
  slash,
  slashAt,
  badgeAt,
  usersOutline,
  solid,
  sparkle,
  squareOutline,
  starPoints,
  starTips,
  type BadgeName,
  radiusFor,
} from "./kit.ts"

// Marks inside status shapes (help, info, alert, shield-alert) share one size: 8 tall at the stroke edges, the line
// 3.75 long and 0.75 clear of its dot. `top` is the mark's top centerline (4.75 in the ring, so it spans 4 to 12).
const exclamationMark = (top: number) => [line([8, top], [8, top + 3.75]), markDot(8, top + 6.25)]
const infoMark = (top: number) => [markDot(8, top + 0.25), line([8, top + 2.75], [8, top + 6.5])]
const questionMark = (top: number) => [
  {
    type: "path" as const,
    d: `M5.75 ${top + 2} C5.75 ${top + 0.75} 6.75 ${top} 8 ${top} C9.25 ${top} 10.25 ${top + 0.75} 10.25 ${top + 1.9} C10.25 ${top + 2.75} 8.9 ${top + 2.85} 8.3 ${top + 3.15} C8.1 ${top + 3.25} 8 ${top + 3.45} 8 ${top + 3.75}`,
  },
  markDot(8, top + 6.25),
]

// The volume family's speaker, in one place so volume and volume-off don't drift apart
const speaker = { ...line([2.25, 6], [5, 6], [8.75, 3], [8.75, 13], [5, 10], [2.25, 10]), closed: true, radius: 1 }

// The mic, shared so mic-off keeps it exactly in place under the slash
const mic: IconDraft["shapes"] = [
  { type: "rect", x: 5.5, y: 1.75, w: 5, h: 7.75, r: 2.5 },
  { type: "path", d: "M2.5 7 A5.5 5.5 0 0 0 13.5 7" },
  line([8, 12.5], [8, 14.25]),
]

// The first icons, drawn to the rules: one stroke, round caps and joins, containers at radius 2.5, details at 1, and fill
// only for a state inside an outline (the sidebar's panel), kept 1.5 clear of it
// Bases whose variants sit in this first list too, so a fix to the base reaches them
const userShapes: IconShape[] = [
  { type: "circle", cx: 8, cy: 4.75, r: 2.75 },
  { type: "path", d: "M2.75 14.25 C2.75 11.35 5.1 9.25 8 9.25 C10.9 9.25 13.25 11.35 13.25 14.25" },
]
const clipboardShapes: IconShape[] = [
  {
    type: "line",
    points: [
      [5.25, 3.25],
      [2.75, 3.25],
      [2.75, 14.25],
      [13.25, 14.25],
      [13.25, 3.25],
      [10.75, 3.25],
    ],
    radius: 2,
  },
  { type: "rect", x: 5.75, y: 1.75, w: 4.5, h: 3, r: 1, part: "clip" },
]
const shieldShapes: IconShape[] = [
  { type: "path", d: "M8 1.75 L13.25 3.75 V8 C13.25 11 11 13.25 8 14.25 C5 13.25 2.75 11 2.75 8 V3.75 Z" },
]
const calendarShapes: IconShape[] = [
  { type: "rect", x: 1.75, y: 2.75, w: 12.5, h: 11.5, r: 2.5 },
  {
    type: "line",
    points: [
      [1.75, 6.75],
      [14.25, 6.75],
    ],
  },
  {
    type: "line",
    points: [
      [5.25, 1.75],
      [5.25, 4],
    ],
  },
  {
    type: "line",
    points: [
      [10.75, 1.75],
      [10.75, 4],
    ],
  },
]
const chatShapes: IconShape[] = [
  {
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
  },
]
const videoShapes: IconShape[] = [
  { type: "rect", x: 1.75, y: 4, w: 8.5, h: 8, r: 2 },
  {
    type: "line",
    points: [
      [10.25, 6.75],
      [14.25, 4.5],
      [14.25, 11.5],
      [10.25, 9.25],
    ],
    closed: true,
    radius: 1,
  },
]

const eyeShapes: IconShape[] = [
  {
    type: "path",
    d: "M1.75 8 C3.25 4.9 5.5 3.25 8 3.25 C10.5 3.25 12.75 4.9 14.25 8 C12.75 11.1 10.5 12.75 8 12.75 C5.5 12.75 3.25 11.1 1.75 8 Z",
  },
  { type: "circle", cx: 8, cy: 8, r: 2.25, part: "pupil" },
]
const bellShapes: IconShape[] = nudge(
  [
    bellOutline(8, 3.25, 12.25),
    {
      type: "line",
      points: [
        [6.75, 14.25],
        [9.25, 14.25],
      ],
      part: "clapper",
    },
  ],
  0,
  -0.75,
)
const linkShapes: IconShape[] = [
  { type: "path", d: "M7.25 4.75 L8.25 3.75 A2.83 2.83 0 0 1 12.25 7.75 L11.25 8.75" },
  { type: "path", d: "M8.75 11.25 L7.75 12.25 A2.83 2.83 0 0 1 3.75 8.25 L4.75 7.25" },
  line([6.25, 9.75], [9.75, 6.25]),
]
const lockShapes: IconShape[] = nudge(
  [
    { type: "rect", x: 2.75, y: 7, w: 10.5, h: 7.25, r: 2 },
    { type: "path", d: "M5.25 7 V5 A2.75 2.75 0 0 1 10.75 5 V7", part: "shackle" },
    line([8, 9.75], [8, 11.25]),
  ],
  0,
  -0.25,
)
const wifiShapes: IconShape[] = nudge(
  [
    markDot(8, 11.5),
    { type: "path", d: "M5.13 9.49 A3.5 3.5 0 0 1 10.87 9.49" },
    { type: "path", d: "M2.68 7.77 A6.5 6.5 0 0 1 13.32 7.77" },
  ],
  0,
  -0.5,
)

// Forward, forward-all, reply and reply-all are one family, drawn from forward-all's swoosh: a closed big arrow curving
// up from the bottom left. Here it sits where forward-all has it, left of center to leave room for its second head
export const forwardSwoosh: IconShape = {
  type: "path",
  // The stem 3 thick and the tail thinner to match, so the top doesn't read as heavy
  d: "M7 6.25 V3.75 L11.25 7.75 L7 11.75 V9.25 C4.75 9.25 3 10.25 1.75 12.5 C1.75 8.75 4 6.25 7 6.25 Z",
}
/** forward-all: the swoosh with a second head in front, 3 ahead; mirrored it's reply-all */
export const forwardAllShapes: IconShape[] = [
  forwardSwoosh,
  { ...line([10, 3.75], [14.25, 7.75], [10, 11.75]), part: "head" },
]
// Forward alone: the swoosh centered; mirrored it's reply
const forwardShapes: IconShape[] = nudge([forwardSwoosh], 1.5, 0)

export const coreIcons: IconDraft[] = [
  {
    name: "sidebar",
    note: "A filled part shows state, set 1.5 clear of the outline",
    shapes: [
      { type: "rect", x: 1.75, y: 2.75, w: 12.5, h: 10.5, r: 2.5 },
      { type: "rect", x: 4, y: 5, w: 2.5, h: 6, r: 1, fill: true, part: "panel" },
    ],
  },
  {
    name: "inbox",
    note: "A tray in perspective: a trapezoid top flares out to the rim, a shallow one below",
    shapes: [
      {
        type: "line",
        points: [
          [4.5, 2.25],
          [11.5, 2.25],
          [14, 8.5],
          [13.5, 13.75],
          [2.5, 13.75],
          [2, 8.5],
        ],
        closed: true,
        radius: 1.75,
      },
      {
        type: "line",
        points: [
          [2, 8.5],
          [5.25, 8.5],
          [6.25, 10.25],
          [9.75, 10.25],
          [10.75, 8.5],
          [14, 8.5],
        ],
        radius: 0.75,
      },
    ],
  },
  {
    name: "search",
    note: "Circle keyline, a handle at 45°",
    shapes: [
      { type: "circle", cx: 7, cy: 7, r: 4.75 },
      {
        type: "line",
        points: [
          [10.5, 10.5],
          [14, 14],
        ],
        part: "handle",
      },
    ],
  },
  {
    name: "home",
    aliases: ["house"],
    note: "Corners rounded through the line's radius",
    shapes: [
      {
        type: "line",
        points: [
          [2.25, 6.25],
          [8, 1.75],
          [13.75, 6.25],
          [13.75, 13.75],
          [2.25, 13.75],
        ],
        closed: true,
        radius: 2,
      },
      {
        type: "line",
        points: [
          [6.25, 13.75],
          [6.25, 10.25],
          [9.75, 10.25],
          [9.75, 13.75],
        ],
        radius: 1,
        part: "door",
      },
    ],
  },
  {
    name: "file",
    note: "Portrait keyline, the fold is one detail",
    shapes: [fileOutline, fileFold],
  },
  {
    name: "file-plus",
    note: "Stacked: the plus cuts 1.5 out of the file, along its centerline",
    shapes: [fileOutline, fileFold, ...badges.plus],
  },
  {
    name: "folder",
    shapes: [folderOutline],
  },
  {
    name: "calendar",
    shapes: calendarShapes,
  },
  {
    name: "trash",
    note: "The lid is its own part, so it can lift on hover",
    shapes: [
      {
        type: "line",
        points: [
          [3.75, 4.25],
          [4.5, 14.25],
          [11.5, 14.25],
          [12.25, 4.25],
        ],
        radius: 2,
      },
      {
        type: "line",
        points: [
          [2.25, 4.25],
          [13.75, 4.25],
        ],
        part: "lid",
      },
      {
        type: "line",
        points: [
          [6, 4.25],
          [6, 2],
          [10, 2],
          [10, 4.25],
        ],
        radius: 1,
        part: "lid",
      },
    ],
  },
  {
    name: "bell",
    shapes: bellShapes,
  },
  {
    name: "user",
    note: "Head floats 1.75 clear of the body",
    shapes: userShapes,
  },
  {
    name: "check",
    shapes: [
      {
        type: "line",
        points: [
          [2.75, 8.5],
          [6.25, 12],
          [13.25, 4],
        ],
      },
    ],
  },
  {
    name: "plus",
    shapes: [
      {
        type: "line",
        points: [
          [8, 2.75],
          [8, 13.25],
        ],
      },
      {
        type: "line",
        points: [
          [2.75, 8],
          [13.25, 8],
        ],
      },
    ],
  },
  {
    name: "close",
    shapes: [
      {
        type: "line",
        points: [
          [3.5, 3.5],
          [12.5, 12.5],
        ],
      },
      {
        type: "line",
        points: [
          [12.5, 3.5],
          [3.5, 12.5],
        ],
      },
    ],
  },
  {
    name: "arrow-right",
    shapes: [
      {
        type: "line",
        points: [
          [2.75, 8],
          [13.25, 8],
        ],
      },
      {
        type: "line",
        points: [
          [9, 3.75],
          [13.25, 8],
          [9, 12.25],
        ],
        part: "head",
      },
    ],
  },
  {
    name: "chevron-down",
    shapes: [
      {
        type: "line",
        points: [
          [4, 6],
          [8, 10],
          [12, 6],
        ],
      },
    ],
  },

  // Batch 1
  { name: "minus", shapes: [line([2.75, 8], [13.25, 8])] },
  { name: "chevron-up", shapes: [line([4, 10], [8, 6], [12, 10])] },
  { name: "chevron-left", shapes: [line([10, 4], [6, 8], [10, 12])] },
  { name: "chevron-right", shapes: [line([6, 4], [10, 8], [6, 12])] },
  { name: "chevron-up-down", shapes: [line([5, 6], [8, 3], [11, 6]), line([5, 10], [8, 13], [11, 10])] },
  {
    name: "arrow-left",
    shapes: [line([13.25, 8], [2.75, 8]), { ...line([7, 3.75], [2.75, 8], [7, 12.25]), part: "head" }],
  },
  {
    name: "arrow-up",
    shapes: [line([8, 13.25], [8, 2.75]), { ...line([3.75, 7], [8, 2.75], [12.25, 7]), part: "head" }],
  },
  {
    name: "arrow-down",
    shapes: [line([8, 2.75], [8, 13.25]), { ...line([3.75, 9], [8, 13.25], [12.25, 9]), part: "head" }],
  },
  {
    name: "arrow-up-right",
    shapes: [line([3.75, 12.25], [12.25, 3.75]), { ...line([5.5, 3.75], [12.25, 3.75], [12.25, 10.5]), part: "head" }],
  },
  {
    name: "external-link",
    aliases: ["square-arrow-up-right-exit"],
    note: "An open box, the arrow leaves through the gap",
    shapes: [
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
      { ...line([8, 8], [13.25, 2.75]), part: "arrow" },
      { ...line([9.25, 2.75], [13.25, 2.75], [13.25, 6.75]), part: "arrow" },
    ],
  },
  {
    name: "settings",
    aliases: ["cog"],
    note: "Seven teeth, generated, so the gear stays even",
    shapes: [
      { type: "line", points: gearPoints(8, 8, 7, 6.25, 4.5), closed: true, radius: 0.5, part: "gear" },
      { type: "circle", cx: 8, cy: 8, r: 1.5 },
    ],
  },
  {
    name: "more-horizontal",
    note: "A mark made of dots alone keeps the Ø2 dot",
    shapes: [dot(3, 8), dot(8, 8), dot(13, 8)],
  },
  { name: "more-vertical", shapes: [dot(8, 3), dot(8, 8), dot(8, 13)] },
  { name: "menu", shapes: [line([2.75, 4], [13.25, 4]), line([2.75, 8], [13.25, 8]), line([2.75, 12], [13.25, 12])] },
  {
    name: "copy",
    note: "The back sheet ends on the front's edges",
    shapes: [
      { type: "rect", x: 5.25, y: 5.25, w: 9, h: 9, r: 2 },
      {
        type: "line",
        points: [
          [5.25, 10.75],
          [1.75, 10.75],
          [1.75, 1.75],
          [10.75, 1.75],
          [10.75, 5.25],
        ],
        radius: 2,
      },
    ],
  },
  {
    name: "pencil",
    shapes: [
      {
        type: "line",
        points: [
          [3.25, 10.25],
          [10.5, 3],
          [13, 5.5],
          [5.75, 12.75],
          [3, 13],
        ],
        closed: true,
        radius: 1,
        // The nib is a tip: sharp, the round join is enough
        radii: [undefined, undefined, undefined, undefined, 0],
      },
      line([9, 4.5], [11.5, 7]),
    ],
  },
  {
    name: "users",
    note: "user twice, the second shifted right behind the first and cut by it",
    shapes: usersOutline,
  },
  {
    name: "mail",
    shapes: [
      { type: "rect", x: 1.75, y: 3.25, w: 12.5, h: 9.5, r: 2.5 },
      {
        type: "line",
        points: [
          [2.75, 5],
          [8, 8.75],
          [13.25, 5],
        ],
        radius: 1,
        part: "flap",
      },
    ],
  },
  {
    name: "lock",
    shapes: lockShapes,
  },
  {
    name: "eye",
    shapes: eyeShapes,
  },
  {
    name: "eye-off",
    shapes: [...eyeShapes, slash],
  },
  {
    name: "link",
    shapes: linkShapes,
  },
  {
    name: "globe",
    shapes: [
      { type: "circle", cx: 8, cy: 8, r: 6.25 },
      {
        type: "path",
        d: "M8 1.75 C6 3.5 5.25 5.75 5.25 8 C5.25 10.25 6 12.5 8 14.25 C10 12.5 10.75 10.25 10.75 8 C10.75 5.75 10 3.5 8 1.75 Z",
      },
      line([1.75, 8], [14.25, 8]),
    ],
  },
  {
    name: "clock",
    shapes: [
      ring,
      {
        type: "line",
        points: [
          [8, 4.75],
          [8, 8],
          [10.5, 9.5],
        ],
        radius: 0.5,
        part: "hands",
      },
    ],
  },
  {
    name: "info",
    note: "Punctuation dots are filled circles Ø2, like the menu dots",
    shapes: [{ type: "circle", cx: 8, cy: 8, r: 6.25 }, ...infoMark(4.75)],
  },
  {
    name: "warning",
    note: "Equilateral, 14.5 wide: points sit past the live area so the rounded corners reach its edges",
    shapes: [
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
      line([8, 5.25], [8, 8]),
      markDot(8, 10.75),
    ],
  },
  {
    name: "sparkles",
    shapes: [
      {
        type: "path",
        d: "M7 2.25 C7.4 5.2 8.8 6.6 11.75 7 C8.8 7.4 7.4 8.8 7 11.75 C6.6 8.8 5.2 7.4 2.25 7 C5.2 6.6 6.6 5.2 7 2.25 Z",
        part: "large",
      },
      {
        type: "path",
        d: "M12.25 10 C12.4 11.05 12.95 11.6 14 11.75 C12.95 11.9 12.4 12.45 12.25 13.5 C12.1 12.45 11.55 11.9 10.5 11.75 C11.55 11.6 12.1 11.05 12.25 10 Z",
        part: "small",
      },
    ],
  },
  // Batch 2
  {
    name: "success",
    shapes: [ring, { ...line([5.25, 8.25], [7.25, 10.25], [10.75, 6]), part: "check" }],
  },
  {
    name: "error",
    shapes: [ring, line([5.75, 5.75], [10.25, 10.25]), line([10.25, 5.75], [5.75, 10.25])],
  },
  {
    name: "help",
    note: "Punctuation keeps 0.75 clear to its dot, like info",
    shapes: [ring, ...questionMark(4.75)],
  },
  {
    name: "sun",
    note: "Rays keep 0.75 clear of the disc, like punctuation",
    shapes: [
      { type: "circle", cx: 8, cy: 8, r: 2.5, part: "disc" },
      { ...line([12.75, 8.0], [14.25, 8.0]), part: "rays" },
      { ...line([11.359, 11.359], [12.419, 12.419]), part: "rays" },
      { ...line([8.0, 12.75], [8.0, 14.25]), part: "rays" },
      { ...line([4.641, 11.359], [3.581, 12.419]), part: "rays" },
      { ...line([3.25, 8.0], [1.75, 8.0]), part: "rays" },
      { ...line([4.641, 4.641], [3.581, 3.581]), part: "rays" },
      { ...line([8.0, 3.25], [8.0, 1.75]), part: "rays" },
      { ...line([11.359, 4.641], [12.419, 3.581]), part: "rays" },
    ],
  },
  {
    name: "moon",
    note: "A deep bite out of the disc, so the crescent stays thin and pointed",
    shapes: [{ type: "path", d: "M6.26 2 A6.25 6.25 0 1 0 14 9.74 A5.5 5.5 0 0 1 6.26 2 Z" }],
  },
  {
    name: "monitor",
    shapes: [
      { type: "rect", x: 1.75, y: 2.25, w: 12.5, h: 9, r: 2 },
      line([8, 11.25], [8, 13.75]),
      line([5.25, 13.75], [10.75, 13.75]),
    ],
  },
  {
    name: "bolt",
    shapes: [{ type: "path", d: "M9 1.75 L3.25 9.25 H8 L7 14.25 L12.75 6.75 H8 Z" }],
  },
  {
    name: "star",
    note: "Generated, so the five points stay even; sharp tips, so the outer radius stops short of the keyline",
    shapes: [
      { type: "line", points: starPoints(8, 8.5, 5, 6.5, 2.9), closed: true, radius: 0.75, radii: starTips(5, 0.75) },
    ],
  },
  {
    name: "key",
    note: "The shaft turns into the last tooth at its end, a shorter tooth sits before it",
    shapes: nudge(
      [
        { type: "circle", cx: 5, cy: 11, r: 2.75 },
        { ...line([6.95, 9.05], [12.5, 3.5], [14.25, 5.25]), radius: 0.5 },
        { ...line([10.25, 5.75], [11.5, 7]), part: "tooth" },
      ],
      -0.25,
      -0.75,
    ),
  },
  {
    name: "refresh",
    aliases: ["rotate-cw"],
    shapes: refreshArrow,
  },
  {
    name: "download",
    aliases: ["square-arrow-down-enter"],
    shapes: [
      {
        type: "line",
        points: [
          [2.75, 10.25],
          [2.75, 13.25],
          [13.25, 13.25],
          [13.25, 10.25],
        ],
        radius: 1.5,
      },
      { ...line([8, 2.75], [8, 9.75]), part: "arrow" },
      { ...line([4.75, 6.5], [8, 9.75], [11.25, 6.5]), part: "arrow" },
    ],
  },
  {
    name: "upload",
    aliases: ["square-arrow-up-exit"],
    shapes: [
      {
        type: "line",
        points: [
          [2.75, 10.25],
          [2.75, 13.25],
          [13.25, 13.25],
          [13.25, 10.25],
        ],
        radius: 1.5,
      },
      { ...line([8, 9.75], [8, 2.75]), part: "arrow" },
      { ...line([4.75, 6], [8, 2.75], [11.25, 6]), part: "arrow" },
    ],
  },
  {
    name: "logout",
    aliases: ["square-arrow-right-exit"],
    shapes: [
      {
        type: "line",
        points: [
          [6.25, 2.75],
          [2.75, 2.75],
          [2.75, 13.25],
          [6.25, 13.25],
        ],
        radius: 2,
      },
      { ...line([6.75, 8], [13.25, 8]), part: "arrow" },
      { ...line([10.25, 5], [13.25, 8], [10.25, 11]), part: "arrow" },
    ],
  },
  {
    name: "archive",
    shapes: [
      { type: "rect", x: 1.75, y: 2.25, w: 12.5, h: 3.5, r: 1, part: "lid" },
      {
        type: "line",
        points: [
          [2.75, 5.75],
          [2.75, 13.75],
          [13.25, 13.75],
          [13.25, 5.75],
        ],
        radius: 2,
      },
      line([6.5, 8.75], [9.5, 8.75]),
    ],
  },
  {
    name: "list",
    shapes: [
      markDot(3, 4),
      markDot(3, 8),
      markDot(3, 12),
      line([6.25, 4], [13.25, 4]),
      line([6.25, 8], [13.25, 8]),
      line([6.25, 12], [13.25, 12]),
    ],
  },
  {
    name: "grid",
    note: "Four tiles, 1.5 clear between them",
    shapes: [
      { type: "rect", x: 1.75, y: 1.75, w: 4.75, h: 4.75, r: 1.5 },
      { type: "rect", x: 9.5, y: 1.75, w: 4.75, h: 4.75, r: 1.5 },
      { type: "rect", x: 1.75, y: 9.5, w: 4.75, h: 4.75, r: 1.5 },
      { type: "rect", x: 9.5, y: 9.5, w: 4.75, h: 4.75, r: 1.5 },
    ],
  },
  {
    name: "table",
    shapes: [
      { type: "rect", x: 1.75, y: 2.75, w: 12.5, h: 10.5, r: 2.5 },
      line([1.75, 6.5], [14.25, 6.5]),
      line([6.25, 6.5], [6.25, 13.25]),
    ],
  },
  {
    name: "layers",
    shapes: [
      {
        type: "line",
        points: [
          [8, 3],
          [14.5, 6.5],
          [8, 10],
          [1.5, 6.5],
        ],
        closed: true,
        radius: 1,
        part: "top",
      },
      {
        type: "line",
        points: [
          [2.5, 10.25],
          [8, 13.25],
          [13.5, 10.25],
        ],
        radius: 1,
        part: "bottom",
      },
    ],
  },
  {
    name: "code",
    shapes: [line([5.25, 4.5], [1.75, 8], [5.25, 11.5]), line([10.75, 4.5], [14.25, 8], [10.75, 11.5])],
  },
  {
    name: "terminal",
    shapes: [
      { type: "rect", x: 1.75, y: 2.75, w: 12.5, h: 10.5, r: 2.5 },
      line([4.75, 6], [7, 8.25], [4.75, 10.5]),
      { ...line([8.75, 10.5], [11.25, 10.5]), part: "cursor" },
    ],
  },
  {
    name: "image",
    note: "The mountain stops short of the frame, so its caps stay inside the frame's stroke",
    shapes: [
      { type: "rect", x: 1.75, y: 2.75, w: 12.5, h: 10.5, r: 2.5 },
      { type: "circle", cx: 10.5, cy: 6.25, r: 1.25, part: "sun" },
      {
        type: "line",
        points: [
          [2.25, 10],
          [5, 7.5],
          [10, 12.75],
        ],
        radius: 0.75,
      },
    ],
  },
  {
    name: "send",
    note: "A soft notch at the tail, the fold line runs from it part of the way to the tip",
    shapes: [
      {
        type: "line",
        points: [
          [13.25, 2.75],
          [9.25, 14.75],
          [6.5, 9.5],
          [1.25, 6.75],
        ],
        closed: true,
        radius: 1.25,
        radii: [1, 1.25, 0.25, 1.25],
      },
      line([6.5, 9.5], [9.25, 6.75]),
    ],
  },
  {
    name: "play",
    shapes: [
      {
        type: "line",
        points: [
          [4.5, 2.75],
          [13, 8],
          [4.5, 13.25],
        ],
        closed: true,
        radius: 1.5,
      },
    ],
  },
  {
    name: "stop",
    note: "Smaller than play's box, since a square fills more of it than a triangle",
    shapes: [{ type: "rect", x: 3.75, y: 3.75, w: 8.5, h: 8.5, r: 2 }],
  },
  {
    name: "file-text",
    shapes: [fileOutline, fileFold, line([5.25, 8.5], [10.75, 8.5]), line([5.25, 11.5], [8.75, 11.5])],
  },
  {
    name: "user-plus",
    note: "Stacked like file-plus: the plus sits in the bottom-right corner and cuts the shoulder's end",
    shapes: [...userShapes, ...badges.plus],
  },
  // Batch 3
  {
    name: "filter",
    aliases: ["list-filter"],
    shapes: [line([2.75, 4.5], [13.25, 4.5]), line([4.75, 8], [11.25, 8]), line([6.75, 11.5], [9.25, 11.5])],
  },
  {
    name: "sliders",
    note: "Two tracks, so it breathes; knobs sit on their track, which meets the knob instead of being cut",
    shapes: [
      line([2.25, 5], [8, 5]),
      { type: "circle", cx: 10, cy: 5, r: 2, part: "knob" },
      line([12, 5], [13.75, 5]),
      line([2.25, 11], [4, 11]),
      { type: "circle", cx: 6, cy: 11, r: 2, part: "knob" },
      line([8, 11], [13.75, 11]),
    ],
  },
  {
    name: "clipboard",
    shapes: clipboardShapes,
  },
  {
    name: "square-pen",
    shapes: [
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
      {
        type: "line",
        points: [
          [6.5, 9.5],
          [6.75, 7.25],
          [11.75, 2.25],
          [13.75, 4.25],
          [8.75, 9.25],
        ],
        closed: true,
        radius: 0.5,
        part: "pencil",
      },
    ],
  },
  {
    name: "building",
    shapes: [
      { type: "rect", x: 3.25, y: 1.75, w: 9.5, h: 12.5, r: 2 },
      markDot(6.25, 5),
      markDot(9.75, 5),
      markDot(6.25, 8.25),
      markDot(9.75, 8.25),
      {
        type: "line",
        points: [
          [7, 14.25],
          [7, 11.5],
          [9, 11.5],
          [9, 14.25],
        ],
        radius: 0.75,
      },
    ],
  },
  {
    name: "chat",
    note: "The tail's corners are tight, the bubble's are container corners",
    shapes: chatShapes,
  },
  {
    name: "credit-card",
    shapes: [
      { type: "rect", x: 1.75, y: 3.25, w: 12.5, h: 9.5, r: 2 },
      line([1.75, 6.5], [14.25, 6.5]),
      line([4.75, 9.75], [6.75, 9.75]),
    ],
  },
  {
    name: "database",
    shapes: [
      { type: "path", d: "M2.5 4 A5.5 2 0 1 0 13.5 4 A5.5 2 0 1 0 2.5 4 Z" },
      { type: "path", d: "M2.5 4 V12 A5.5 2 0 0 0 13.5 12 V4" },
      { type: "path", d: "M2.5 8 A5.5 2 0 0 0 13.5 8" },
    ],
  },
  {
    name: "server",
    shapes: [
      { type: "rect", x: 1.75, y: 2, w: 12.5, h: 4.5, r: 1.5 },
      { type: "rect", x: 1.75, y: 9.5, w: 12.5, h: 4.5, r: 1.5 },
      markDot(4.75, 4.25),
      markDot(4.75, 11.75),
    ],
  },
  {
    name: "git-branch",
    note: "The branch leaves the trunk in one curve and joins its node flush",
    shapes: [
      gitNode(4.5, 12.25),
      line([4.5, 2.25], [4.5, 10]),
      gitNode(11.5, 5),
      { type: "path", d: "M4.5 9.5 C4.5 6.75 6.25 5 9.25 5", part: "branch" },
    ],
  },
  {
    name: "git-commit",
    shapes: [{ type: "circle", cx: 8, cy: 8, r: 2 }, line([1.75, 8], [5.25, 8]), line([10.75, 8], [14.25, 8])],
  },
  {
    name: "git-merge",
    note: "git-branch upside down: the branch curves back into the trunk",
    shapes: [
      gitNode(4.5, 3.75),
      line([4.5, 6], [4.5, 13.75]),
      gitNode(11.5, 11),
      { type: "path", d: "M4.5 6.5 C4.5 9.25 6.25 11 9.25 11", part: "branch" },
    ],
  },
  {
    name: "heart",
    shapes: [
      {
        type: "path",
        d: "M8 13.75 C8 13.75 1.75 10.25 1.75 5.75 C1.75 3.65 3.4 2.25 5.25 2.25 C6.5 2.25 7.5 2.9 8 3.75 C8.5 2.9 9.5 2.25 10.75 2.25 C12.6 2.25 14.25 3.65 14.25 5.75 C14.25 10.25 8 13.75 8 13.75 Z",
      },
    ],
  },
  {
    name: "bookmark",
    shapes: nudge(
      [
        {
          type: "line",
          points: [
            [3.75, 2.25],
            [12.25, 2.25],
            [12.25, 13.75],
            [8, 11],
            [3.75, 13.75],
          ],
          closed: true,
          radius: 2,
          radii: [undefined, undefined, 0, 0.75, 0],
        },
      ],
      0,
      0.25,
    ),
  },
  {
    name: "tag",
    shapes: nudge(
      [
        {
          type: "line",
          points: [
            [2.25, 2.25],
            [8, 2.25],
            [13.75, 8],
            [8, 13.75],
            [2.25, 8],
          ],
          closed: true,
          // Every corner 1.5, the point too, so it's as round as the corner opposite (the designer's pick)
          radius: 1.5,
        },
        markDot(5.5, 5.5),
      ],
      0.25,
      0.25,
    ),
  },
  {
    name: "hash",
    shapes: [
      line([6.25, 2.25], [5.25, 13.75]),
      line([10.75, 2.25], [9.75, 13.75]),
      line([2.75, 5.75], [13.75, 5.75]),
      line([2.25, 10.25], [13.25, 10.25]),
    ],
  },
  {
    name: "map-pin",
    shapes: [
      { type: "path", d: "M8 14.25 C8 14.25 3 9.75 3 6.75 A5 5 0 0 1 13 6.75 C13 9.75 8 14.25 8 14.25 Z" },
      { type: "circle", cx: 8, cy: 6.75, r: 1.75 },
    ],
  },
  {
    name: "shield",
    shapes: shieldShapes,
  },
  {
    name: "book",
    aliases: ["book-open"],
    shapes: [
      {
        type: "path",
        d: "M8 4 C6.5 2.75 4.5 2.25 1.75 2.25 V12.25 C4.5 12.25 6.5 12.75 8 14 C9.5 12.75 11.5 12.25 14.25 12.25 V2.25 C11.5 2.25 9.5 2.75 8 4 Z",
      },
      line([8, 4], [8, 14]),
    ],
  },
  {
    name: "flag",
    shapes: nudge(
      [
        // The pole ends where the flag starts, so the top corner stays sharp
        line([3.25, 2.75], [3.25, 14.25]),
        {
          type: "line",
          points: [
            [3.25, 2.75],
            [12.75, 2.75],
            [10.5, 6],
            [12.75, 9.25],
            [3.25, 9.25],
          ],
          closed: true,
          radius: 0.75,
          radii: [0, 0, undefined, 0],
          part: "flag",
        },
      ],
      0.25,
      -0.5,
    ),
  },
  {
    name: "cloud",
    note: "The big lobe sits right, where badges go, so a badge only bites its edge",
    shapes: [cloudOutline],
  },
  {
    name: "pause",
    shapes: [
      { type: "rect", x: 4.25, y: 3.75, w: 2.5, h: 8.5, r: 1.25 },
      { type: "rect", x: 9.25, y: 3.75, w: 2.5, h: 8.5, r: 1.25 },
    ],
  },
  {
    name: "grip-vertical",
    shapes: [dot(6, 3.5), dot(10, 3.5), dot(6, 8), dot(10, 8), dot(6, 12.5), dot(10, 12.5)],
  },
  {
    name: "expand",
    shapes: [
      {
        type: "line",
        points: [
          [2.25, 6],
          [2.25, 2.25],
          [6, 2.25],
        ],
        radius: 1,
      },
      {
        type: "line",
        points: [
          [10, 2.25],
          [13.75, 2.25],
          [13.75, 6],
        ],
        radius: 1,
      },
      {
        type: "line",
        points: [
          [13.75, 10],
          [13.75, 13.75],
          [10, 13.75],
        ],
        radius: 1,
      },
      {
        type: "line",
        points: [
          [6, 13.75],
          [2.25, 13.75],
          [2.25, 10],
        ],
        radius: 1,
      },
    ],
  },
  {
    name: "bell-off",
    note: "The slash runs a little high, so it crosses the bell's right wall instead of running along its left one",
    shapes: [...bellShapes, slashAt([2.25, 12.75], [12.75, 2.25])],
  },
  {
    name: "folder-open",
    note: "The front flap is a whole slanted panel from the bottom-left corner; the back's right side ends on its top",
    shapes: [
      {
        type: "line",
        points: [
          [12.25, 6.75],
          [12.25, 4],
          [7.75, 4],
          [6, 2.25],
          [1.75, 2.25],
          [1.75, 13.75],
        ],
        radius: 2,
      },
      {
        type: "line",
        points: [
          [1.75, 13.75],
          [4.5, 6.75],
          [14.75, 6.75],
          [12.25, 13.75],
        ],
        closed: true,
        radius: 1.5,
        radii: [0],
      },
    ],
  },
  // Batch 4: editing and text
  {
    name: "bold",
    shapes: nudge(
      [
        { type: "path", d: "M4.5 2.75 H8.75 A2.625 2.625 0 0 1 8.75 8 H4.5 Z" },
        { type: "path", d: "M4.5 8 H9.75 A2.625 2.625 0 0 1 9.75 13.25 H4.5 Z" },
      ],
      -0.5,
      0,
    ),
  },
  {
    name: "italic",
    shapes: [line([7.5, 2.75], [12.25, 2.75]), line([3.75, 13.25], [8.5, 13.25]), line([9.75, 2.75], [6.25, 13.25])],
  },
  {
    name: "underline",
    shapes: [
      { type: "path", d: "M4.5 2.25 V7.25 A3.5 3.5 0 0 0 11.5 7.25 V2.25" },
      line([3.25, 13.75], [12.75, 13.75]),
    ],
  },
  {
    name: "strikethrough",
    shapes: [
      {
        type: "path",
        d: "M11.25 4.25 C10.8 3.05 9.6 2.25 8 2.25 C6.2 2.25 4.75 3.3 4.75 4.85 C4.75 8 11.25 7.6 11.25 10.95 C11.25 12.6 9.8 13.75 8 13.75 C6.3 13.75 5 12.9 4.6 11.75",
      },
      line([2.25, 8], [13.75, 8]),
    ],
  },
  {
    name: "heading",
    aliases: ["letter-h"],
    shapes: [line([4.25, 2.75], [4.25, 13.25]), line([11.75, 2.75], [11.75, 13.25]), line([4.25, 8], [11.75, 8])],
  },
  {
    name: "type",
    note: "Serifs: the bar's ends drop, the stem stands on a foot",
    shapes: [
      line([3.25, 4.5], [3.25, 2.75], [12.75, 2.75], [12.75, 4.5]),
      line([8, 2.75], [8, 13.25]),
      line([6, 13.25], [10, 13.25]),
    ],
  },
  {
    name: "quote",
    note: "Closing marks with square heads, so they read as quotes rather than the digits 66",
    shapes: [
      {
        type: "line",
        points: [
          [2.75, 3.75],
          [6.75, 3.75],
          [6.75, 7.5],
          [2.75, 7.5],
        ],
        closed: true,
        radius: 1,
      },
      // The tail carries on from the head's right side
      { type: "path", d: "M6.75 6.25 V7.5 C6.75 9.75 5.75 11.5 3.75 12.25" },
      {
        type: "line",
        points: [
          [9.25, 3.75],
          [13.25, 3.75],
          [13.25, 7.5],
          [9.25, 7.5],
        ],
        closed: true,
        radius: 1,
      },
      { type: "path", d: "M13.25 6.25 V7.5 C13.25 9.75 12.25 11.5 10.25 12.25" },
    ],
  },
  {
    name: "undo",
    shapes: [
      { ...line([6.25, 2.25], [2.75, 5.75], [6.25, 9.25]), part: "head" },
      { type: "path", d: "M2.75 5.75 H9.75 A3.75 3.75 0 0 1 9.75 13.25 H7.25" },
    ],
  },
  {
    name: "redo",
    shapes: [
      { ...line([9.75, 2.25], [13.25, 5.75], [9.75, 9.25]), part: "head" },
      { type: "path", d: "M13.25 5.75 H6.25 A3.75 3.75 0 0 0 6.25 13.25 H8.75" },
    ],
  },
  {
    name: "align-left",
    shapes: [
      line([2.75, 3.5], [13.25, 3.5]),
      line([2.75, 6.5], [9.25, 6.5]),
      line([2.75, 9.5], [13.25, 9.5]),
      line([2.75, 12.5], [9.25, 12.5]),
    ],
  },
  {
    name: "align-center",
    aliases: ["text-align-center", "text-align-justify-center"],
    shapes: [
      line([2.75, 3.5], [13.25, 3.5]),
      line([4.75, 6.5], [11.25, 6.5]),
      line([2.75, 9.5], [13.25, 9.5]),
      line([4.75, 12.5], [11.25, 12.5]),
    ],
  },
  {
    name: "align-right",
    aliases: ["text-align-end", "text-align-justify-end"],
    shapes: [
      line([2.75, 3.5], [13.25, 3.5]),
      line([6.75, 6.5], [13.25, 6.5]),
      line([2.75, 9.5], [13.25, 9.5]),
      line([6.75, 12.5], [13.25, 12.5]),
    ],
  },
  {
    name: "paperclip",
    shapes: [
      {
        type: "path",
        // Two loops instead of three, so the legs keep 1.5 clear
        d: "M13.63 7.12 L7.62 13.13 A3 3 0 0 1 3.37 8.88 L9.74 2.52 A1.5 1.5 0 0 1 11.86 4.64 L7.26 9.24",
      },
    ],
  },
  {
    name: "at-sign",
    shapes: [
      { type: "circle", cx: 8, cy: 8, r: 2.5 },
      { type: "path", d: "M10.5 5.5 V9 A1.875 1.875 0 0 0 14.25 9 V8 A6.25 6.25 0 1 0 11.75 13" },
    ],
  },
  {
    name: "link-off",
    note: "The link lies along ⟋, so it takes slashAcross (⟍). Drawn where slashAcross's side cut puts it: the top half keeps the standard 1.5 gap, the bottom half runs on and joins the slash",
    shapes: [
      { type: "path", d: "M7.42 4.58 L8.25 3.75 A2.83 2.83 0 0 1 12.25 7.75 L11.42 8.58" },
      { type: "path", d: "M9.47 10.53 L7.75 12.25 A2.83 2.83 0 0 1 3.75 8.25 L5.47 6.53" },
      {
        ...slashAcross,
        points: [
          [2.22, 3.28],
          [12.72, 13.78],
        ],
        cut: undefined,
      },
    ],
  },
  {
    name: "sort",
    aliases: ["arrow-down-up", "arrow-up-down"],
    shapes: [
      line([5, 13.25], [5, 2.75]),
      { ...line([2.25, 5.5], [5, 2.75], [7.75, 5.5]), part: "up" },
      line([11, 2.75], [11, 13.25]),
      { ...line([8.25, 10.5], [11, 13.25], [13.75, 10.5]), part: "down" },
    ],
  },
  {
    name: "zoom-in",
    shapes: [
      { type: "circle", cx: 7, cy: 7, r: 4.75 },
      { ...line([10.5, 10.5], [14, 14]), part: "handle" },
      line([5.25, 7], [8.75, 7]),
      line([7, 5.25], [7, 8.75]),
    ],
  },
  {
    name: "zoom-out",
    shapes: [
      { type: "circle", cx: 7, cy: 7, r: 4.75 },
      { ...line([10.5, 10.5], [14, 14]), part: "handle" },
      line([5.25, 7], [8.75, 7]),
    ],
  },
  // Batch 5: media and communication
  {
    name: "phone",
    note: "The shared handset from kit.ts, built like the classic handset",
    shapes: [phoneHandset],
  },
  {
    name: "video",
    shapes: videoShapes,
  },
  {
    name: "mic",
    shapes: mic,
  },
  {
    name: "mic-off",
    shapes: [...mic, { ...line([2.75, 13.25], [13.25, 2.75]), part: "slash", cut: "left" }],
  },
  {
    name: "camera",
    shapes: [
      {
        type: "line",
        points: [
          [1.75, 4.75],
          [4.5, 4.75],
          [5.75, 2.75],
          [10.25, 2.75],
          [11.5, 4.75],
          [14.25, 4.75],
          [14.25, 13.25],
          [1.75, 13.25],
        ],
        closed: true,
        radius: 2,
        radii: [undefined, 0.75, 0.75, 0.75, 0.75],
      },
      // Centered in the body below the bump, the same gap above and below
      { type: "circle", cx: 8, cy: 9, r: 2, part: "lens" },
    ],
  },
  {
    name: "music",
    shapes: [
      { type: "circle", cx: 4.5, cy: 12, r: 2 },
      { type: "circle", cx: 12, cy: 10.5, r: 2 },
      {
        type: "line",
        points: [
          [6.5, 12],
          [6.5, 3.75],
          [14, 2.25],
          [14, 10.5],
        ],
        radius: 0.75,
      },
    ],
  },
  {
    name: "volume",
    note: "The wave is a circular arc around the speaker's mouth",
    shapes: [speaker, { type: "path", d: "M12 4.75 A4.6 4.6 0 0 1 12 11.25", part: "wave" }],
  },
  {
    name: "volume-off",
    note: "The speaker stays where volume has it",
    shapes: [speaker, line([11.75, 6.75], [14.25, 9.25]), line([14.25, 6.75], [11.75, 9.25])],
  },
  {
    name: "play-circle",
    shapes: [
      ring,
      {
        type: "line",
        points: [
          [6.5, 5.25],
          [11, 8],
          [6.5, 10.75],
        ],
        closed: true,
        radius: radiusFor(5.5, 0.2),
        solid: true,
      },
    ],
  },
  {
    name: "share",
    shapes: [
      { type: "circle", cx: 11.75, cy: 3.75, r: 1.75 },
      { type: "circle", cx: 4.25, cy: 8, r: 1.75 },
      { type: "circle", cx: 11.75, cy: 12.25, r: 1.75 },
      line([5.8, 7.1], [10.2, 4.65]),
      line([5.8, 8.9], [10.2, 11.35]),
    ],
  },
  {
    name: "share-up",
    shapes: [
      {
        type: "line",
        points: [
          [5.5, 7.75],
          [2.75, 7.75],
          [2.75, 14.25],
          [13.25, 14.25],
          [13.25, 7.75],
          [10.5, 7.75],
        ],
        radius: 2,
      },
      { ...line([8, 10.25], [8, 1.75]), part: "arrow" },
      { ...line([5, 4.75], [8, 1.75], [11, 4.75]), part: "arrow" },
    ],
  },
  {
    name: "headphones",
    note: "A wide band that runs straight down into the cups' outer walls; big rounded cups fill the lower half, inner edges straight",
    shapes: [
      { type: "path", d: "M1.75 8.25 A6.25 6.25 0 0 1 14.25 8.25", part: "band" },
      {
        ...line([1.75, 8.25], [5.75, 8.25], [5.75, 14.25], [1.75, 14.25]),
        closed: true,
        radii: [0, 2, 1, 2.5],
        part: "cup",
      },
      {
        ...line([10.25, 8.25], [14.25, 8.25], [14.25, 14.25], [10.25, 14.25]),
        closed: true,
        radii: [2, 0, 2.5, 1],
        part: "cup",
      },
    ],
  },
  {
    name: "wifi",
    aliases: ["wifi-high"],
    shapes: wifiShapes,
  },
  // Batch 6: data, devices and things
  {
    name: "chart-bar",
    shapes: [line([3.75, 13.25], [3.75, 9]), line([8, 13.25], [8, 2.75]), line([12.25, 13.25], [12.25, 6.5])],
  },
  {
    name: "chart-line",
    shapes: [
      {
        type: "line",
        points: [
          [2.25, 2.25],
          [2.25, 13.75],
          [13.75, 13.75],
        ],
        radius: 1.5,
      },
      {
        type: "line",
        points: [
          [5.25, 10.75],
          [8, 7.5],
          [10.25, 9.5],
          [13.25, 5.25],
        ],
        radius: 0.75,
        part: "line",
      },
    ],
  },
  {
    name: "chart-pie",
    shapes: [ring, { type: "path", d: "M8 1.75 V8 L13.4 11.1", part: "slice" }],
  },
  {
    name: "trending-up",
    shapes: nudge(
      [
        {
          type: "line",
          points: [
            [1.75, 11.75],
            [6, 7.5],
            [9, 10.5],
            [14.25, 5.25],
          ],
          radius: 0.75,
        },
        { ...line([10.25, 5.25], [14.25, 5.25], [14.25, 9.25]), part: "head" },
      ],
      0,
      -0.5,
    ),
  },
  {
    name: "trending-down",
    shapes: nudge(
      [
        {
          type: "line",
          points: [
            [1.75, 4.25],
            [6, 8.5],
            [9, 5.5],
            [14.25, 10.75],
          ],
          radius: 0.75,
        },
        { ...line([10.25, 10.75], [14.25, 10.75], [14.25, 6.75]), part: "head" },
      ],
      0,
      0.5,
    ),
  },
  {
    name: "cpu",
    shapes: [
      { type: "rect", x: 3.75, y: 3.75, w: 8.5, h: 8.5, r: 2 },
      { type: "rect", x: 6.75, y: 6.75, w: 2.5, h: 2.5, r: 0.5 },
      line([6.5, 1.75], [6.5, 3.75]),
      line([9.5, 1.75], [9.5, 3.75]),
      line([6.5, 12.25], [6.5, 14.25]),
      line([9.5, 12.25], [9.5, 14.25]),
      line([1.75, 6.5], [3.75, 6.5]),
      line([1.75, 9.5], [3.75, 9.5]),
      line([12.25, 6.5], [14.25, 6.5]),
      line([12.25, 9.5], [14.25, 9.5]),
    ],
  },
  {
    name: "plug",
    shapes: [
      line([5.75, 1.75], [5.75, 4.75]),
      line([10.25, 1.75], [10.25, 4.75]),
      { type: "path", d: "M3.75 4.75 H12.25 V7.5 A4.25 4.25 0 0 1 3.75 7.5 Z" },
      line([8, 11.75], [8, 14.25]),
    ],
  },
  {
    name: "network",
    aliases: ["diagram-flow-vertical"],
    shapes: [
      { type: "rect", x: 5.75, y: 1.75, w: 4.5, h: 3.5, r: 1 },
      { type: "rect", x: 1.75, y: 10.75, w: 4.5, h: 3.5, r: 1 },
      { type: "rect", x: 9.75, y: 10.75, w: 4.5, h: 3.5, r: 1 },
      line([8, 5.25], [8, 8]),
      {
        type: "line",
        points: [
          [4, 10.75],
          [4, 8],
          [12, 8],
          [12, 10.75],
        ],
        radius: 1,
      },
    ],
  },
  {
    name: "history",
    aliases: ["rotate-ccw-clock"],
    shapes: [
      // refresh's arrow, mirrored, so the rotate family shares one circle
      { type: "path", d: "M2.52 8.5 A5.5 5.5 0 1 0 8 2.5 C6.45 2.5 4.95 3.15 3.85 4.2 L2.5 5.5", part: "arrow" },
      { ...line([2.5, 2.25], [2.5, 5.5], [5.75, 5.5]), part: "arrow" },
      {
        type: "line",
        points: [
          [8, 5],
          [8, 8],
          [10.25, 9.25],
        ],
        radius: 0.5,
        part: "hands",
      },
    ],
  },
  {
    name: "receipt",
    shapes: [
      {
        type: "line",
        points: [
          [3.5, 1.75],
          [12.5, 1.75],
          [12.5, 14.25],
          [10.25, 12.75],
          [8, 14.25],
          [5.75, 12.75],
          [3.5, 14.25],
        ],
        closed: true,
        // Two wide teeth instead of many small ones, so the torn edge reads at 16px
        radius: 0.5,
        radii: [2, 2],
      },
      line([5.75, 5.25], [10.25, 5.25]),
      line([5.75, 8.5], [8.75, 8.5]),
    ],
  },
  {
    name: "banknote",
    note: "A single wide note: a coin mark in the middle and a dot either side",
    shapes: [
      { type: "rect", x: 1.75, y: 3.75, w: 12.5, h: 8.5, r: 2 },
      { type: "circle", cx: 8, cy: 8, r: 1.25 },
      markDot(4.25, 8),
      markDot(11.75, 8),
    ],
  },
  {
    name: "percent",
    shapes: [
      line([12.75, 3.25], [3.25, 12.75]),
      { type: "circle", cx: 4.5, cy: 4.5, r: 1.75 },
      { type: "circle", cx: 11.5, cy: 11.5, r: 1.75 },
    ],
  },
  {
    name: "calculator",
    shapes: [
      { type: "rect", x: 2.75, y: 1.75, w: 10.5, h: 12.5, r: 2.5 },
      line([6, 4.75], [10, 4.75]),
      markDot(6.25, 8),
      markDot(9.75, 8),
      markDot(6.25, 11.25),
      markDot(9.75, 11.25),
    ],
  },
  {
    name: "smartphone",
    shapes: [{ type: "rect", x: 4, y: 1.75, w: 8, h: 12.5, r: 2.5 }, markDot(8, 11.5)],
  },
  {
    name: "laptop",
    note: "The screen stands on a deck that flares out below it, sharing its bottom edge",
    shapes: [
      {
        type: "line",
        points: [
          [3.25, 10.25],
          [3.25, 2.75],
          [12.75, 2.75],
          [12.75, 10.25],
        ],
        radius: 1.5,
      },
      {
        type: "line",
        points: [
          [3.25, 10.25],
          [12.75, 10.25],
          [14.25, 13.25],
          [1.75, 13.25],
        ],
        closed: true,
        radius: 0.75,
      },
    ],
  },
  {
    name: "keyboard",
    note: "Two rows of four keys and a space bar, 0.75 clear between rows, so it reads as a keyboard and not a face",
    shapes: [
      { type: "rect", x: 1.75, y: 3.75, w: 12.5, h: 8.5, r: 2 },
      ...[6, 8].flatMap((y) => [4.5, 6.75, 9.25, 11.5].map((x) => markDot(x, y))),
      line([5.75, 10], [10.25, 10]),
    ],
  },
  {
    name: "box",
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
      {
        type: "line",
        points: [
          [2.25, 4.75],
          [8, 7.75],
          [13.75, 4.75],
        ],
        radius: 0.5,
      },
      line([8, 7.75], [8, 14.25]),
    ],
  },
  {
    name: "shopping-bag",
    shapes: [
      {
        type: "line",
        points: [
          [3, 4.75],
          [13, 4.75],
          [13.75, 14.25],
          [2.25, 14.25],
        ],
        closed: true,
        radius: 1.5,
      },
      { type: "path", d: "M5.5 4.75 V4.25 A2.5 2.5 0 0 1 10.5 4.25 V4.75" },
    ],
  },
  {
    name: "map",
    shapes: [
      {
        type: "line",
        points: [
          [1.75, 3.75],
          [5.75, 2.25],
          [10.25, 3.75],
          [14.25, 2.25],
          [14.25, 12.25],
          [10.25, 13.75],
          [5.75, 12.25],
          [1.75, 13.75],
        ],
        closed: true,
        radius: 1,
      },
      line([5.75, 2.25], [5.75, 12.25]),
      line([10.25, 3.75], [10.25, 13.75]),
    ],
  },
  {
    name: "droplet",
    shapes: [
      { type: "path", d: "M8 1.75 C8 1.75 3.25 6.75 3.25 9.5 A4.75 4.75 0 0 0 12.75 9.5 C12.75 6.75 8 1.75 8 1.75 Z" },
    ],
  },
  {
    name: "lightbulb",
    shapes: [
      {
        type: "path",
        d: "M5.75 11.25 C5.75 10 4 8.75 4 6.25 A4 4 0 0 1 12 6.25 C12 8.75 10.25 10 10.25 11.25 Z",
      },
      line([6.25, 14.25], [9.75, 14.25]),
    ],
  },
  {
    name: "pin",
    note: "A pushpin tilted 45°: cap, waist, flared collar and needle",
    shapes: [
      {
        type: "path",
        d: "M10 3.5 L12.5 6 L9.75 8.75 C8.75 9.75 10.25 11.75 9 13 L3 7 C4.25 5.75 6.25 7.25 7.25 6.25 Z",
      },
      line([9.25, 2.75], [13.25, 6.75]),
      line([6, 10], [2.75, 13.25]),
    ],
  },
  {
    name: "pin-straight",
    note: "The pin upright: cap bar, waist, curved collar and needle",
    shapes: [
      {
        type: "path",
        d: "M6.25 2 H9.75 V5.75 C9.75 7.25 12.25 7.75 12.25 9.5 H3.75 C3.75 7.75 6.25 7.25 6.25 5.75 Z",
      },
      line([5, 2], [11, 2]),
      line([8, 9.5], [8, 14]),
    ],
  },
  {
    name: "gift",
    shapes: nudge(
      [
        { type: "rect", x: 1.75, y: 4.75, w: 12.5, h: 3, r: 1 },
        // The body hangs from the lid's bottom edge instead of being a second box
        { type: "path", d: "M2.75 7.75 V12.75 A1.5 1.5 0 0 0 4.25 14.25 H11.75 A1.5 1.5 0 0 0 13.25 12.75 V7.75" },
        line([8, 4.75], [8, 14.25]),
        { type: "path", d: "M8 4.75 C6.5 2.25 3.75 2.5 4.5 4.75", part: "bow" },
        { type: "path", d: "M8 4.75 C9.5 2.25 12.25 2.5 11.5 4.75", part: "bow" },
      ],
      0,
      -0.5,
    ),
  },
  {
    name: "smile",
    shapes: [
      ring,
      markDot(5.75, 6.5),
      markDot(10.25, 6.5),
      { type: "path", d: "M5.25 9.75 C6.6 11.6 9.4 11.6 10.75 9.75" },
    ],
  },
  {
    name: "thumbs-up",
    shapes: [
      {
        type: "path",
        d: "M5.25 6.75 L7.75 1.75 C8.85 1.75 9.75 2.65 9.75 3.75 V5.75 H12.6 A1.65 1.65 0 0 1 14.2 7.8 L13.15 12.4 A2 2 0 0 1 11.2 13.95 H5.25 Z",
      },
      { type: "rect", x: 1.75, y: 6.75, w: 3.5, h: 7.25, r: 1 },
    ],
  },
  {
    name: "bot",
    shapes: [
      { type: "rect", x: 2.25, y: 5.25, w: 11.5, h: 8.75, r: 2.5 },
      line([8, 5.25], [8, 3]),
      markDot(8, 2.25),
      markDot(5.75, 9.5),
      markDot(10.25, 9.5),
    ],
  },
  {
    name: "lock-open",
    shapes: [
      lockShapes[0]!,
      { type: "path", d: "M5.25 6.75 V4.75 A2.75 2.75 0 0 1 10.6 3.85", part: "shackle" },
      lockShapes[2]!,
    ],
  },
  {
    name: "collapse",
    shapes: [
      {
        type: "line",
        points: [
          [2.25, 6],
          [6, 6],
          [6, 2.25],
        ],
        radius: 1,
      },
      {
        type: "line",
        points: [
          [10, 2.25],
          [10, 6],
          [13.75, 6],
        ],
        radius: 1,
      },
      {
        type: "line",
        points: [
          [13.75, 10],
          [10, 10],
          [10, 13.75],
        ],
        radius: 1,
      },
      {
        type: "line",
        points: [
          [6, 13.75],
          [6, 10],
          [2.25, 10],
        ],
        radius: 1,
      },
    ],
  },
  {
    name: "folder-plus",
    note: "Stacked: the plus cuts the folder",
    shapes: [folderOutline, ...badges.plus],
  },
  {
    name: "sidebar-right",
    shapes: [
      { type: "rect", x: 1.75, y: 2.75, w: 12.5, h: 10.5, r: 2.5 },
      { type: "rect", x: 9.5, y: 5, w: 2.5, h: 6, r: 1, fill: true, part: "panel" },
    ],
  },
  {
    name: "panel-bottom",
    shapes: [
      { type: "rect", x: 1.75, y: 2.75, w: 12.5, h: 10.5, r: 2.5 },
      { type: "rect", x: 4, y: 8.5, w: 8, h: 2.5, r: 1, fill: true, part: "panel" },
    ],
  },
  {
    name: "layout",
    shapes: [
      { type: "rect", x: 1.75, y: 2.75, w: 12.5, h: 10.5, r: 2.5 },
      line([1.75, 6.5], [14.25, 6.5]),
      line([6.25, 6.5], [6.25, 13.25]),
      line([6.25, 9.75], [14.25, 9.75]),
    ],
  },
  {
    name: "loader",
    shapes: [{ type: "path", d: "M8 1.75 A6.25 6.25 0 1 1 1.75 8", part: "spinner" }],
  },
  {
    name: "target",
    shapes: [ring, { type: "circle", cx: 8, cy: 8, r: 3.25 }, dot(8, 8)],
  },
  {
    name: "compass",
    shapes: [
      ring,
      {
        type: "line",
        points: [
          [10.75, 5.25],
          [9, 9],
          [5.25, 10.75],
          [7, 7],
        ],
        closed: true,
        radius: 0.5,
        part: "needle",
      },
    ],
  },
  {
    name: "navigation",
    note: "Upright with a shallow notch and soft back corners, so it doesn't read as send; the tip is sharp",
    shapes: [
      {
        type: "line",
        points: [
          [8, 2.75],
          [13.25, 14.5],
          [8, 11.75],
          [2.75, 14.5],
        ],
        closed: true,
        radius: 1,
        radii: [0, 1.25, 1, 1.25],
      },
    ],
  },
  {
    name: "swap",
    aliases: ["arrow-left-right", "arrow-right-left"],
    shapes: [
      line([2.75, 5], [13.25, 5]),
      { ...line([10.25, 2], [13.25, 5], [10.25, 8]), part: "right" },
      line([13.25, 11], [2.75, 11]),
      { ...line([5.75, 8], [2.75, 11], [5.75, 14]), part: "left" },
    ],
  },
  {
    name: "plus-circle",
    shapes: [ring, line([8, 5], [8, 11]), line([5, 8], [11, 8])],
  },
  {
    name: "minus-circle",
    shapes: [ring, line([5, 8], [11, 8])],
  },
  {
    name: "check-square",
    shapes: [
      { type: "rect", x: 1.75, y: 1.75, w: 12.5, h: 12.5, r: 2.5 },
      { ...line([5.25, 8.25], [7.25, 10.25], [10.75, 6]), part: "check" },
    ],
  },
  { name: "circle", shapes: [ring] },
  { name: "square", shapes: [squareOutline] },
  {
    name: "toggle",
    note: "The knob is a fill: it shows the state",
    shapes: [
      { type: "rect", x: 1.75, y: 4, w: 12.5, h: 8, r: 4 },
      { type: "circle", cx: 10.25, cy: 8, r: 1.75, fill: true, part: "knob" },
    ],
  },
  {
    name: "scan",
    aliases: ["scan-line"],
    shapes: [
      {
        type: "line",
        points: [
          [2.25, 6],
          [2.25, 2.25],
          [6, 2.25],
        ],
        radius: 1,
      },
      {
        type: "line",
        points: [
          [10, 2.25],
          [13.75, 2.25],
          [13.75, 6],
        ],
        radius: 1,
      },
      {
        type: "line",
        points: [
          [13.75, 10],
          [13.75, 13.75],
          [10, 13.75],
        ],
        radius: 1,
      },
      {
        type: "line",
        points: [
          [6, 13.75],
          [2.25, 13.75],
          [2.25, 10],
        ],
        radius: 1,
      },
      { ...line([5, 8], [11, 8]), part: "beam" },
    ],
  },
  {
    name: "graduation-cap",
    note: "A flat board in perspective, the cap body under it and a tassel hanging from the board's left side",
    shapes: [
      { ...line([1.75, 6], [8, 3], [14.25, 6], [8, 9]), closed: true, radius: 0.75, part: "board" },
      // The cap's sides and the tassel start on the board's lower edges
      { type: "path", d: "M5.25 7.68 V11 C5.25 12.25 6.5 13 8 13 C9.5 13 10.75 12.25 10.75 11 V7.68" },
      { ...line([3, 6.6], [3, 10.5]), part: "tassel" },
    ],
  },
  {
    name: "clipboard-check",
    shapes: [...clipboardShapes, { ...line([5.5, 9.5], [7.25, 11.25], [10.5, 7.75]), part: "check" }],
  },
  {
    name: "user-check",
    shapes: [...userShapes, ...badges.check],
  },
  {
    name: "user-minus",
    shapes: [...userShapes, ...badges.minus],
  },
  {
    name: "id-card",
    shapes: [
      { type: "rect", x: 1.75, y: 2.75, w: 12.5, h: 10.5, r: 2.5 },
      // A portrait whose shoulders rise from the card's bottom edge, like a photo
      { type: "circle", cx: 6.25, cy: 6.75, r: 1.5 },
      { type: "path", d: "M4.25 13.25 V12.5 A2 2 0 0 1 8.25 12.5 V13.25" },
      line([10.25, 6.5], [11.75, 6.5]),
      line([10.25, 9.5], [11.75, 9.5]),
    ],
  },
  {
    name: "login",
    aliases: ["square-arrow-right-enter"],
    shapes: [
      {
        type: "line",
        points: [
          [9.75, 2.75],
          [13.25, 2.75],
          [13.25, 13.25],
          [9.75, 13.25],
        ],
        radius: 2,
      },
      { ...line([2.75, 8], [9.25, 8]), part: "arrow" },
      { ...line([6.25, 5], [9.25, 8], [6.25, 11]), part: "arrow" },
    ],
  },
  // Batch 7
  { name: "chevrons-right", shapes: [line([3.75, 4], [7.75, 8], [3.75, 12]), line([8.75, 4], [12.75, 8], [8.75, 12])] },
  { name: "chevrons-left", shapes: [line([12.25, 4], [8.25, 8], [12.25, 12]), line([7.25, 4], [3.25, 8], [7.25, 12])] },
  {
    name: "chevrons-up",
    shapes: [line([4, 12.25], [8, 8.25], [12, 12.25]), line([4, 7.25], [8, 3.25], [12, 7.25])],
  },
  {
    name: "chevrons-down",
    shapes: [line([4, 3.75], [8, 7.75], [12, 3.75]), line([4, 8.75], [8, 12.75], [12, 8.75])],
  },
  {
    name: "arrow-down-left",
    shapes: [line([12.25, 3.75], [3.75, 12.25]), { ...line([3.75, 5.5], [3.75, 12.25], [10.5, 12.25]), part: "head" }],
  },
  {
    name: "arrow-down-right",
    shapes: [line([3.75, 3.75], [12.25, 12.25]), { ...line([12.25, 5.5], [12.25, 12.25], [5.5, 12.25]), part: "head" }],
  },
  {
    name: "arrow-up-left",
    shapes: [line([12.25, 12.25], [3.75, 3.75]), { ...line([3.75, 10.5], [3.75, 3.75], [10.5, 3.75]), part: "head" }],
  },
  {
    name: "reply",
    shapes: mirrorX(forwardShapes),
  },
  {
    name: "forward",
    shapes: forwardShapes,
  },
  {
    name: "maximize",
    shapes: [
      line([13.75, 2.25], [9.5, 6.5]),
      { ...line([9.75, 2.25], [13.75, 2.25], [13.75, 6.25]), part: "head" },
      line([2.25, 13.75], [6.5, 9.5]),
      { ...line([6.25, 13.75], [2.25, 13.75], [2.25, 9.75]), part: "head" },
    ],
  },
  {
    name: "minimize",
    shapes: [
      line([9.5, 6.5], [13.75, 2.25]),
      { ...line([9.5, 2.75], [9.5, 6.5], [13.25, 6.5]), part: "head" },
      line([6.5, 9.5], [2.25, 13.75]),
      { ...line([6.5, 13.25], [6.5, 9.5], [2.75, 9.5]), part: "head" },
    ],
  },
  {
    name: "repeat",
    shapes: [
      { type: "path", d: "M2.75 7.5 V6.75 A2.5 2.5 0 0 1 5.25 4.25 H13.25" },
      { ...line([10.75, 1.75], [13.25, 4.25], [10.75, 6.75]), part: "head" },
      { type: "path", d: "M13.25 8.5 V9.25 A2.5 2.5 0 0 1 10.75 11.75 H2.75" },
      { ...line([5.25, 9.25], [2.75, 11.75], [5.25, 14.25]), part: "head" },
    ],
  },
  {
    name: "alert-circle",
    shapes: [ring, ...exclamationMark(4.75)],
  },
  { name: "ban", shapes: [ring, line([3.58, 3.58], [12.42, 12.42])] },
  {
    name: "shield-check",
    shapes: [...shieldShapes, { ...line([5.5, 8], [7.25, 9.75], [10.5, 6.5]), part: "check" }],
  },
  {
    name: "shield-alert",
    aliases: ["shield-exclamation-point"],
    shapes: [...shieldShapes, ...exclamationMark(4.5)],
  },
  {
    name: "user-x",
    shapes: [...userShapes, ...badges.x],
  },
  {
    name: "user-circle",
    shapes: [
      ring,
      { type: "circle", cx: 8, cy: 6.25, r: 1.75 },
      { type: "path", d: "M4.1 12.9 C4.9 11.4 6.35 10.5 8 10.5 C9.65 10.5 11.1 11.4 11.9 12.9" },
    ],
  },
  {
    name: "calendar-check",
    aliases: ["calendar-check-2"],
    shapes: [
      ...calendarShapes,
      // time.ts's corner check, like calendar-check-2
      ...badges.check,
    ],
  },
  {
    name: "calendar-plus",
    aliases: ["calendar-plus-2"],
    shapes: [...calendarShapes, ...badges.plus],
  },
  {
    name: "alarm",
    shapes: [
      { type: "circle", cx: 8, cy: 8.75, r: 5.25 },
      {
        type: "line",
        points: [
          [8, 6.25],
          [8, 8.75],
          [9.75, 10],
        ],
        radius: 0.5,
        part: "hands",
      },
      { ...line([2.25, 3.75], [4, 2]), part: "bell" },
      { ...line([12, 2], [13.75, 3.75]), part: "bell" },
    ],
  },
  {
    name: "hourglass",
    note: "One glass outline; the sand line keeps 0.75 clear of the walls",
    shapes: [
      {
        type: "path",
        d: "M4.25 2.25 H11.75 C11.75 5.5 8.75 6.5 8.75 8 C8.75 9.5 11.75 10.5 11.75 13.75 H4.25 C4.25 10.5 7.25 9.5 7.25 8 C7.25 6.5 4.25 5.5 4.25 2.25 Z",
      },
      { ...line([7, 11.5], [9, 11.5]), part: "sand" },
    ],
  },
  {
    name: "ticket",
    note: "Wide and flat: a notch in the middle of each short side, and a perforation of two dashes marks the stub",
    shapes: [
      {
        type: "path",
        d: "M3.75 3.25 H12.25 A2 2 0 0 1 14.25 5.25 V6.5 A1.5 1.5 0 0 0 14.25 9.5 V10.75 A2 2 0 0 1 12.25 12.75 H3.75 A2 2 0 0 1 1.75 10.75 V9.5 A1.5 1.5 0 0 0 1.75 6.5 V5.25 A2 2 0 0 1 3.75 3.25 Z",
      },
      { ...line([10.25, 5.5], [10.25, 6.75]), part: "tear" },
      { ...line([10.25, 9.25], [10.25, 10.5]), part: "tear" },
    ],
  },
  {
    name: "wallet",
    note: "The back cover slants up behind the body for depth",
    shapes: [
      { type: "rect", x: 1.75, y: 4.75, w: 12.5, h: 9, r: 2 },
      { type: "path", d: "M3.75 4.75 L10.5 2.5 A1 1 0 0 1 11.75 3.5 V4.75" },
      { type: "path", d: "M14.25 7.75 H11.5 A1.25 1.25 0 0 0 11.5 10.25 H14.25" },
    ],
  },
  {
    name: "shopping-cart",
    shapes: nudge(
      [
        {
          type: "line",
          points: [
            [1.75, 2.25],
            [3.5, 2.25],
            [5.25, 10.25],
            [12.25, 10.25],
            [13.75, 4.75],
            [4.25, 4.75],
          ],
          radius: 0.75,
        },
        dot(6, 13.25),
        dot(11.5, 13.25),
      ],
      0.25,
      0.25,
    ),
  },
  { name: "git-pull-request", shapes: [...prSource, ...prTarget] },
  {
    name: "git-fork",
    shapes: [
      gitNode(4.5, 3.75),
      gitNode(11.5, 3.75),
      gitNode(8, 12.25),
      { type: "path", d: "M4.5 6 A2 2 0 0 0 6.5 8 H9.5 A2 2 0 0 0 11.5 6" },
      line([8, 8], [8, 10]),
    ],
  },
  {
    name: "bug",
    shapes: nudge(
      [
        { type: "rect", x: 4.75, y: 5.75, w: 6.5, h: 8.5, r: 3.25 },
        { type: "path", d: "M6 5.75 V5.25 A2 2 0 0 1 10 5.25 V5.75" },
        // Legs end exactly on the body's centerline, so their caps stay inside its stroke
        line([2.25, 10], [4.75, 10]),
        line([11.25, 10], [13.75, 10]),
        line([2.75, 6], [5.25, 7.27]),
        line([13.25, 6], [10.75, 7.27]),
        line([2.75, 14], [5.25, 12.73]),
        line([13.25, 14], [10.75, 12.73]),
      ],
      0,
      -0.75,
    ),
  },
  {
    name: "film",
    shapes: [
      { type: "rect", x: 2.25, y: 1.75, w: 11.5, h: 12.5, r: 2 },
      line([5.25, 1.75], [5.25, 14.25]),
      line([10.75, 1.75], [10.75, 14.25]),
      line([2.25, 5.75], [5.25, 5.75]),
      line([2.25, 10.25], [5.25, 10.25]),
      line([10.75, 5.75], [13.75, 5.75]),
      line([10.75, 10.25], [13.75, 10.25]),
    ],
  },
  {
    name: "skip-forward",
    shapes: [
      {
        type: "line",
        points: [
          [3.25, 3],
          [10, 8],
          [3.25, 13],
        ],
        closed: true,
        radius: 1,
      },
      line([12.75, 3.75], [12.75, 12.25]),
    ],
  },
  {
    name: "skip-back",
    shapes: [
      {
        type: "line",
        points: [
          [12.75, 3],
          [6, 8],
          [12.75, 13],
        ],
        closed: true,
        radius: 1,
      },
      line([3.25, 3.75], [3.25, 12.25]),
    ],
  },
  {
    name: "columns",
    shapes: [{ type: "rect", x: 1.75, y: 2.75, w: 12.5, h: 10.5, r: 2.5 }, line([8, 2.75], [8, 13.25])],
  },
  {
    name: "rows",
    shapes: [{ type: "rect", x: 1.75, y: 2.75, w: 12.5, h: 10.5, r: 2.5 }, line([1.75, 8], [14.25, 8])],
  },
  {
    name: "kanban",
    aliases: ["square-kanban"],
    shapes: [
      { type: "rect", x: 1.75, y: 1.75, w: 12.5, h: 12.5, r: 2.5 },
      line([5, 5], [5, 11]),
      line([8, 5], [8, 8.5]),
      line([11, 5], [11, 9.75]),
    ],
  },
  {
    name: "panel-top",
    shapes: [
      { type: "rect", x: 1.75, y: 2.75, w: 12.5, h: 10.5, r: 2.5 },
      { type: "rect", x: 4, y: 5, w: 8, h: 2.5, r: 1, fill: true, part: "panel" },
    ],
  },
  {
    name: "power",
    shapes: [{ type: "path", d: "M4.85 4 A5.5 5.5 0 1 0 11.15 4" }, line([8, 1.75], [8, 7])],
  },
  {
    name: "battery",
    shapes: [
      { type: "rect", x: 1.75, y: 4.5, w: 10.75, h: 7, r: 2 },
      { type: "path", d: "M12.5 6.75 H13.25 A1 1 0 0 1 14.25 7.75 V8.25 A1 1 0 0 1 13.25 9.25 H12.5" },
    ],
  },
  {
    name: "printer",
    note: "Paper goes in the top and comes out a slot through the open bottom of the body",
    shapes: [
      { type: "path", d: "M4.75 5.25 V2.75 A1 1 0 0 1 5.75 1.75 H10.25 A1 1 0 0 1 11.25 2.75 V5.25" },
      {
        type: "path",
        d: "M4.75 11.75 H3.75 A2 2 0 0 1 1.75 9.75 V7.25 A2 2 0 0 1 3.75 5.25 H12.25 A2 2 0 0 1 14.25 7.25 V9.75 A2 2 0 0 1 12.25 11.75 H11.25",
      },
      {
        type: "line",
        points: [
          [4.75, 9.25],
          [11.25, 9.25],
          [11.25, 14.25],
          [4.75, 14.25],
        ],
        closed: true,
        radius: 1,
        radii: [0, 0, 1, 1],
        part: "paper",
      },
    ],
  },
  {
    name: "save",
    shapes: [
      {
        type: "line",
        points: [
          [2.25, 2.25],
          [11, 2.25],
          [13.75, 5],
          [13.75, 13.75],
          [2.25, 13.75],
        ],
        closed: true,
        radius: 2,
        radii: [undefined, 0.75, 0.75],
      },
      { type: "path", d: "M4.75 13.75 V9.75 A1 1 0 0 1 5.75 8.75 H10.25 A1 1 0 0 1 11.25 9.75 V13.75" },
      {
        type: "line",
        points: [
          [5, 2.25],
          [5, 4.75],
          [10, 4.75],
        ],
        radius: 0.75,
      },
    ],
  },
  {
    name: "scissors",
    shapes: [
      { type: "circle", cx: 4.25, cy: 4.25, r: 2 },
      { type: "circle", cx: 4.25, cy: 11.75, r: 2 },
      // Blades start on each ring, aimed through the pivot
      line([5.75, 5.5], [13.75, 12]),
      line([5.75, 10.5], [13.75, 4]),
    ],
  },
  {
    name: "leaf",
    note: "A round blade with a pointed tip, a stem and a midrib, tilted 45°",
    shapes: [
      { type: "path", d: "M5.25 10.75 C2.25 6.5 6.5 1.75 12.5 3.5 C14.25 9.5 9.5 13.75 5.25 10.75 Z" },
      line([5.25, 10.75], [3.5, 12.5]),
      line([5.25, 10.75], [9.5, 6.5]),
    ],
  },
  {
    name: "flame",
    shapes: [
      {
        type: "path",
        d: "M8 14.25 A4.75 4.75 0 0 1 3.25 9.5 C3.25 6.5 6 4.75 7.25 1.75 C9 3.5 9.25 5 9 6.5 C10 6 10.75 5.25 11 4.25 C12.25 5.5 12.75 7.5 12.75 9.5 A4.75 4.75 0 0 1 8 14.25 Z",
      },
    ],
  },
  {
    name: "coffee",
    shapes: nudge(
      [
        { type: "path", d: "M2.75 5.75 H11.25 V10.5 A3.25 3.25 0 0 1 8 13.75 H6 A3.25 3.25 0 0 1 2.75 10.5 Z" },
        { type: "path", d: "M11.25 6.75 H12.25 A2 2 0 0 1 12.25 10.75 H11.25" },
        { ...line([5.5, 1.75], [5.5, 3]), part: "steam" },
        { ...line([8.5, 1.75], [8.5, 3]), part: "steam" },
      ],
      -0.5,
      0.25,
    ),
  },
  {
    name: "award",
    shapes: [
      { type: "circle", cx: 8, cy: 6, r: 4.25 },
      {
        type: "line",
        points: [
          [5.25, 9.25],
          [4.25, 14.25],
          [8, 12.75],
          [11.75, 14.25],
          [10.75, 9.25],
        ],
        radius: 0.5,
      },
    ],
  },
  {
    name: "trophy",
    shapes: [
      { type: "path", d: "M4.75 2.25 H11.25 V6.75 A3.25 3.25 0 0 1 4.75 6.75 Z" },
      // Handles end where the cup's straight sides meet its bowl, so no cap pokes into it
      { type: "path", d: "M4.75 3.75 H3.75 A1.5 1.5 0 0 0 3.75 6.75 H4.75" },
      { type: "path", d: "M11.25 3.75 H12.25 A1.5 1.5 0 0 1 12.25 6.75 H11.25" },
      line([8, 10], [8, 13.75]),
      line([5.25, 13.75], [10.75, 13.75]),
    ],
  },
  {
    name: "crown",
    shapes: [
      {
        type: "line",
        points: [
          [2.25, 4.75],
          [5.25, 8],
          [8, 3.25],
          [10.75, 8],
          [13.75, 4.75],
          [12.75, 12.25],
          [3.25, 12.25],
        ],
        closed: true,
        radius: 0.75,
      },
    ],
  },
  {
    name: "notebook",
    shapes: nudge(
      [
        { type: "rect", x: 3.25, y: 1.75, w: 10, h: 12.5, r: 2 },
        line([1.75, 4.5], [4.75, 4.5]),
        line([1.75, 8], [4.75, 8]),
        line([1.75, 11.5], [4.75, 11.5]),
      ],
      0.5,
      0,
    ),
  },
  {
    name: "sticky-note",
    shapes: [
      {
        type: "line",
        points: [
          [2.25, 2.25],
          [13.75, 2.25],
          [13.75, 9.25],
          [9.25, 13.75],
          [2.25, 13.75],
        ],
        closed: true,
        radius: 2.5,
        radii: [undefined, undefined, 0.5, 0.5],
      },
      {
        type: "line",
        points: [
          [9.25, 13.75],
          [9.25, 9.25],
          [13.75, 9.25],
        ],
        radius: 1,
      },
    ],
  },
  {
    name: "list-checks",
    shapes: nudge(
      [
        line([2.25, 4.25], [3.5, 5.5], [5.75, 3]),
        line([8.25, 4.25], [13.75, 4.25]),
        line([2.25, 11], [3.5, 12.25], [5.75, 9.75]),
        line([8.25, 11], [13.75, 11]),
      ],
      0,
      0.5,
    ),
  },
  {
    name: "list-todo",
    shapes: [
      { type: "rect", x: 2.25, y: 2.25, w: 4, h: 4, r: 1 },
      line([9, 4.25], [13.75, 4.25]),
      { type: "rect", x: 2.25, y: 9.75, w: 4, h: 4, r: 1 },
      line([9, 11.75], [13.75, 11.75]),
    ],
  },
  {
    name: "presentation",
    shapes: [
      { type: "rect", x: 1.75, y: 2.25, w: 12.5, h: 8.5, r: 1.5 },
      {
        type: "line",
        points: [
          [4.5, 8],
          [7, 5.75],
          [9, 7],
          [11.5, 4.75],
        ],
        radius: 0.5,
        part: "line",
      },
      line([8, 10.75], [8, 14.25]),
      line([5.5, 14.25], [10.5, 14.25]),
    ],
  },
  {
    name: "umbrella",
    shapes: [
      { type: "path", d: "M1.75 8.25 A6.25 6.25 0 0 1 14.25 8.25 Z" },
      // The stem sits right of center to balance the hook's weight on the left
      { type: "path", d: "M8.75 8.25 V12.25 A1.75 1.75 0 0 1 5.25 12.25" },
    ],
  },
  {
    name: "thermometer",
    note: "Tube and bulb with a filled reading in the bulb and scale ticks beside it",
    shapes: nudge(
      [
        { type: "path", d: "M5.25 8.75 V3.5 A1.75 1.75 0 0 1 8.75 3.5 V8.75 A2.75 2.75 0 1 1 5.25 8.75 Z" },
        markDot(7, 10.9),
        line([11.25, 3.75], [12.75, 3.75]),
        line([11.25, 6.75], [12.75, 6.75]),
      ],
      -0.5,
      0.25,
    ),
  },
  {
    name: "asterisk",
    note: "Arms reach r 5, not the full ring, so it sits at the weight of other glyphs",
    shapes: [line([8, 3], [8, 13]), line([3.67, 5.5], [12.33, 10.5]), line([3.67, 10.5], [12.33, 5.5])],
  },
  {
    name: "mail-open",
    shapes: [
      {
        type: "line",
        points: [
          [1.75, 6.5],
          [8, 2.25],
          [14.25, 6.5],
          [14.25, 13.75],
          [1.75, 13.75],
        ],
        closed: true,
        radius: 2,
        radii: [1, 1, 1],
      },
      {
        type: "line",
        points: [
          [1.75, 6.5],
          [8, 10.5],
          [14.25, 6.5],
        ],
        radius: 1,
        part: "flap",
      },
    ],
  },
  {
    name: "message-square-more",
    shapes: [...chatShapes, dot(5, 6.75), dot(8, 6.75), dot(11, 6.75)],
  },
  {
    name: "file-code",
    aliases: ["file-code-corner"],
    shapes: [
      fileOutline,
      fileFold,
      line([6.5, 8.5], [5.25, 10], [6.5, 11.5]),
      line([9.5, 8.5], [10.75, 10], [9.5, 11.5]),
    ],
  },
  {
    name: "rocket",
    note: "Flying up and right, symmetric across the diagonal: a pointed body with a porthole, straight swept fins whose tips point back past the base, and an open corner flame",
    shapes: [
      { type: "path", d: "M4.75 8.75 C6 6 9.5 1.75 14.25 1.75 C14.25 6.5 10 10 7.25 11.25 Z" },
      { type: "circle", cx: 10.5, cy: 5.5, r: 1.25, part: "window" },
      // Each fin leaves the body's side, sweeps back to a tip, and returns flat to the base's corner
      { ...line([7.27, 5.1], [4.5, 5.25], [1.75, 8.75], [4.75, 8.75]), radii: [0, 1.5, 0.5, 0], part: "fin" },
      { ...line([10.9, 8.73], [10.75, 11.5], [7.25, 14.25], [7.25, 11.25]), radii: [0, 1.5, 0.5, 0], part: "fin" },
      {
        type: "path",
        d: "M3.5 11.25 C2.5 11.75 1.75 12.5 1.75 13.5 V14.25 H2.5 C3.5 14.25 4.25 13.5 4.75 12.5",
        part: "flame",
      },
    ],
  },
  {
    name: "wifi-off",
    note: "The slash runs clear of the dot, cutting the arcs on its far side",
    shapes: [...wifiShapes, { ...line([2, 11.75], [11.5, 2.25]), part: "slash", cut: "left" }],
  },
  {
    name: "video-off",
    note: "The slash crosses the body only, so the lens stays whole",
    shapes: [...videoShapes, { ...line([2, 12.75], [11.5, 3.25]), part: "slash", cut: "left" }],
  },
]

// Second round: variants on the core bases above. Each reuses its base's shapes by name, so a fix to the base carries
// over, and badges come from the one set below.
const base = (name: string): IconShape[] => coreIcons.find((icon) => icon.name === name)!.shapes
const without = (shapes: IconShape[], ...parts: string[]) => shapes.filter((shape) => !parts.includes(shape.part ?? ""))

// Points along cubic curves, for dashing a curved outline
function cubicPoints(start: Point, curves: [Point, Point, Point][], steps = 24): Point[] {
  const points: Point[] = [start]
  let from = start
  for (const [c1, c2, end] of curves) {
    for (let step = 1; step <= steps; step++) {
      const t = step / steps
      const u = 1 - t
      points.push([
        u * u * u * from[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * end[0],
        u * u * u * from[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * end[1],
      ])
    }
    from = end
  }
  return points
}
// Cuts a closed outline into `count` dashes, each dash `gap` short of the next; `centered` puts the first dash's middle
// on the start (an eye's tip) instead of starting a gap there
function dashes(points: Point[], count: number, gap: number, centered = false): IconShape[] {
  const lengths = [0]
  for (let index = 1; index < points.length; index++)
    lengths.push(
      lengths[index - 1]! +
        Math.hypot(points[index]![0] - points[index - 1]![0], points[index]![1] - points[index - 1]![1]),
    )
  const total = lengths.at(-1)!
  const period = total / count
  const pointAt = (s: number): Point => {
    const wrapped = ((s % total) + total) % total
    const index = Math.max(
      1,
      lengths.findIndex((length) => length >= wrapped),
    )
    const t = (wrapped - lengths[index - 1]!) / (lengths[index]! - lengths[index - 1]! || 1)
    const a = points[index - 1]!
    const b = points[index]!
    return [round(a[0] + (b[0] - a[0]) * t), round(a[1] + (b[1] - a[1]) * t)]
  }
  return Array.from({ length: count }, (_, index) => {
    const from = index * period + (centered ? -(period - gap) / 2 : gap / 2)
    const steps = 8
    return line(...Array.from({ length: steps + 1 }, (_, step) => pointAt(from + ((period - gap) * step) / steps)))
  })
}

// Devices that stand in front of another and cut it, like a badge, but drawn full height
const mouseFront = badge({ type: "rect", x: 10.25, y: 8.25, w: 4, h: 6, r: 2 }, line([12.25, 9.75], [12.25, 10.75]))
const smartphoneFront = badge({ type: "rect", x: 10.25, y: 6.75, w: 4, h: 7.5, r: 1.25 })
type Badge = BadgeName

// Other names for badge variants, where the badge's mark has another name in the variant's name (settings is cog)
const variantAliases: Record<string, string[]> = {
  "calendar-settings": ["calendar-cog"],
  "clock-alert": ["clock-exclamation-point"],
  "database-bolt": ["database-zap"],
  "database-settings": ["database-cog"],
  "file-settings": ["file-cog"],
  "folder-settings": ["folder-cog"],
  "hourglass-settings": ["hourglass-cog"],
  "mail-question": ["mail-question-mark"],
}
const variants = (name: string, shapes: IconShape[], marks: Badge[], rename: Partial<Record<Badge, string>> = {}) =>
  marks.map((mark): IconDraft => {
    const variant = `${name}-${rename[mark] ?? mark}`
    const aliases = variantAliases[variant]
    return { name: variant, ...(aliases ? { aliases } : {}), shapes: [...shapes, ...badges[mark]] }
  })

const alarm = base("alarm")
const archive = base("archive")
// The archive's box and lid without its handle, for corner badges (like files.ts's archive-x)
const archiveBox = archive.slice(0, 2)
const bell = base("bell")
const bookmark = base("bookmark")
const bot = base("bot")
const calendar = base("calendar")
const camera = base("camera")
const clipboard = base("clipboard")
// The clipboard with its right side open between `top` and `bottom`, for an arrow passing through
const clipboardOpen = (top: number, bottom: number): IconShape[] => [
  { ...line([5.25, 3.25], [2.75, 3.25], [2.75, 14.25], [13.25, 14.25], [13.25, bottom]), radius: 2 },
  { ...line([13.25, top], [13.25, 3.25], [10.75, 3.25]), radius: 2 },
  clipboard[1]!,
]
// The clipboard with its right side open almost all the way, for an arrow head leaving through it: the side stops at
// the top corner and halfway round the bottom corner, so the head has room
const clipboardOpenWide: IconShape[] = [
  {
    type: "path",
    d: "M5.25 3.25 H4.75 A2 2 0 0 0 2.75 5.25 V12.25 A2 2 0 0 0 4.75 14.25 H11.25 A2 2 0 0 0 12.66 13.66",
  },
  { type: "path", d: "M13.25 5.25 A2 2 0 0 0 11.25 3.25 H10.75" },
  clipboard[1]!,
]
// The clock with its hour hand at 8, clear of a badge, as time.ts draws clock-plus and clock-check
const clockOpen: IconShape[] = [
  ring,
  { ...line([8, 4.75], [8, 8]), part: "hands" },
  { ...line([8, 8], [6.05, 9.13]), part: "hands" },
]
const cloud = base("cloud")
const copy = base("copy")
const database = base("database")
const pencil = base("pencil")
const eye = base("eye")
const file = base("file")
const fileText = base("file-text")
const filter = base("filter")
const flag = base("flag")
const folder = base("folder")
const gitBranch = base("git-branch")
const globe = base("globe")
const grid = base("grid")
const hourglass = base("hourglass")
const image = base("image")
const inbox = base("inbox")
const keyboard = base("keyboard")
const laptop = base("laptop")
const link = base("link")
const lock = base("lock")
const mail = base("mail")
const mailOpen = base("mail-open")
// A node on a vector path, as layout.ts's vector-square draws them
const node = (cx: number, cy: number): IconShape => ({ type: "rect", x: cx - 1.5, y: cy - 1.5, w: 3, h: 3, r: 0.75 })
// Dashed outlines: the back sheet of copy in three pieces, and the image frame's corners
const copyFront = copy.slice(0, 1)
export const copyDashed: IconShape[] = [
  { type: "path", d: "M5.25 10.75 H3.75 A2 2 0 0 1 1.75 8.75 V7.75" },
  { type: "path", d: "M1.75 4.75 V3.75 A2 2 0 0 1 3.75 1.75 H4.75" },
  { type: "path", d: "M7.75 1.75 H8.75 A2 2 0 0 1 10.75 3.75 V5.25" },
]
const eyeDashed = dashes(
  cubicPoints(
    [1.75, 8],
    [
      [
        [3.25, 4.9],
        [5.5, 3.25],
        [8, 3.25],
      ],
      [
        [10.5, 3.25],
        [12.75, 4.9],
        [14.25, 8],
      ],
      [
        [12.75, 11.1],
        [10.5, 12.75],
        [8, 12.75],
      ],
      [
        [5.5, 12.75],
        [3.25, 11.1],
        [1.75, 8],
      ],
    ],
  ),
  6,
  3,
  // A dash on each tip, so the outline keeps its points
  true,
)
// Two tiles, a small image and the outer frame's dashes for image-scale and image-upscale
const smallImage: IconShape[] = [
  { type: "rect", x: 1.75, y: 7.25, w: 7, h: 7, r: 1.5 },
  // The hill solid, so the small picture reads at its size
  {
    type: "line",
    points: [
      [1.75, 13],
      [4, 11.25],
      [7, 14.25],
      [1.75, 14.25],
    ],
    closed: true,
    radii: [0, 0.5, 0, 1.5],
    solid: true,
  },
  // The sun top right, as in image
  { ...markDot(6.25, 9.5), part: "sun" },
]
const frameDashes: IconShape[] = [
  { type: "path", d: "M1.75 4.25 A2.5 2.5 0 0 1 4.25 1.75" },
  line([7.25, 1.75], [8.75, 1.75]),
  { type: "path", d: "M11.75 1.75 A2.5 2.5 0 0 1 14.25 4.25" },
  line([14.25, 7.25], [14.25, 8.75]),
  { type: "path", d: "M14.25 11.75 A2.5 2.5 0 0 1 11.75 14.25" },
]
// Points where a circle through the nodes leaves them, for vector-circle
const circleArcs = (() => {
  const r = 4.75
  const off = round(Math.sqrt(r * r - 1.5 * 1.5))
  const arc = (a: Point, b: Point): IconShape => ({
    type: "path",
    d: `M${a.join(" ")} A${r} ${r} 0 0 1 ${b.join(" ")}`,
  })
  return [
    arc([9.5, round(8 - off)], [round(8 + off), 6.5]),
    arc([round(8 + off), 9.5], [9.5, round(8 + off)]),
    arc([6.5, round(8 + off)], [round(8 - off), 9.5]),
    arc([round(8 - off), 6.5], [6.5, round(8 - off)]),
  ]
})()

coreIcons.push(
  // Alarm
  {
    name: "alarm-clock-alert",
    shapes: [...without(alarm, "hands"), line([8, 5.75], [8, 8.75]), markDot(8, 11.25)],
  },

  // Archive: the box without its handle, marks as corner badges like files.ts's archive-x
  { name: "archive-bookmark", shapes: [...archiveBox, ...badges.bookmark] },
  { name: "archive-check", shapes: [...archiveBox, ...badges.check] },
  { name: "archive-plus", shapes: [...archiveBox, ...badges.plus] },
  {
    name: "archive-text",
    shapes: [...archiveBox, line([5.25, 8.5], [10.75, 8.5]), line([5.25, 11], [8.75, 11])],
  },
  ...variants("archive", archiveBox, ["clock", "pen", "search", "sparkle", "sync"]),

  {
    name: "vote",
    shapes: [
      { type: "circle", cx: 4.25, cy: 4.5, r: 2 },
      line([9, 4.5], [13.75, 4.5]),
      { type: "circle", cx: 4.25, cy: 11.5, r: 2 },
      line([9, 11.5], [13.75, 11.5]),
    ],
  },

  { name: "bell-snooze", shapes: [...bell, ...badges.snooze] },

  {
    name: "bolt-speed",
    shapes: [
      { type: "path", d: "M11.25 1.75 L6.75 9.25 H10.5 L9.75 14.25 L14.25 6.75 H10.5 Z" },
      // The trails end 1.5 clear of the bolt
      line([3.5, 5], [6, 5]),
      line([1.75, 8], [4.25, 8]),
      line([2, 11], [4.5, 11]),
    ],
  },

  { name: "bookmark-list", shapes: [...bookmark, line([6, 5.5], [10, 5.5]), line([6, 8.5], [10, 8.5])] },
  // A little low, so the slash crosses the notch and the left side stays
  { name: "bookmark-off", shapes: [...bookmark, slashAt([3.25, 13.75], [13.75, 3.25])] },

  // The slash runs past both corners and hides the left eye, which it would otherwise graze
  {
    name: "bot-off",
    shapes: [
      ...bot.slice(0, 3),
      bot[4]!,
      {
        ...slash,
        points: [
          [1.75, 13.75],
          [13.75, 1.75],
        ],
      },
    ],
  },
  // Scaled around the far corner, so the mark keeps clear of the right eye
  ...(["plus", "x"] as const).map((mark) => ({
    name: `bot-${mark}`,
    shapes: [...bot, ...scaled(badges[mark], 0.8, [9.45, 9.45])],
  })),

  // Calendar: marks as corner badges; event, grid, planning and range fill the body
  { name: "calendar-bookmark", shapes: [...calendar, ...badges.bookmark] },
  { name: "calendar-event", shapes: [...calendar, markDot(10.5, 10.5)] },
  {
    name: "calendar-grid",
    shapes: [
      ...calendar,
      line([6, 6.75], [6, 14.25]),
      line([10, 6.75], [10, 14.25]),
      line([1.75, 10.5], [14.25, 10.5]),
    ],
  },
  { name: "calendar-heart", shapes: [...calendar, ...badges.heart] },
  {
    name: "calendar-planning",
    shapes: [...calendar, line([4.75, 9.25], [8.75, 9.25]), line([7.25, 11.75], [11.25, 11.75])],
  },
  {
    name: "calendar-range",
    note: "The range runs off the right wall and on from the left one, wrapping into the next week; dots are the days outside it",
    shapes: [
      ...calendar,
      markDot(5, 9),
      line([7.75, 9], [14.25, 9]),
      line([1.75, 11.5], [8.25, 11.5]),
      markDot(11, 11.5),
    ],
  },
  ...variants(
    "calendar",
    calendar,
    [
      "alert",
      "clip",
      "bolt",
      "clock",
      "cloud",
      "key",
      "link",
      "lock",
      "pen",
      "phone",
      "pin",
      "settings",
      "shield",
      "sparkle",
      "star",
      "sync",
      "user",
    ],
    { clip: "paperclip" },
  ),

  // The slash runs on past the body's bottom edge
  {
    name: "camera-off",
    shapes: [
      ...camera,
      {
        ...slash,
        points: [
          [2.25, 13.75],
          [13.25, 2.75],
        ],
      },
    ],
  },
  // The sparkle sits top right, where a flash would
  { name: "camera-sparkle", shapes: [...camera, ...badge(solid(sparkle(13.25, 2.5, 1.75)))] },

  {
    name: "check-check",
    // The second check repeats the first's long arm; its short arm stops 0.75 clear of the first
    shapes: [line([1.75, 8.75], [4.5, 11.5], [10.25, 4.75]), line([7.75, 10.75], [8.5, 11.5], [14.25, 4.75])],
  },

  // Clipboard
  // The arrow sits in the middle of the board below the clip; it passes through the right side, which opens around it
  {
    name: "clipboard-copy",
    shapes: [
      ...clipboardOpen(7.5, 11.5),
      { ...line([14.25, 9.5], [7.5, 9.5]), part: "arrow" },
      { ...line([9.25, 7.75], [7.5, 9.5], [9.25, 11.25]), part: "arrow" },
    ],
  },
  {
    name: "clipboard-paste",
    shapes: [
      ...clipboardOpenWide,
      { ...line([7.5, 9.5], [14.25, 9.5]), part: "arrow" },
      { ...line([12.5, 7.75], [14.25, 9.5], [12.5, 11.25]), part: "arrow" },
    ],
  },
  // The slash runs on past the bottom left corner
  {
    name: "clipboard-off",
    shapes: [
      ...clipboard,
      {
        ...slash,
        points: [
          [1.75, 13.25],
          [12.75, 2.25],
        ],
      },
    ],
  },
  { name: "clipboard-text", shapes: [...clipboard, line([5.25, 8], [10.75, 8]), line([5.25, 11], [8.75, 11])] },
  { name: "clipboard-pen-line", shapes: [...clipboard, line([5.25, 8], [8.75, 8]), ...badges.pen] },
  {
    name: "clipboard-user",
    shapes: [
      ...clipboard,
      { type: "circle", cx: 8, cy: 7.75, r: 1 },
      { type: "path", d: "M5.5 12.5 C5.5 11.6 6.6 11 8 11 C9.4 11 10.5 11.6 10.5 12.5" },
    ],
  },
  ...variants("clipboard", clipboard, ["clock", "document", "link", "pen"]),

  // Clock
  ...variants("clock", clockOpen, ["alert", "minus"]),
  { name: "clock-snooze", shapes: [...clockOpen, ...badges.snooze] },

  // Cloud: marks as corner badges; play sits solid in its big lobe
  { name: "cloud-check", shapes: [...cloud, ...badges.check] },
  { name: "cloud-alert", aliases: ["cloud-exclamation-point"], shapes: [...cloud, ...badges.alert] },
  {
    name: "cloud-play",
    shapes: [
      ...cloud,
      // Centered on the cloud's body, not its big lobe
      { ...line([7.5, 6.25], [10.75, 8.25], [7.5, 10.25]), closed: true, radius: radiusFor(4, 0.2), solid: true },
    ],
  },
  {
    name: "cloud-settings",
    aliases: ["cloud-cog"],
    shapes: [...cloud, ...badges.settings],
  },
  {
    name: "cloud-sync",
    shapes: [...cloud, ...badges.sync],
  },

  // Columns
  // Scaled around the far corner, so the mark keeps clear of the column line
  ...(["plus", "minus"] as const).map((mark) => ({
    name: `columns-${mark}`,
    shapes: [...base("columns"), ...scaled(badges[mark], 0.8, [9.45, 9.45])],
  })),

  // Copy
  { name: "copy-dashed", shapes: [...copyFront, ...copyDashed] },
  {
    name: "copy-image",
    shapes: [
      ...copy,
      { type: "circle", cx: 11.25, cy: 8.25, r: 1, part: "sun" },
      { ...line([5.75, 12], [7.75, 10.25], [11.75, 14.25]), radius: 0.5 },
    ],
  },
  {
    name: "copy-video",
    shapes: [
      ...copy,
      { ...line([8.5, 7.75], [11.75, 9.75], [8.5, 11.75]), closed: true, radius: radiusFor(4, 0.2), solid: true },
    ],
  },

  ...variants("database", database, ["bolt", "cloud", "key", "lock", "pen", "settings"]),

  // Editing vector shapes, like layout's vector-square
  {
    name: "vector-triangle",
    shapes: [
      node(8, 3.25),
      node(3.25, 12.75),
      node(12.75, 12.75),
      line([7.25, 4.75], [4, 11.25]),
      line([8.75, 4.75], [12, 11.25]),
      line([4.75, 12.75], [11.25, 12.75]),
    ],
  },
  {
    name: "vector-circle",
    shapes: [node(8, 3.25), node(12.75, 8), node(8, 12.75), node(3.25, 8), ...circleArcs],
  },
  // The sparkle sits in the free corner above the pencil: a bottom-right cut would take the pencil's head
  { name: "pencil-sparkle", aliases: ["pencil-sparkles"], shapes: [...pencil, solid(sparkle(4, 4, 2))] },

  { name: "eye-dashed", shapes: [...eyeDashed, ...eye.slice(1)] },
  ...variants("eye", eye, ["sparkle"]),

  // File
  { name: "file-question", aliases: ["file-question-mark"], shapes: [...file, ...badges.question] },
  {
    name: "file-signal",
    shapes: [
      ...file,
      // Smaller waves, so the outer one keeps clear of the fold and the bottom edge
      markDot(6.25, 10),
      { type: "path", d: "M8.17 8.39 A2.5 2.5 0 0 1 8.17 11.61", part: "wave" },
      { type: "path", d: "M10.22 7.89 A4.5 4.5 0 0 1 10.22 12.11", part: "wave" },
    ],
  },
  { name: "file-star", shapes: [...file, ...badges.star] },
  ...variants(
    "file",
    file,
    ["ban", "bookmark", "clip", "cloud", "link", "pointer", "settings", "shield", "sparkle", "sync"],
    { clip: "paperclip" },
  ),
  ...variants("file-text", fileText, ["sparkle"]).map((icon) => ({ ...icon, aliases: ["file-text-sparkles"] })),

  // Scaled around the far corner, so the plus clears the short third line instead of cutting it away
  {
    name: "filter-plus",
    aliases: ["list-filter-plus"],
    shapes: [...filter, ...scaled(badges.plus, 0.75, [9.8125, 9.8125])],
  },

  // A little low, so more of the pole stays
  { name: "flag-off", shapes: [...flag, slashAt([3.25, 13.75], [13.75, 3.25])] },
  { name: "flag-menu", shapes: [...flag, dot(7, 12.5), dot(10, 12.5), dot(13, 12.5)] },

  // Folder: marks as corner badges; faces (smile, worried) and text sit inside, centered on 8, 9
  { name: "folder-alert", shapes: [...folder, ...badges.alert] },
  { name: "folder-more", shapes: [...folder, ...badges.dots] },
  { name: "folder-music", shapes: [...folder, ...badges.music] },
  { name: "folder-play", shapes: [...folder, ...badges.play] },
  {
    name: "folder-smile",
    shapes: [
      ...folder,
      markDot(6, 8),
      markDot(10, 8),
      { type: "path", d: "M6.25 10.25 C7.2 11.35 8.8 11.35 9.75 10.25" },
    ],
  },
  {
    name: "folder-worried",
    shapes: [...folder, markDot(6, 8), markDot(10, 8), { type: "path", d: "M6.25 11.5 C7.2 10.4 8.8 10.4 9.75 11.5" }],
  },
  { name: "folder-star", shapes: [...folder, ...badges.star] },
  { name: "folder-text", shapes: [...folder, line([5.25, 7.5], [10.75, 7.5]), line([5.25, 10.5], [8.75, 10.5])] },
  { name: "folder-users", shapes: [...folder, ...badges.users] },
  ...variants(
    "folder",
    folder,
    ["ban", "bolt", "clip", "cloud", "link", "pointer", "settings", "shield", "sparkle", "sync"],
    { clip: "paperclip" },
  ),

  ...variants("git-branch", gitBranch, ["plus", "minus"]),

  { name: "globe-off", shapes: [...globe, slash] },
  ...variants("globe", globe, ["alert", "clock", "code", "lock", "pin", "pointer", "search", "shield"]),

  // Grid: a mark takes the bottom-right tile's place, like text.ts's grid-2x2-plus
  {
    name: "grid-search",
    shapes: [
      ...grid.slice(0, 3),
      // The lens as big as a tile, its handle running into the corner padding like a badge's
      { type: "circle", cx: 11.75, cy: 11.75, r: 2.25 },
      { ...line([13.5, 13.5], [15.25, 15.25]), part: "badge" },
    ],
  },
  { name: "grid-sparkle", shapes: [...grid.slice(0, 3), solid(sparkle(11.75, 11.75, 2.5))] },
  {
    name: "grid-dots",
    shapes: [3.5, 8, 12.5].flatMap((y) => [dot(3.5, y), dot(8, y), dot(12.5, y)]),
  },
  {
    name: "grid-list",
    shapes: [
      grid[0]!,
      line([9.5, 2.5], [14.25, 2.5]),
      line([9.5, 5.75], [12.75, 5.75]),
      grid[2]!,
      line([9.5, 10.25], [14.25, 10.25]),
      line([9.5, 13.5], [12.75, 13.5]),
    ],
  },

  ...variants("hourglass", hourglass, ["clock", "settings"]),

  // Image
  // Moved up left, so the slash clears the mountain's peak (whose left side lies along it) and leaves it whole below. The
  // sun stays whole under the slash: its lower right runs into it, like the mountain and the frame. Longer than the usual
  // slash, so it reaches past the frame at both ends
  { name: "image-off", shapes: [...image, slashAt([1.25, 13.25], [13.25, 1.25])] },
  { name: "image-scale", shapes: [...smallImage, ...frameDashes] },
  {
    name: "image-upscale",
    shapes: [
      ...smallImage,
      // The arrow takes the top right corner's place
      ...frameDashes.slice(0, 2),
      ...frameDashes.slice(3),
      { ...line([10.5, 5.5], [14.25, 1.75]), part: "arrow" },
      { ...line([10.75, 1.75], [14.25, 1.75], [14.25, 5.25]), part: "arrow" },
    ],
  },
  {
    name: "image-4k",
    shapes: [
      image[0]!,
      line([6.75, 10.75], [6.75, 5.25], [3.75, 9.25], [7.5, 9.25]),
      line([9.5, 5.25], [9.5, 10.75]),
      line([12.25, 5.25], [9.5, 8], [12.25, 10.75]),
    ],
  },

  // The arrow goes into or out of the tray through its top edge, top center (kit.ts's badgeAt)
  { name: "inbox-arrow-down", shapes: [...inbox, ...badgeAt(badges.down, "top-center")] },
  { name: "inbox-arrow-up", shapes: [...inbox, ...badgeAt(badges.up, "top-center")] },

  // Keyboard
  {
    name: "keyboard-cable",
    // The cable leaves the top, runs right and bends up again at its end
    shapes: [...keyboard, { type: "path", d: "M8 3.75 A1 1 0 0 1 9 2.75 H11.25 A1 1 0 0 0 12.25 1.75", part: "cable" }],
  },
  // Without the keys the mouse would cut into, so none is left half cut beside it
  {
    name: "keyboard-mouse",
    shapes: [keyboard[0]!, ...keyboard.slice(1, 4), ...keyboard.slice(5, 7), keyboard[9]!, ...mouseFront],
  },
  ...variants("keyboard", keyboard, ["music"]),

  // Laptop: charts and media on its screen
  {
    name: "laptop-chart-column",
    shapes: [...laptop, line([5.5, 8.25], [5.5, 6.5]), line([8, 8.25], [8, 4.75]), line([10.5, 8.25], [10.5, 5.75])],
  },
  {
    name: "laptop-chart-line",
    shapes: [...laptop, { ...line([5, 8], [7, 6], [8.75, 7.25], [11, 4.75]), radius: 0.5 }],
  },
  {
    name: "laptop-chart-pie",
    shapes: [
      ...laptop,
      // The top right slice filled, like a pie chart's highlighted piece: a bare fill with its sharp corner on the pie's
      // centre, out to the ring's outer edge
      { type: "circle", cx: 8, cy: 6.5, r: 2 },
      { type: "path", d: "M8 6.5 V3.875 A2.625 2.625 0 0 1 10.625 6.5 Z", fill: true },
    ],
  },
  {
    name: "laptop-video",
    shapes: [
      ...laptop,
      // Smaller than monitor-play's, the laptop's screen being smaller; centred on it, corners as monitor-play's
      {
        type: "line",
        points: [
          [7, 4.75],
          [10, 6.5],
          [7, 8.25],
        ],
        closed: true,
        solid: true,
        radius: 0.25,
      },
    ],
  },
  { name: "laptop-smartphone", shapes: [...laptop, ...smartphoneFront] },

  {
    name: "layout-arrow-down",
    shapes: [
      grid[0]!,
      grid[2]!,
      line([12, 1.75], [12, 14.25]),
      { ...line([9.75, 12], [12, 14.25], [14.25, 12]), part: "head" },
    ],
  },
  {
    name: "layout-arrow-right",
    shapes: [
      grid[0]!,
      grid[1]!,
      line([1.75, 12], [14.25, 12]),
      { ...line([12, 9.75], [14.25, 12], [12, 14.25]), part: "head" },
    ],
  },

  ...variants("link", link, ["plus", "minus"]),

  ...variants("lock", lock, ["key"]),

  ...variants("mail", mail, ["ban", "clip", "heart", "phone", "question", "right", "sparkle"], {
    clip: "paperclip",
    right: "arrow-right",
  }),
  ...variants("mail-open", mailOpen, ["check", "heart"]),

  {
    name: "menu-arrow-left",
    shapes: [
      line([8, 4], [13.25, 4]),
      line([2.75, 8], [13.25, 8]),
      line([8, 12], [13.25, 12]),
      { ...line([5.25, 5.5], [2.75, 8], [5.25, 10.5]), part: "head" },
    ],
  },
  {
    name: "menu-arrow-right",
    shapes: mirrorX([
      line([8, 4], [13.25, 4]),
      line([2.75, 8], [13.25, 8]),
      line([8, 12], [13.25, 12]),
      { ...line([5.25, 5.5], [2.75, 8], [5.25, 10.5]), part: "head" },
    ]),
  },
)
