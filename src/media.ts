import { arrowsIcons } from "./arrows.ts"
import { coreIcons } from "./core.ts"
// Multimedia and games
import type { IconDraft, IconShape, Point } from "./engine.ts"
import { badges, dot, markDot, line, nudge, ring, slash, shapesOf, radiusFor } from "./kit.ts"
import { layoutIcons } from "./layout.ts"

// Shared bases, so each family keeps one geometry
const square: IconShape = shapesOf(coreIcons, "square")[0]!
const tri = (...points: Point[]): IconShape => ({ type: "line", points, closed: true, radius: 1 })
const audioLines: IconShape[] = [
  line([2, 6.5], [2, 9.5]),
  line([5, 4], [5, 12]),
  line([8, 1.75], [8, 14.25]),
  line([11, 4.75], [11, 11.25]),
  line([14, 6.75], [14, 9.25]),
]
// A rounded mouthpiece, a cone that opens into an oval rim, and a grip below
const megaphone: IconShape[] = [
  {
    type: "path",
    d: "M2.75 5.5 H5.25 L11.25 2.5 A1.75 5.5 0 0 1 11.25 13.5 L5.25 10.5 H2.75 A1 1 0 0 1 1.75 9.5 V6.5 A1 1 0 0 1 2.75 5.5 Z",
  },
  { ...line([4, 10.5], [4.75, 13.75], [7.25, 13.75], [6.75, 11.25]), radius: 0.75, part: "grip" },
]
// text.ts's list-plus lines (x, y and lengths), so every list icon lines up; the mark takes the badge's corner
const listLines: IconShape[] = [line([2.75, 4], [13.25, 4]), line([2.75, 8], [9.25, 8]), line([2.75, 12], [6.75, 12])]
// The die keeps its own face, a little smaller than the square frame
const dieFace: IconShape = { type: "rect", x: 2.25, y: 2.25, w: 11.5, h: 11.5, r: 2.5 }
const die = (...dots: Point[]): IconShape[] => [dieFace, ...dots.map(([x, y]) => dot(x, y))]

// --- Round 2 shared parts
const captions: IconShape[] = [
  { type: "rect", x: 1.75, y: 2.75, w: 12.5, h: 10.5, r: 2.5 },
  line([4.5, 7.25], [6.5, 7.25]),
  line([9.5, 7.25], [11.5, 7.25]),
  line([4.5, 10.25], [11.5, 10.25]),
]
// Chess pieces share chess-pawn's base line and stand on a foot at 11.75
const chessBase: IconShape = line([3.75, 14.25], [12.25, 14.25])
// GIF in three letters 7 tall; gif-playback adds a scrubber under them
const gifLetters: IconShape[] = [
  {
    type: "path",
    d: "M5.75 5.25 C5.4 4.6 4.75 4.25 4 4.25 C2.75 4.25 1.75 5.4 1.75 7 V8.5 C1.75 10.1 2.75 11.25 4 11.25 C5 11.25 5.75 10.5 5.75 9.25 V8 H4.25",
  },
  line([8, 4.25], [8, 11.25]),
  line([14, 4.25], [10.25, 4.25], [10.25, 11.25]),
  line([10.25, 7.75], [13.25, 7.75]),
]
const clapperboard: IconShape[] = [
  { type: "rect", x: 1.75, y: 2.25, w: 12.5, h: 11.5, r: 2.5 },
  line([1.75, 6], [14.25, 6]),
  { ...line([6.25, 2.25], [5, 6]), part: "stripe" },
  { ...line([10.25, 2.25], [9, 6]), part: "stripe" },
]
// The back card of playing-cards, without a suit
const cardPair: IconShape[] = [
  { type: "rect", x: 5.75, y: 3.75, w: 8.5, h: 10.5, r: 2 },
  {
    type: "path",
    d: "M5.75 12.25 H3.75 A2 2 0 0 1 1.75 10.25 V3.75 A2 2 0 0 1 3.75 1.75 H8.25 A2 2 0 0 1 10.25 3.75",
  },
]
const volumeBody: IconShape = coreIcons.find((icon) => icon.name === "volume")!.shapes[0]!

