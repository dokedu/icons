import { coreIcons } from "./core.ts"
// Time: calendars, clocks and timers
import type { IconDraft, IconShape, Point } from "./engine.ts"
import { badges, markDot, line, ring, shapesOf } from "./kit.ts"

const r2 = (value: number) => Math.round(value * 100) / 100

const slash: IconShape = { ...line([2.75, 13.25], [13.25, 2.75]), part: "slash", cut: "left" }

// Calendar: the core calendar's frame, header and rings
const calendar: IconShape[] = shapesOf(coreIcons, "calendar")

// Clock: the core ring and two straight hands that meet at the center: a minute hand at 12, the length of the core
// clock's, and a short hour hand (2.25) so the two stay apart pointing at `hour`. Separate lines, so the center stays crisp at 16px.
const clockHands = (hour: number): IconShape[] => {
  const angle = (hour * Math.PI) / 6
  const end: Point = [r2(8 + Math.sin(angle) * 2.25), r2(8 - Math.cos(angle) * 2.25)]
  return [
    { ...line([8, 4.75], [8, 8]), part: "hands" },
    { ...line([8, 8], end), part: "hands" },
  ]
}
// Hands that stay clear of a bottom-right badge
const badgeClock: IconShape[] = [ring, ...clockHands(8)]

const timer: IconShape[] = [
  { type: "circle", cx: 8, cy: 9.25, r: 5 },
  line([6.25, 1.75], [9.75, 1.75]),
  { ...line([8, 9.25], [10, 7.25]), part: "hands" },
]

// An arc clockwise from `from` to `to` degrees (0 is 3 o'clock) around `cx`, `cy`
const arc = (cx: number, cy: number, r: number, from: number, to: number): IconShape => {
  const at = (deg: number) => {
    const angle = (deg * Math.PI) / 180
    return `${r2(cx + Math.cos(angle) * r)} ${r2(cy + Math.sin(angle) * r)}`
  }
  return { type: "path", d: `M${at(from)} A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${at(to)}` }
}
// The right half solid, the left half in dashes 3 apart: time running out
const fadingRing = (cx: number, cy: number, r: number, dashes: number): IconShape[] => {
  const gap = (3 / r) * (180 / Math.PI)
  const dash = (180 - gap * (dashes + 1)) / dashes
  return [
    arc(cx, cy, r, -90, 90),
    ...Array.from({ length: dashes }, (_, index) => {
      const from = 90 + gap + index * (dash + gap)
      return arc(cx, cy, r, r2(from), r2(from + dash))
    }),
  ]
}
const coreShapes = (name: string): IconShape[] => coreIcons.find((icon) => icon.name === name)!.shapes
const timerButton = timer[1]!
const timerHand = timer[2]!