// Bases from core, so a fix to the base reaches every variant

// layout.ts's diamond, for diamond-plus and diamond-minus
const diamond = shapesOf(layoutIcons, "diamond")

export const mediaIcons: IconDraft[] = [
  // Transport controls
  { name: "circle-pause", shapes: [ring, line([6.5, 5.5], [6.5, 10.5]), line([9.5, 5.5], [9.5, 10.5])] },
  { name: "circle-stop", shapes: [ring, { type: "rect", x: 5.75, y: 5.75, w: 4.5, h: 4.5, r: 1, solid: true }] },
  {
    name: "square-play",
    shapes: [
      square,
      {
        type: "line",
        points: [
          [6.25, 5.25],
          [10.5, 8],
          [6.25, 10.75],
        ],
        closed: true,
        solid: true,
        radius: radiusFor(5.5, 0.2),
      },
    ],
  },
  { name: "square-pause", shapes: [square, line([6.5, 5.75], [6.5, 10.25]), line([9.5, 5.75], [9.5, 10.25])] },
  { name: "square-stop", shapes: [square, { type: "rect", x: 5.75, y: 5.75, w: 4.5, h: 4.5, r: 1, solid: true }] },
  {
    name: "fast-forward",
    shapes: nudge([tri([1.75, 3.5], [7.75, 8], [1.75, 12.5]), tri([7.75, 3.5], [13.75, 8], [7.75, 12.5])], 0.5, 0),
  },
  {
    name: "rewind",
    shapes: nudge([tri([14.25, 3.5], [8.25, 8], [14.25, 12.5]), tri([8.25, 3.5], [2.25, 8], [8.25, 12.5])], -0.5, 0),
  },
  // The bar is as long as skip-forward's, shorter than the triangle
  { name: "step-forward", shapes: [line([3.25, 3.75], [3.25, 12.25]), tri([6.25, 3], [13, 8], [6.25, 13])] },
  { name: "step-back", shapes: [line([12.75, 3.75], [12.75, 12.25]), tri([9.75, 3], [3, 8], [9.75, 13])] },
  {
    name: "shuffle",
    note: "One path runs through, the other breaks where they cross, so the middle stays open",
    shapes: [
      // The crossing sits a little left of center, so the straight runs into the arrowheads get more room
      { type: "path", d: "M1.75 11.75 H3 C6.75 11.75 7.75 4.25 11.5 4.25 H13.75" },
      { type: "path", d: "M1.75 4.25 H3 C4.25 4.25 5.15 5.1 5.85 6.2" },
      { type: "path", d: "M8.65 9.8 C9.35 10.9 10.25 11.75 11.5 11.75 H13.75" },
      { ...line([11.75, 2.25], [13.75, 4.25], [11.75, 6.25]), part: "head" },
      { ...line([11.75, 9.75], [13.75, 11.75], [11.75, 13.75]), part: "head" },
    ],
  },

  // Audio
  { name: "audio-lines", shapes: audioLines },
  { name: "audio-lines-x", shapes: [...audioLines, ...badges.x] },
  {
    name: "speaker",
    shapes: [
      { type: "rect", x: 3.25, y: 1.75, w: 9.5, h: 12.5, r: 2 },
      { type: "circle", cx: 8, cy: 9.5, r: 2.25 },
      markDot(8, 4.5),
    ],
  },
  {
    name: "half-note",
    shapes: nudge([{ type: "circle", cx: 6, cy: 11.75, r: 2.25 }, line([8.25, 11.75], [8.25, 1.75])], 2, 0.25),
  },
  {
    name: "eighth-note",
    shapes: nudge(
      [
        { type: "circle", cx: 5, cy: 11.75, r: 2.25 },
        line([7.25, 11.75], [7.25, 1.75]),
        { type: "path", d: "M7.25 1.75 C7.75 4 11.25 4.25 11.25 7.25" },
      ],
      1,
      0.25,
    ),
  },
  {
    name: "sixteenth-notes",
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
      line([6.5, 6.75], [14, 5.25]),
    ],
  },
  { name: "megaphone", shapes: nudge(megaphone, 0.5, 0) },

  // Screens
  {
    name: "picture-in-picture",
    shapes: [
      { type: "rect", x: 1.75, y: 2.75, w: 12.5, h: 10.5, r: 2.5 },
      { type: "rect", x: 8, y: 7.5, w: 4, h: 3.5, r: 1, fill: true, part: "panel" },
    ],
  },
  {
    name: "airplay",
    shapes: [
      {
        type: "line",
        points: [
          [4.5, 11.25],
          [1.75, 11.25],
          [1.75, 2.25],
          [14.25, 2.25],
          [14.25, 11.25],
          [11.5, 11.25],
        ],
        radius: 2,
      },
      {
        type: "line",
        points: [
          [8, 9.75],
          [11.25, 14],
          [4.75, 14],
        ],
        closed: true,
        radius: 0.75,
      },
    ],
  },
  { name: "captions", shapes: captions },
  {
    name: "list-music",
    shapes: [...listLines, line([13.5, 7.5], [13.5, 12.25]), { type: "circle", cx: 11.75, cy: 12.25, r: 1.75 }],
  },
  {
    name: "list-video",
    shapes: [
      ...listLines,
      {
        type: "line",
        points: [
          [10.5, 9.25],
          [14.25, 11.75],
          [10.5, 14.25],
        ],
        closed: true,
        solid: true,
        radius: radiusFor(5, 0.2),
      },
    ],
  },
  // Games
  { name: "dice-1", shapes: die([8, 8]) },
  { name: "dice-2", shapes: die([5.5, 5.5], [10.5, 10.5]) },
  { name: "dice-3", shapes: die([5.5, 5.5], [8, 8], [10.5, 10.5]) },
  { name: "dice-4", aliases: ["inspection-panel"], shapes: die([5.5, 5.5], [10.5, 5.5], [5.5, 10.5], [10.5, 10.5]) },
  { name: "dice-5", shapes: die([5.5, 5.5], [10.5, 5.5], [8, 8], [5.5, 10.5], [10.5, 10.5]) },
  { name: "dice-6", shapes: die([5.5, 5], [10.5, 5], [5.5, 8], [10.5, 8], [5.5, 11], [10.5, 11]) },
  {
    name: "dices",
    note: "Stacked like copy: the back die ends on the front one's edges",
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
      dot(8, 8),
      dot(11.5, 11.5),
    ],
  },
  {
    name: "playing-card",
    shapes: [
      { type: "rect", x: 3.25, y: 1.75, w: 9.5, h: 12.5, r: 2 },
      {
        type: "line",
        points: [
          [8, 5.25],
          [10.25, 8],
          [8, 10.75],
          [5.75, 8],
        ],
        closed: true,
        radius: 0.5,
      },
    ],
  },
  {
    name: "playing-cards",
    aliases: ["playing-cards-fan"],
    shapes: [
      { type: "rect", x: 5.75, y: 3.75, w: 8.5, h: 10.5, r: 2 },
      // The back card keeps the full corner radius and stops on the front card's edge
      {
        type: "path",
        d: "M5.75 12.25 H3.75 A2 2 0 0 1 1.75 10.25 V3.75 A2 2 0 0 1 3.75 1.75 H8.25 A2 2 0 0 1 10.25 3.75",
      },
      {
        type: "line",
        points: [
          [10, 6.75],
          [11.75, 9],
          [10, 11.25],
          [8.25, 9],
        ],
        closed: true,
        radius: 0.5,
      },
    ],
  },
  {
    name: "diamond-plus",
    shapes: [...diamond, line([8, 5.75], [8, 10.25]), line([5.75, 8], [10.25, 8])],
  },
  {
    name: "diamond-minus",
    shapes: [...diamond, line([5.75, 8], [10.25, 8])],
  },
  {
    name: "gamepad",
    shapes: [
      { type: "rect", x: 1.75, y: 3.25, w: 12.5, h: 9.5, r: 3 },
      line([5.25, 6.5], [5.25, 9.5]),
      line([3.75, 8], [6.75, 8]),
      markDot(9.5, 9.25),
      markDot(11.75, 6.75),
    ],
  },
  {
    name: "joystick",
    shapes: [
      { type: "rect", x: 2.25, y: 10.25, w: 11.5, h: 4, r: 1.5 },
      { ...line([8, 6.75], [8, 10.25]), part: "stick" },
      { type: "circle", cx: 8, cy: 4.25, r: 2.5, part: "stick" },
    ],
  },
  {
    name: "chess-pawn",
    shapes: [
      { type: "circle", cx: 8, cy: 4.25, r: 2.25 },
      // The neck starts on the head's outline
      { type: "path", d: "M6.5 5.93 V7.75 C6.5 9.5 5.75 10.75 5 11.75 H11 C10.25 10.75 9.5 9.5 9.5 7.75 V5.93" },
      line([3.75, 14.25], [12.25, 14.25]),
    ],
  },
  {
    name: "toy-brick",
    shapes: nudge(
      [
        { type: "rect", x: 1.75, y: 6.25, w: 12.5, h: 7.5, r: 2 },
        {
          type: "line",
          points: [
            [3.5, 6.25],
            [3.5, 3.75],
            [6.5, 3.75],
            [6.5, 6.25],
          ],
          radius: 0.75,
        },
        {
          type: "line",
          points: [
            [9.5, 6.25],
            [9.5, 3.75],
            [12.5, 3.75],
            [12.5, 6.25],
          ],
          radius: 0.75,
        },
      ],
      0,
      -0.75,
    ),
  },

  // Adventure
  {
    name: "gem",
    shapes: [
      {
        type: "line",
        points: [
          [4.75, 2.75],
          [11.25, 2.75],
          [14.25, 6.25],
          [8, 13.75],
          [1.75, 6.25],
        ],
        closed: true,
        radius: 1,
      },
      line([1.75, 6.25], [14.25, 6.25]),
      // Two lines, each ending on the tip, so they join the outline's rounded point
      line([5.75, 6.25], [8, 13.75]),
      line([10.25, 6.25], [8, 13.75]),
    ],
  },
  {
    name: "ghost",
    shapes: [
      {
        type: "path",
        d: "M3 14.25 V7.25 A5 5 0 0 1 13 7.25 V14.25 L11.33 13 L9.67 14.25 L8 13 L6.33 14.25 L4.67 13 Z",
      },
      markDot(6.25, 7.25),
      markDot(9.75, 7.25),
    ],
  },
  {
    name: "skull",
    shapes: [
      {
        type: "path",
        d: "M5 14.25 V12.25 C3.25 11.25 2.25 9.5 2.25 7.5 A5.75 5.75 0 0 1 13.75 7.5 C13.75 9.5 12.75 11.25 11 12.25 V14.25 Z",
      },
      markDot(5.75, 7.75),
      markDot(10.25, 7.75),
      line([8, 11.75], [8, 14.25]),
    ],
  },
  {
    name: "tombstone",
    shapes: [
      { type: "path", d: "M3.25 14.25 V7 A4.75 4.75 0 0 1 12.75 7 V14.25" },
      line([1.75, 14.25], [14.25, 14.25]),
      line([8, 5], [8, 10.5]),
      line([6.25, 6.75], [9.75, 6.75]),
    ],
  },
  {
    name: "sword",
    shapes: [
      {
        type: "line",
        points: [
          [9, 11.5],
          [2.25, 4.75],
          [2.25, 2.25],
          [4.75, 2.25],
          [11.5, 9],
        ],
        radius: 0.75,
      },
      line([7.5, 13], [13, 7.5]),
      line([10.25, 10.25], [13.25, 13.25]),
      line([12.25, 14.25], [14.25, 12.25]),
    ],
  },
  {
    name: "bomb",
    shapes: [
      { type: "circle", cx: 7, cy: 9.5, r: 4.75 },
      { ...line([10.36, 6.14], [12, 4.5]), part: "fuse" },
      { type: "path", d: "M12 4.5 C12.25 3 13 2.25 14.25 2", part: "fuse" },
    ],
  },
  {
    name: "coins",
    note: "The front coin cuts the back one",
    shapes: [
      { type: "path", d: "M5.34 5.34 A4.5 4.5 0 1 1 10.66 10.66" },
      { type: "circle", cx: 6.25, cy: 9.75, r: 4.5, cut: "around" },
    ],
  },
  {
    name: "infinity",
    shapes: [
      {
        type: "path",
        d: "M8 8 C6.75 6 5.75 5.25 4.5 5.25 A2.75 2.75 0 0 0 4.5 10.75 C5.75 10.75 6.75 10 8 8 C9.25 6 10.25 5.25 11.5 5.25 A2.75 2.75 0 0 1 11.5 10.75 C10.25 10.75 9.25 10 8 8 Z",
      },
    ],
  },
  {
    name: "backpack",
    shapes: [
      { type: "rect", x: 3.25, y: 4.25, w: 9.5, h: 10, r: 2.5 },
      {
        type: "line",
        points: [
          [6, 4.25],
          [6, 1.75],
          [10, 1.75],
          [10, 4.25],
        ],
        radius: 1,
      },
      {
        type: "line",
        points: [
          [5.75, 14.25],
          [5.75, 10.25],
          [10.25, 10.25],
          [10.25, 14.25],
        ],
        radius: 1,
      },
    ],
  },
  {
    name: "tic-tac-toe",
    shapes: [
      line([5.75, 1.75], [5.75, 14.25]),
      line([10.25, 1.75], [10.25, 14.25]),
      line([1.75, 5.75], [14.25, 5.75]),
      line([1.75, 10.25], [14.25, 10.25]),
    ],
  },
  {
    name: "gamepad-directional",
    shapes: [
      {
        type: "line",
        points: [
          [6.25, 1.75],
          [9.75, 1.75],
          [9.75, 6.25],
          [14.25, 6.25],
          [14.25, 9.75],
          [9.75, 9.75],
          [9.75, 14.25],
          [6.25, 14.25],
          [6.25, 9.75],
          [1.75, 9.75],
          [1.75, 6.25],
          [6.25, 6.25],
        ],
        closed: true,
        radius: 1,
      },
    ],
  },

  // --- Round 2
  {
    name: "ad",
    shapes: [
      { type: "rect", x: 1.75, y: 3.25, w: 12.5, h: 9.5, r: 2 },
      // The A's apex is a sharp tip, and the A is as wide as the D so it doesn't look smaller
      line([3.5, 10.25], [5.5, 5.75], [7.5, 10.25]),
      line([4.25, 8.75], [6.75, 8.75]),
      { type: "path", d: "M9.5 5.75 H10.25 A2.25 2.25 0 0 1 10.25 10.25 H9.5 Z" },
    ],
  },
  { name: "captions-off", shapes: [...captions, slash] },
  { name: "cards", shapes: cardPair },
  {
    name: "chess-rook",
    shapes: [
      {
        type: "line",
        points: [
          [4.75, 2.25],
          [7, 2.25],
          [7, 3.75],
          [9, 3.75],
          [9, 2.25],
          [11.25, 2.25],
          [11.25, 4.75],
          [10, 5.75],
          [10, 9.5],
          [11.25, 11.75],
          [4.75, 11.75],
          [6, 9.5],
          [6, 5.75],
          [4.75, 4.75],
        ],
        closed: true,
        radius: 0.5,
      },
      chessBase,
    ],
  },
  {
    name: "chess-king",
    shapes: [
      line([8, 1.75], [8, 5.75]),
      line([6.75, 3], [9.25, 3]),
      { type: "path", d: "M5 5.75 H11 L9.75 8.75 C9.75 10 10.25 11 11.25 11.75 H4.75 C5.75 11 6.25 10 6.25 8.75 Z" },
      chessBase,
    ],
  },
  {
    name: "chess-queen",
    note: "chess-king's body under a crown of three points, a ball above each point",
    shapes: [
      markDot(4.5, 2.75),
      markDot(8, 2.25),
      markDot(11.5, 2.75),
      {
        type: "path",
        d: "M4.5 4.75 L6.25 6.75 L8 4.25 L9.75 6.75 L11.5 4.75 L9.75 8.75 C9.75 10 10.25 11 11.25 11.75 H4.75 C5.75 11 6.25 10 6.25 8.75 Z",
      },
      chessBase,
    ],
  },
  {
    name: "chess-bishop",
    shapes: [
      {
        type: "path",
        d: "M8 2.25 C10 3.75 10.75 5.25 10.75 6.5 C10.75 7.75 9.75 8.75 8 8.75 C6.25 8.75 5.25 7.75 5.25 6.5 C5.25 5.25 6 3.75 8 2.25 Z",
      },
      line([9, 4.5], [7.75, 5.75]),
      { type: "path", d: "M6.5 8.5 C6.5 10 5.75 11 5 11.75 H11 C10.25 11 9.5 10 9.5 8.5" },
      chessBase,
    ],
  },
  {
    name: "chess-knight",
    shapes: [
      {
        type: "path",
        d: "M5 11.75 H11.25 C11.5 8.75 12.25 7.5 11.75 5.25 C11.35 3.4 9.9 2.25 8.25 2.25 H7.25 L3.5 6.25 C3.1 6.7 3.25 7.4 3.8 7.6 L4.6 7.9 C5.1 8.05 5.6 7.9 5.95 7.5 L7 6.5 C7.25 8.5 5.25 9.75 5 11.75 Z",
      },
      chessBase,
    ],
  },
  { name: "clapperboard", shapes: clapperboard },
  {
    name: "clapperboard-play",
    shapes: [
      ...clapperboard,
      {
        type: "line",
        points: [
          [6.75, 8.25],
          [10, 9.875],
          [6.75, 11.5],
        ],
        closed: true,
        solid: true,
        radius: radiusFor(3.25, 0.2),
      },
    ],
  },
  { name: "gif", shapes: gifLetters },
  {
    name: "goal",
    shapes: [
      { type: "path", d: "M5.86 2.13 A6.25 6.25 0 1 0 14.16 6.91" },
      { type: "path", d: "M6.14 5.34 A3.25 3.25 0 1 0 11.05 6.89" },
      line([8, 8], [8, 1.75]),
      {
        type: "line",
        points: [
          [8, 1.75],
          [12.75, 3.75],
          [8, 5.75],
        ],
        closed: true,
        radius: 0.5,
        radii: [0, undefined, 0],
        part: "flag",
      },
    ],
  },
  {
    name: "replay",
    note: "rotate-ccw with a smaller solid play mark centered in the ring (its centroid a touch right, like any play mark), 1 clear of the arrowhead",
    shapes: [
      ...shapesOf(arrowsIcons, "rotate-ccw"),
      {
        type: "line",
        points: [
          [7.25, 6.25],
          [9.75, 8],
          [7.25, 9.75],
        ],
        closed: true,
        solid: true,
        radius: radiusFor(3.5, 0.2),
      },
    ],
  },
  {
    name: "metronome",
    shapes: [
      {
        type: "line",
        points: [
          [6.5, 2],
          [9.5, 2],
          [12.75, 14],
          [3.25, 14],
        ],
        closed: true,
        radius: 1,
      },
      line([4.25, 11], [11.75, 11]),
      { ...line([8, 11], [12.75, 4]), cut: "around", part: "pendulum" },
    ],
  },
  {
    name: "movie-reel",
    shapes: [
      ring,
      markDot(8, 4.75),
      markDot(8, 11.25),
      markDot(4.75, 8),
      markDot(11.25, 8),
      line([8, 14.25], [14.25, 14.25]),
    ],
  },
  {
    name: "podcast",
    shapes: [
      // Center, inner and outer ring 2.5 apart, so both gaps are the same
      { type: "circle", cx: 8, cy: 8, r: 1.25 },
      { type: "path", d: "M5.35 10.65 A3.75 3.75 0 1 1 10.65 10.65", part: "wave" },
      { type: "path", d: "M3.21 12.02 A6.25 6.25 0 1 1 12.79 12.02", part: "wave" },
      line([8, 9.25], [8, 14.25]),
    ],
  },
  { name: "record", shapes: [ring, { type: "circle", cx: 8, cy: 8, r: 3, fill: true }] },
  {
    name: "volume-disabled",
    shapes: [volumeBody, ...badges.ban],
  },
]