export const timeIcons: IconDraft[] = [
  // Calendars
  { name: "calendar-1", shapes: [...calendar, line([6.75, 10], [8, 9], [8, 12.25])] },
  { name: "calendar-minus", aliases: ["calendar-minus-2"], shapes: [...calendar, ...badges.minus] },
  { name: "calendar-x", aliases: ["calendar-x-2"], shapes: [...calendar, ...badges.x] },
  {
    name: "calendar-chevrons-left",
    shapes: [...calendar, line([7.5, 8.75], [5.5, 10.5], [7.5, 12.25]), line([10.5, 8.75], [8.5, 10.5], [10.5, 12.25])],
  },
  {
    name: "calendar-chevrons-right",
    shapes: [...calendar, line([5.5, 8.75], [7.5, 10.5], [5.5, 12.25]), line([8.5, 8.75], [10.5, 10.5], [8.5, 12.25])],
  },
  {
    name: "calendar-days",
    shapes: [...calendar, markDot(5, 10.5), markDot(8, 10.5), markDot(11, 10.5)],
  },
  { name: "calendar-arrow-down", shapes: [...calendar, ...badges.down] },
  { name: "calendar-arrow-up", shapes: [...calendar, ...badges.up] },
  { name: "calendar-arrow-left", shapes: [...calendar, ...badges.left] },
  { name: "calendar-arrow-right", shapes: [...calendar, ...badges.right] },
  {
    name: "calendar-search",
    shapes: [...calendar, ...badges.search],
  },
  { name: "calendar-off", shapes: [...calendar, slash] },
  {
    name: "calendar-fold",
    shapes: [
      {
        type: "line",
        points: [
          [1.75, 2.75],
          [14.25, 2.75],
          [14.25, 10.25],
          [10.25, 14.25],
          [1.75, 14.25],
        ],
        closed: true,
        radius: 2.5,
        radii: [undefined, undefined, 0.5, 0.5],
      },
      {
        type: "line",
        points: [
          [10.25, 14.25],
          [10.25, 10.25],
          [14.25, 10.25],
        ],
        radius: 1,
      },
      line([1.75, 6.75], [14.25, 6.75]),
      line([5.25, 1.75], [5.25, 4]),
      line([10.75, 1.75], [10.75, 4]),
    ],
  },

  // Clocks
  ...Array.from({ length: 12 }, (_, index) => ({
    name: `clock-${index + 1}`,
    shapes: [ring, ...clockHands(index + 1)],
  })),
  { name: "clock-plus", shapes: [...badgeClock, ...badges.plus] },
  { name: "clock-check", shapes: [...badgeClock, ...badges.check] },
  { name: "clock-arrow-down", shapes: [...badgeClock, ...badges.down] },
  { name: "clock-arrow-up", shapes: [...badgeClock, ...badges.up] },
  { name: "clock-arrow-left", shapes: [...badgeClock, ...badges.left] },
  { name: "clock-arrow-right", shapes: [...badgeClock, ...badges.right] },
  { name: "timer", shapes: timer },
  {
    name: "timer-off",
    shapes: [
      ...timer,
      {
        ...slash,
        points: [
          [3.25, 13.25],
          [13.75, 2.75],
        ],
      },
    ],
  },
  {
    name: "watch",
    shapes: [
      { type: "circle", cx: 8, cy: 8, r: 4.25 },
      { type: "path", d: "M5.45 4.6 L6 1.75 H10 L10.55 4.6" },
      { type: "path", d: "M5.45 11.4 L6 14.25 H10 L10.55 11.4" },
      {
        type: "line",
        points: [
          [8, 6],
          [8, 8],
          [9.25, 9],
        ],
        radius: 0.5,
        part: "hands",
      },
    ],
  },

  // Round two
  {
    name: "calendars",
    // The one behind is offset the same 2.5 left and down, and its line ends where its own corners would start
    shapes: [
      { type: "rect", x: 4.25, y: 2.75, w: 10, h: 9, r: 2 },
      line([4.25, 6], [14.25, 6]),
      line([7.25, 1.75], [7.25, 3.75]),
      line([11.25, 1.75], [11.25, 3.75]),
      {
        type: "line",
        points: [
          [1.75, 5.25],
          [1.75, 14.25],
          [11.75, 14.25],
        ],
        radius: 2,
      },
    ],
  },
  {
    name: "clock-fading",
    shapes: [...fadingRing(8, 8, 6.25, 3), ...coreShapes("clock").slice(1)],
  },
  {
    name: "hourglass-start",
    shapes: [coreShapes("hourglass")[0]!, { ...line([7, 4.5], [9, 4.5]), part: "sand" }],
  },
  {
    name: "sleeping-time",
    shapes: [
      ...coreShapes("moon"),
      {
        type: "line",
        points: [
          [9.75, 2.75],
          [12.75, 2.75],
          [9.75, 5.75],
          [12.75, 5.75],
        ],
        part: "z",
      },
    ],
  },
  {
    name: "timer-reset",
    shapes: [
      {
        type: "path",
        d: "M3.02 8.8 A5 5 0 1 1 8 14.25 C6.59 14.25 5.23 13.66 4.23 12.7 L3 11.5",
        part: "arrow",
      },
      { ...line([3, 14.25], [3, 11.5], [5.75, 11.5]), part: "arrow" },
      timerButton,
      timerHand,
    ],
  },
]
