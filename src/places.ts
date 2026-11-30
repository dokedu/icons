import { coreIcons } from "./core.ts"
// Home, buildings, transport and travel
import { round, type IconDraft, type IconShape, type Point } from "./engine.ts"
import { badges, markDot, line, nudge, octagonOutline, ring, shapesOf } from "./kit.ts"

// Vehicles share one wheel: a ring on the chassis line, which stops flush at the ring's outer edge so the round cap
// lands on the ring's centerline, not in its hole
const wheelY = 11
const wheelR = 1.75
const wheelReach = wheelR + 0.75
const wheelXs = [4.75, 11.25]
const wheel = (cx: number): IconShape => ({ type: "circle", cx, cy: wheelY, r: wheelR, part: "wheel" })
/**
 * A side-view vehicle: `outline` runs from the rear bottom corner over the top to the front bottom corner (both at
 * wheelY), the chassis fills in between the wheels. `radii` rounds single outline corners differently.
 */
export function vehicle(
  outline: Point[],
  radius: number,
  wheels: number[] = wheelXs,
  radii: (number | undefined)[] = [],
): IconShape[] {
  const first = wheels[0]!
  const last = wheels.at(-1)!
  const points: Point[] = [[first - wheelReach, wheelY], ...outline, [last + wheelReach, wheelY]]
  // The short stubs that meet the wheels turn tight, the rest follow `radius`
  const corners = points.map((_, index) => (index === 1 || index === points.length - 2 ? 0.5 : radii[index - 1]))
  const chassis = wheels
    .slice(1)
    .map((x, index) => line([wheels[index]! + wheelReach, wheelY], [x - wheelReach, wheelY]))
  return [{ type: "line", points, radius, radii: corners }, ...chassis, ...wheels.map(wheel)]
}
/** The van's outline, shared with the ambulance */
export const vanOutline: Point[] = [
  [1.75, wheelY],
  [1.75, 3.25],
  [9.75, 3.25],
  [14.25, 7.75],
  [14.25, wheelY],
]
// Fuel and EV pumps share their body, base and hose, so both stand on the same width
const pumpBody: IconShape = {
  type: "line",
  points: [
    [2.75, 14.25],
    [2.75, 1.75],
    [9.75, 1.75],
    [9.75, 14.25],
  ],
  radius: 2,
}
const pumpBase = line([1.75, 14.25], [10.75, 14.25])
const pumpHose: IconShape = {
  type: "path",
  d: "M9.75 8 H10.75 A1.25 1.25 0 0 1 12 9.25 V11.5 A1.125 1.125 0 0 0 14.25 11.5 V5.25 L12.5 3.5",
  part: "hose",
}
/** A gauge's hub, bigger than a dot so it holds the needle */
const gaugeHub = (cx: number, cy: number): IconShape => ({ type: "circle", cx, cy, r: 1.5, fill: true })
// Turns points around a pivot, for the tilted parasol
const rotate = (points: Point[], deg: number, [px, py]: Point): Point[] => {
  const angle = (deg * Math.PI) / 180
  return points.map(
    ([x, y]) =>
      [
        round(px + (x - px) * Math.cos(angle) - (y - py) * Math.sin(angle)),
        round(py + (x - px) * Math.sin(angle) + (y - py) * Math.cos(angle)),
      ] as Point,
  )
}

// Shared bases, so each family's variants keep the same geometry
export const briefcaseBody: IconShape = { type: "rect", x: 1.75, y: 4.75, w: 12.5, h: 9, r: 2.5 }
export const briefcaseHandle: IconShape = {
  type: "path",
  d: "M5.5 4.75 V3.25 A1 1 0 0 1 6.5 2.25 H9.5 A1 1 0 0 1 10.5 3.25 V4.75",
}
const homeOutline: IconShape = {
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
}
// The ticket from core.ts: outline with a notch in each short side, and the two-dash perforation. Variants are the
// plain ticket plus a badge, like core's.
const ticketOutline: IconShape = shapesOf(coreIcons, "ticket")[0]!
const ticket: IconShape[] = shapesOf(coreIcons, "ticket")
const doorFrame: IconShape = {
  type: "line",
  points: [
    [3.25, 14.25],
    [3.25, 1.75],
    [12.75, 1.75],
    [12.75, 14.25],
  ],
  radius: 2,
}
const planeTop: IconShape = {
  type: "path",
  d: "M8 1.75 C8.75 1.75 9.25 2.5 9.25 3.5 V6.5 L14.25 9.5 V11 L9.25 9.5 V12 L10.75 13.25 V14.25 L8 13.5 L5.25 14.25 V13.25 L6.75 12 V9.5 L1.75 11 V9.5 L6.75 6.5 V3.5 C6.75 2.5 7.25 1.75 8 1.75 Z",
}

const brickWall: IconShape[] = [
  { type: "rect", x: 1.75, y: 2.75, w: 12.5, h: 10.5, r: 2.5 },
  line([1.75, 6.25], [14.25, 6.25]),
  line([1.75, 9.75], [14.25, 9.75]),
  line([8, 2.75], [8, 6.25]),
  line([5, 6.25], [5, 9.75]),
  line([11, 6.25], [11, 9.75]),
  line([8, 9.75], [8, 13.25]),
]
const complex: IconShape[] = [
  {
    type: "line",
    points: [
      [4.75, 14.25],
      [4.75, 1.75],
      [11.25, 1.75],
      [11.25, 14.25],
    ],
    radius: 1.5,
  },
  // The wings keep 3 to the middle building's walls, so it's as wide as they allow
  {
    type: "line",
    points: [
      [4.75, 6.5],
      [1.75, 6.5],
      [1.75, 14.25],
      [14.25, 14.25],
      [14.25, 6.5],
      [11.25, 6.5],
    ],
    radius: 1.5,
  },
  // Three small square windows stacked up the middle building
  { type: "rect", x: 7.25, y: 3.75, w: 1.5, h: 1.5, r: 0.25, fill: true },
  { type: "rect", x: 7.25, y: 6.5, w: 1.5, h: 1.5, r: 0.25, fill: true },
  { type: "rect", x: 7.25, y: 9.25, w: 1.5, h: 1.5, r: 0.25, fill: true },
]

export const placesIcons: IconDraft[] = [
  // Bags and travel
  { name: "briefcase", shapes: [briefcaseBody, briefcaseHandle] },
  { name: "briefcase-business", shapes: [briefcaseBody, briefcaseHandle, line([1.75, 8.75], [14.25, 8.75])] },
  { name: "briefcase-plus", shapes: [briefcaseBody, briefcaseHandle, ...badges.plus] },
  {
    name: "luggage",
    shapes: nudge(
      [
        { type: "rect", x: 3.75, y: 4.25, w: 8.5, h: 9.5, r: 2 },
        { type: "path", d: "M6.25 4.25 V2.75 A1 1 0 0 1 7.25 1.75 H8.75 A1 1 0 0 1 9.75 2.75 V4.25" },
        line([6.5, 7.25], [6.5, 10.75]),
        line([9.5, 7.25], [9.5, 10.75]),
      ],
      0,
      0.25,
    ),
  },
  { name: "ticket-plus", shapes: [...ticket, ...badges.plus] },
  { name: "ticket-minus", shapes: [...ticket, ...badges.minus] },
  { name: "ticket-x", shapes: [...ticket, ...badges.x] },
  { name: "ticket-check", shapes: [...ticket, ...badges.check] },
  {
    // No tear line, so the percent sign sits centered in the ticket
    name: "ticket-percent",
    shapes: [ticketOutline, line([9.75, 5.5], [6.25, 10.5]), markDot(6.5, 6), markDot(9.5, 10)],
  },
  { name: "plane", shapes: [planeTop] },

  // Home
  // core's home without its door: the outline the house variants share
  { name: "house-empty", shapes: [homeOutline] },
  {
    name: "house-plus",
    shapes: [homeOutline, ...badges.plus],
  },
  {
    name: "house-heart",
    shapes: [
      homeOutline,
      {
        type: "path",
        d: "M8 11.5 C8 11.5 5 9.75 5 7.75 C5 6.85 5.7 6.25 6.5 6.25 C7.1 6.25 7.6 6.55 8 7.05 C8.4 6.55 8.9 6.25 9.5 6.25 C10.3 6.25 11 6.85 11 7.75 C11 9.75 8 11.5 8 11.5 Z",
      },
    ],
  },
  {
    name: "door-closed",
    shapes: [doorFrame, line([1.75, 14.25], [14.25, 14.25]), markDot(9.75, 8.5)],
  },
  {
    name: "door-open",
    note: "Frame, the leaf swung toward you with its knob side on the right, floor on both sides",
    shapes: [
      {
        type: "line",
        points: [
          [9.5, 2.75],
          [12.25, 2.75],
          [12.25, 13.5],
        ],
        radius: 1.25,
      },
      {
        type: "line",
        points: [
          [3.75, 13.5],
          [3.75, 3.75],
          [9.5, 1.75],
          [9.5, 14.25],
        ],
        closed: true,
        radii: [0.5, 1.25, 0.5, 0.5],
      },
      {
        type: "line",
        points: [
          [14.25, 13.5],
          [12.25, 13.5],
        ],
      },
      {
        type: "line",
        points: [
          [3.75, 13.5],
          [1.75, 13.5],
        ],
      },
      markDot(6, 8.5),
    ],
  },
  {
    name: "bed",
    note: "Side view: headboard post, mattress, base and a pillow marked off by one line",
    shapes: [
      {
        type: "line",
        points: [
          [1.75, 2.75],
          [1.75, 13.75],
        ],
      },
      {
        type: "line",
        points: [
          [1.75, 6.75],
          [12.25, 6.75],
          [14.25, 8.75],
          [14.25, 13.75],
        ],
        radii: [0, 2, 2],
      },
      {
        type: "line",
        points: [
          [1.75, 11],
          [14.25, 11],
        ],
      },
      {
        type: "line",
        points: [
          [5, 6.75],
          [5, 11],
        ],
      },
    ],
  },
  {
    name: "bed-double",
    shapes: [
      { type: "path", d: "M2.75 9 V4.75 A2.25 2.25 0 0 1 5 2.5 H11 A2.25 2.25 0 0 1 13.25 4.75 V9" },
      { type: "rect", x: 1.75, y: 9, w: 12.5, h: 3.5, r: 1 },
      line([4.75, 6], [7, 6]),
      line([9, 6], [11.25, 6]),
      line([3, 12.5], [3, 13.75]),
      line([13, 12.5], [13, 13.75]),
    ],
  },
  {
    name: "bed-single",
    shapes: [
      { type: "path", d: "M4.25 9 V4.75 A2.25 2.25 0 0 1 6.5 2.5 H9.5 A2.25 2.25 0 0 1 11.75 4.75 V9" },
      { type: "rect", x: 3.25, y: 9, w: 9.5, h: 3.5, r: 1 },
      line([6.75, 6], [9.25, 6]),
      line([4.5, 12.5], [4.5, 13.75]),
      line([11.5, 12.5], [11.5, 13.75]),
    ],
  },
  {
    name: "armchair",
    shapes: [
      { type: "path", d: "M4.25 7.5 V4.75 A2.25 2.25 0 0 1 6.5 2.5 H9.5 A2.25 2.25 0 0 1 11.75 4.75 V7.5" },
      {
        type: "path",
        d: "M5.5 10 V9.25 A1.875 1.875 0 0 0 1.75 9.25 V12.25 H14.25 V9.25 A1.875 1.875 0 0 0 10.5 9.25 V10 Z",
      },
      line([3.25, 12.25], [3.25, 13.75]),
      line([12.75, 12.25], [12.75, 13.75]),
    ],
  },
  {
    name: "sofa",
    shapes: nudge(
      [
        { type: "path", d: "M3.75 8.1 V6 A2 2 0 0 1 5.75 4 H10.25 A2 2 0 0 1 12.25 6 V8.1" },
        {
          type: "path",
          d: "M4.75 10.25 V9.5 A1.5 1.5 0 0 0 1.75 9.5 V12.75 H14.25 V9.5 A1.5 1.5 0 0 0 11.25 9.5 V10.25 Z",
        },
        line([8, 10.25], [8, 12.75]),
      ],
      0,
      -0.5,
    ),
  },
  {
    name: "rocking-chair",
    shapes: nudge(
      [
        {
          type: "line",
          points: [
            [3.75, 2.25],
            [5.5, 8.75],
            [11.75, 8.75],
          ],
          radius: 1,
        },
        line([5.5, 8.75], [5.5, 12.75]),
        line([10.5, 8.75], [10.5, 12.75]),
        { type: "path", d: "M2.25 11.75 A14 14 0 0 0 13.75 11.75" },
      ],
      0,
      0.5,
    ),
  },
  {
    name: "bath",
    shapes: nudge(
      [
        { type: "path", d: "M1.75 8 H14.25 V9.5 A3.5 3.5 0 0 1 10.75 13 H5.25 A3.5 3.5 0 0 1 1.75 9.5 Z" },
        { type: "path", d: "M3.75 8 V4 A1.75 1.75 0 0 1 7.25 4" },
      ],
      0,
      0.5,
    ),
  },
  {
    name: "shower-head",
    shapes: [
      { type: "path", d: "M2.75 14.25 V5.75 A3.5 3.5 0 0 1 9.75 5.75" },
      { type: "path", d: "M6.75 8.75 A3 3 0 0 1 12.75 8.75 Z" },
      markDot(7.25, 11.75),
      markDot(9.75, 11.75),
      markDot(12.25, 11.75),
    ],
  },
  {
    name: "toilet",
    shapes: [
      {
        type: "line",
        points: [
          [2.25, 7.75],
          [2.25, 1.75],
          [6.75, 1.75],
          [6.75, 7.75],
        ],
        radius: 1,
      },
      {
        type: "path",
        d: "M2.25 7.75 H13.75 C13.75 10.25 12 11.75 9.5 11.75 L10 14.25 H5 L5.5 11.5 C3.5 11 2.25 9.75 2.25 7.75 Z",
      },
    ],
  },
  {
    name: "washing-machine",
    shapes: [
      { type: "rect", x: 2.25, y: 1.75, w: 11.5, h: 12.5, r: 2.5 },
      line([2.25, 4.75], [13.75, 4.75]),
      { type: "circle", cx: 8, cy: 9.5, r: 2.5, part: "drum" },
    ],
  },
  {
    name: "shelving-unit",
    shapes: [
      {
        type: "line",
        points: [
          [2.75, 14.25],
          [2.75, 1.75],
          [13.25, 1.75],
          [13.25, 14.25],
        ],
        radius: 1.5,
      },
      line([2.75, 6], [13.25, 6]),
      line([2.75, 10.25], [13.25, 10.25]),
    ],
  },
  {
    name: "lamp",
    shapes: [
      {
        type: "line",
        points: [
          [5.25, 1.75],
          [10.75, 1.75],
          [12.75, 7.75],
          [3.25, 7.75],
        ],
        closed: true,
        radius: 1,
      },
      line([8, 7.75], [8, 14.25]),
      line([5, 14.25], [11, 14.25]),
    ],
  },
  {
    name: "lamp-floor",
    shapes: [
      {
        type: "line",
        points: [
          [6, 1.75],
          [10, 1.75],
          [11.5, 6],
          [4.5, 6],
        ],
        closed: true,
        radius: 1,
      },
      line([8, 6], [8, 14.25]),
      line([5.5, 14.25], [10.5, 14.25]),
    ],
  },
  {
    name: "lamp-ceiling",
    shapes: nudge(
      [
        line([8, 1.75], [8, 5]),
        { type: "path", d: "M2.75 10.25 A5.25 5.25 0 0 1 13.25 10.25 Z" },
        { type: "path", d: "M6.25 10.25 A1.75 1.75 0 0 0 9.75 10.25", part: "bulb" },
      ],
      0,
      1.25,
    ),
  },
  {
    name: "plant-pot",
    shapes: [
      {
        type: "line",
        points: [
          [3.75, 9.25],
          [12.25, 9.25],
          [11.25, 14.25],
          [4.75, 14.25],
        ],
        closed: true,
        radius: 1,
      },
      line([8, 9.25], [8, 5.75]),
      { type: "path", d: "M8 5.75 C8 3.5 9.75 1.75 12.25 1.75 C12.25 4 10.5 5.75 8 5.75 Z", part: "leaf" },
      { type: "path", d: "M8 5.75 C8 3.75 6.5 2.5 4.25 2.5 C4.25 4.5 5.75 5.75 8 5.75 Z", part: "leaf" },
    ],
  },
  {
    name: "bubbles",
    shapes: [
      { type: "circle", cx: 5.75, cy: 10, r: 3.5 },
      { type: "circle", cx: 11.5, cy: 4.5, r: 2 },
      { type: "circle", cx: 12.5, cy: 12, r: 1.25 },
    ],
  },

  // Buildings
  {
    name: "factory",
    shapes: [
      {
        type: "line",
        points: [
          [1.75, 14.25],
          [1.75, 7.5],
          [5.25, 9.5],
          [5.25, 7.5],
          [8.75, 9.5],
          [8.75, 7.5],
          [11.25, 9],
          [11.25, 1.75],
          [14.25, 1.75],
          [14.25, 14.25],
        ],
        closed: true,
        radius: 1,
        // The roof's teeth stay sharp so they read at 16px, the slim chimney keeps a small radius
        radii: [undefined, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.75, 0.75],
      },
      markDot(4.75, 12),
      markDot(8.25, 12),
    ],
  },
  {
    name: "store",
    shapes: [
      {
        type: "path",
        d: "M3 1.75 H13 L14.25 5.5 A1.5625 1.5625 0 0 1 11.125 5.5 A1.5625 1.5625 0 0 1 8 5.5 A1.5625 1.5625 0 0 1 4.875 5.5 A1.5625 1.5625 0 0 1 1.75 5.5 Z",
        part: "awning",
      },
      {
        type: "line",
        points: [
          [2.75, 7],
          [2.75, 14.25],
          [13.25, 14.25],
          [13.25, 7],
        ],
        radius: 2,
      },
      {
        type: "line",
        points: [
          [6.25, 14.25],
          [6.25, 10.5],
          [9.75, 10.5],
          [9.75, 14.25],
        ],
        radius: 1,
      },
    ],
  },
  {
    // A schoolhouse: a wide hall, wider and lower than a house, with a flag on the gable
    name: "school",
    shapes: [
      {
        type: "line",
        points: [
          [1.75, 14.25],
          [1.75, 9.25],
          [8, 5.5],
          [14.25, 9.25],
          [14.25, 14.25],
        ],
        closed: true,
        radius: 1.5,
      },
      {
        type: "line",
        points: [
          [6.75, 14.25],
          [6.75, 11.25],
          [9.25, 11.25],
          [9.25, 14.25],
        ],
        radius: 0.75,
      },
      {
        type: "line",
        points: [
          [8, 5.5],
          [8, 1.75],
          [11.25, 1.75],
          [11.25, 3.75],
          [8, 3.75],
        ],
        radius: 0.5,
        radii: [undefined, 0, 0.5, 0.5],
        part: "flag",
      },
    ],
  },
  {
    name: "concierge-bell",
    shapes: nudge(
      [
        { type: "path", d: "M2.75 11 A5.25 5.25 0 0 1 13.25 11" },
        line([8, 5.75], [8, 3.25]),
        { ...line([6.5, 3.25], [9.5, 3.25]), part: "button" },
        line([1.75, 11], [14.25, 11]),
      ],
      0,
      0.75,
    ),
  },
  {
    name: "church",
    shapes: [
      {
        type: "line",
        points: [
          [3.25, 14.25],
          [3.25, 8.5],
          [8, 5],
          [12.75, 8.5],
          [12.75, 14.25],
        ],
        closed: true,
        radius: 1.5,
      },
      line([8, 5], [8, 1.75]),
      line([6.5, 3.25], [9.5, 3.25]),
      { type: "path", d: "M6.5 14.25 V11.75 A1.5 1.5 0 0 1 9.5 11.75 V14.25" },
    ],
  },
  {
    name: "mosque",
    shapes: [
      { type: "path", d: "M4.75 9.25 C3.25 7.75 3.75 5.5 8 2 C12.25 5.5 12.75 7.75 11.25 9.25" },
      { type: "rect", x: 2.75, y: 9.25, w: 10.5, h: 5, r: 1.5 },
    ],
  },
  {
    name: "castle",
    shapes: [
      {
        type: "line",
        points: [
          [2.25, 14.25],
          [2.25, 2.25],
          [5.75, 2.25],
          [5.75, 4.75],
          [10.25, 4.75],
          [10.25, 2.25],
          [13.75, 2.25],
          [13.75, 14.25],
        ],
        closed: true,
        radius: 0.75,
      },
      { type: "path", d: "M6.25 14.25 V11.25 A1.75 1.75 0 0 1 9.75 11.25 V14.25", part: "door" },
    ],
  },
  {
    name: "warehouse",
    shapes: nudge(
      [
        {
          type: "line",
          points: [
            [1.75, 14.25],
            [1.75, 5.75],
            [8, 2.25],
            [14.25, 5.75],
            [14.25, 14.25],
          ],
          radius: 1.5,
        },
        {
          type: "line",
          points: [
            [4.75, 14.25],
            [4.75, 8.75],
            [11.25, 8.75],
            [11.25, 14.25],
          ],
          radius: 1,
          part: "door",
        },
        line([4.75, 11.5], [11.25, 11.5]),
      ],
      0,
      -0.25,
    ),
  },
  {
    name: "tent",
    // Two poles cross at the ridge and poke out above it, at a 2:3 slope so every end sits on a quarter unit
    shapes: [
      line([2.25, 13.5], [9.75, 2.25]),
      line([13.75, 13.5], [6.25, 2.25]),
      line([2.25, 13.5], [13.75, 13.5]),
      {
        type: "line",
        points: [
          [5.75, 13.5],
          [8, 9],
          [10.25, 13.5],
        ],
        radius: 0.5,
        part: "door",
      },
    ],
  },
  {
    name: "lighthouse",
    shapes: [
      {
        type: "line",
        points: [
          [5.5, 6.25],
          [10.5, 6.25],
          [11.75, 14.25],
          [4.25, 14.25],
        ],
        closed: true,
        radius: 0.75,
      },
      {
        type: "line",
        points: [
          [6, 6.25],
          [6, 3.5],
          [8, 1.75],
          [10, 3.5],
          [10, 6.25],
        ],
        radius: 0.5,
      },
      line([5, 10.25], [11, 10.25]),
      { ...line([1.75, 4], [3.5, 4]), part: "rays" },
      { ...line([12.5, 4], [14.25, 4]), part: "rays" },
    ],
  },
  {
    name: "bridge",
    note: "From the designer's sketch, compact: towers through the deck, a sagging cable, side cables, hangers ending on the cable",
    shapes: [
      {
        type: "line",
        points: [
          [4.25, 3.5],
          [4.25, 13],
        ],
      },
      {
        type: "line",
        points: [
          [11.75, 3.5],
          [11.75, 13],
        ],
      },
      {
        type: "line",
        points: [
          [1.75, 10.5],
          [14.25, 10.5],
        ],
      },
      { type: "path", d: "M4.25 3.5 C6.75 8.5 9.25 8.5 11.75 3.5" },
      {
        type: "line",
        points: [
          [1.75, 7.5],
          [4.25, 3.5],
        ],
      },
      {
        type: "line",
        points: [
          [11.75, 3.5],
          [14.25, 7.5],
        ],
      },
      {
        type: "line",
        points: [
          [6.75, 6.83],
          [6.75, 10.5],
        ],
      },
      {
        type: "line",
        points: [
          [9.25, 6.83],
          [9.25, 10.5],
        ],
      },
    ],
  },
  {
    name: "brick-wall",
    shapes: brickWall,
  },
  {
    name: "fence",
    shapes: [
      line([3.25, 2.25], [3.25, 14.25]),
      line([8, 2.25], [8, 14.25]),
      line([12.75, 2.25], [12.75, 14.25]),
      line([1.75, 6], [14.25, 6]),
      line([1.75, 10.75], [14.25, 10.75]),
    ],
  },
  {
    name: "road",
    shapes: [
      line([5.5, 1.75], [2.25, 14.25]),
      line([10.5, 1.75], [13.75, 14.25]),
      line([8, 1.75], [8, 3.75]),
      line([8, 6.75], [8, 9.25]),
      line([8, 12.25], [8, 14.25]),
    ],
  },
  {
    name: "train-track",
    shapes: [
      line([4.75, 1.75], [4.75, 14.25]),
      line([11.25, 1.75], [11.25, 14.25]),
      line([2.25, 3.75], [13.75, 3.75]),
      line([2.25, 8], [13.75, 8]),
      line([2.25, 12.25], [13.75, 12.25]),
    ],
  },
  {
    name: "utility-pole",
    shapes: [line([8, 1.75], [8, 14.25]), line([2.75, 3.75], [13.25, 3.75]), line([4.25, 7.25], [11.75, 7.25])],
  },
  {
    name: "octagon-minus",
    shapes: [octagonOutline, line([5, 8], [11, 8])],
  },

  // Vehicles and travel
  {
    name: "steering-wheel",
    shapes: [
      ring,
      { type: "circle", cx: 8, cy: 8, r: 1.75 },
      line([1.75, 8], [6.25, 8]),
      line([9.75, 8], [14.25, 8]),
      line([8, 9.75], [8, 14.25]),
    ],
  },
  {
    name: "circle-gauge",
    shapes: [ring, { ...line([8, 8], [10.75, 5.25]), part: "needle" }, gaugeHub(8, 8)],
  },
  {
    name: "gauge",
    shapes: nudge(
      [
        { type: "path", d: "M3.2 12.5 A6.25 6.25 0 1 1 12.8 12.5" },
        { ...line([8, 8.5], [10.75, 5.75]), part: "needle" },
        gaugeHub(8, 8.5),
      ],
      0,
      0.75,
    ),
  },
  {
    name: "anchor",
    shapes: [
      { type: "circle", cx: 8, cy: 3.25, r: 1.5 },
      line([8, 4.75], [8, 14.25]),
      line([5.25, 7.5], [10.75, 7.5]),
      { type: "path", d: "M2.75 9.75 C2.75 12.5 5.25 14.25 8 14.25 C10.75 14.25 13.25 12.5 13.25 9.75" },
    ],
  },
  {
    name: "ship-wheel",
    shapes: [
      { type: "circle", cx: 8, cy: 8, r: 4.25 },
      { type: "circle", cx: 8, cy: 8, r: 1.5 },
      ...Array.from({ length: 8 }, (_, index): IconShape => {
        const angle = (index * Math.PI) / 4
        const at = (radius: number): [number, number] => [
          Math.round((8 + Math.cos(angle) * radius) * 100) / 100,
          Math.round((8 + Math.sin(angle) * radius) * 100) / 100,
        ]
        return line(at(4.25), at(6.25))
      }),
      line([9.5, 8], [12.25, 8]),
      line([3.75, 8], [6.5, 8]),
      line([8, 9.5], [8, 12.25]),
      line([8, 3.75], [8, 6.5]),
    ],
  },
  {
    name: "sailboat",
    shapes: nudge(
      [
        {
          type: "line",
          points: [
            [1.75, 11],
            [14.25, 11],
            [12.75, 13.75],
            [3.25, 13.75],
          ],
          closed: true,
          radius: 1,
        },
        // The mainsail's leading edge is the mast's top, the jib hangs off the mast and ends on the sail's foot
        {
          type: "line",
          points: [
            [8, 1.75],
            [12.75, 8.5],
            [8, 8.5],
          ],
          closed: true,
          radius: 0.75,
          part: "sail",
        },
        line([8, 8.5], [8, 11]),
        {
          type: "line",
          points: [
            [8, 4],
            [3.75, 8.5],
            [8, 8.5],
          ],
          radius: 0.75,
          part: "sail",
        },
      ],
      0,
      -0.5,
    ),
  },
  {
    // A steamer side on: raked bow, the bridge set back, a funnel, and a wave below so it can't pass for a cake
    name: "ship",
    shapes: [
      {
        type: "line",
        points: [
          [1.75, 7.5],
          [14.25, 7.5],
          [12, 10.75],
          [3, 10.75],
        ],
        closed: true,
        radius: 1,
        radii: [0.75, 0.5, 1, 1],
      },
      {
        type: "line",
        points: [
          [3.75, 7.5],
          [3.75, 4.75],
          [9.25, 4.75],
          [10.5, 7.5],
        ],
        radius: 1,
        radii: [undefined, 1, 1, 0],
      },
      {
        type: "line",
        points: [
          [5.25, 4.75],
          [5.75, 2],
          [8.25, 2],
          [8, 4.75],
        ],
        radius: 0.5,
        part: "funnel",
      },
      {
        type: "path",
        d: "M1.75 13.75 C2.75 13.25 3.75 13.25 4.75 13.75 C5.75 14.25 6.75 14.25 7.75 13.75 C8.75 13.25 9.75 13.25 10.75 13.75 C11.75 14.25 12.75 14.25 13.75 13.75",
        part: "wave",
      },
    ],
  },
  {
    name: "car",
    shapes: nudge(
      [
        ...vehicle(
          [
            [1.75, wheelY],
            [1.75, 8.25],
            [3.75, 7.25],
            [5.5, 3.75],
            [10.5, 3.75],
            [12.25, 7.25],
            [14.25, 8.25],
            [14.25, wheelY],
          ],
          1,
        ),
        line([3.75, 7.25], [12.25, 7.25]),
        line([8, 3.75], [8, 7.25]),
      ],
      0,
      -0.25,
    ),
  },
  {
    name: "car-front",
    shapes: [
      {
        type: "path",
        d: "M3.25 7 L4.5 3.75 C4.7 3.15 5.2 2.75 5.85 2.75 H10.15 C10.8 2.75 11.3 3.15 11.5 3.75 L12.75 7",
      },
      { type: "rect", x: 1.75, y: 7, w: 12.5, h: 4.75, r: 1.5 },
      line([3.75, 11.75], [3.75, 13.25]),
      line([12.25, 11.75], [12.25, 13.25]),
      markDot(4.75, 9.25),
      markDot(11.25, 9.25),
    ],
  },
  {
    name: "bus-front",
    shapes: [
      { type: "rect", x: 2.75, y: 1.75, w: 10.5, h: 10.5, r: 2.5 },
      line([2.75, 7], [13.25, 7]),
      markDot(5.5, 9.5),
      markDot(10.5, 9.5),
      line([5, 12.25], [5, 14.25]),
      line([11, 12.25], [11, 14.25]),
    ],
  },
  {
    name: "bus",
    shapes: [
      ...vehicle(
        [
          [1.75, wheelY],
          [1.75, 3],
          [14.25, 3],
          [14.25, wheelY],
        ],
        2,
      ),
      line([1.75, 6.75], [14.25, 6.75]),
      line([8, 3], [8, 6.75]),
    ],
  },
  {
    name: "truck",
    shapes: [
      ...vehicle(
        [
          [1.75, wheelY],
          [1.75, 3],
          [8, 3],
          [8, 5.75],
          [11.25, 5.75],
          [14.25, 8.75],
          [14.25, wheelY],
        ],
        1.5,
        wheelXs,
        [undefined, undefined, undefined, 0, 1, 1.5],
      ),
      // The cab wall drops from the step in the roof onto the chassis
      line([8, 5.75], [8, wheelY]),
    ],
  },
  {
    name: "van",
    shapes: [...vehicle(vanOutline, 2), line([10.25, 7.75], [14.25, 7.75])],
  },
  {
    name: "caravan",
    shapes: nudge(
      [
        ...vehicle(
          [
            [1.75, wheelY],
            [1.75, 2.75],
            [12.25, 2.75],
            [12.25, wheelY],
          ],
          2.5,
          [wheelXs[0]!],
        ),
        { type: "rect", x: 7, y: 5, w: 3, h: 2.5, r: 0.75 },
        line([12.25, 9.5], [14.25, 9.5]),
      ],
      0,
      0.25,
    ),
  },
  {
    name: "train-front",
    shapes: [
      { type: "rect", x: 3.25, y: 1.75, w: 9.5, h: 10, r: 2.5 },
      line([3.25, 6.5], [12.75, 6.5]),
      markDot(6, 9.25),
      markDot(10, 9.25),
      line([5.75, 11.75], [4.25, 14.25]),
      line([10.25, 11.75], [11.75, 14.25]),
    ],
  },
  {
    name: "tram-front",
    shapes: [
      { type: "rect", x: 3.25, y: 4, w: 9.5, h: 8.75, r: 2 },
      line([3.25, 7.5], [12.75, 7.5]),
      markDot(8, 10.25),
      line([5.25, 1.75], [10.75, 1.75]),
      line([8, 1.75], [8, 4]),
      line([5.5, 12.75], [4.75, 14.25]),
      line([10.5, 12.75], [11.25, 14.25]),
    ],
  },
  {
    name: "cable-car",
    shapes: [
      line([1.75, 3.75], [14.25, 1.75]),
      line([8, 2.75], [8, 5.5]),
      { type: "rect", x: 3.75, y: 5.5, w: 8.5, h: 8.5, r: 2 },
      line([3.75, 9.25], [12.25, 9.25]),
    ],
  },
  {
    name: "fuel",
    shapes: [pumpBody, line([2.75, 6.25], [9.75, 6.25]), pumpBase, pumpHose],
  },
  {
    name: "ev-charger",
    shapes: [
      pumpBody,
      pumpBase,
      {
        type: "line",
        points: [
          [7.25, 4.5],
          [5.25, 8.25],
          [7.25, 8.25],
          [5.25, 12],
        ],
        part: "bolt",
      },
      pumpHose,
    ],
  },
  // Things
  {
    name: "traffic-cone",
    // Sides at a 1:4 slope, so both stripes end on quarter units
    shapes: nudge(
      [
        {
          type: "line",
          points: [
            [4, 13.75],
            [7, 1.75],
            [9, 1.75],
            [12, 13.75],
          ],
          radius: 1,
        },
        line([1.75, 13.75], [14.25, 13.75]),
        line([6, 5.75], [10, 5.75]),
        line([5, 9.75], [11, 9.75]),
      ],
      0,
      0.25,
    ),
  },
  {
    // A beach parasol: a canopy tilted on a straight pole planted in the sand (umbrella is the rain one with a hook)
    name: "parasol",
    shapes: (() => {
      const pivot: Point = [8, 13.5]
      const [left, right, foot] = rotate(
        [
          [2.25, 7.25],
          [13.75, 7.25],
          [8, 7.25],
        ],
        14,
        pivot,
      )
      const at = (point: Point) => point.join(" ")
      return nudge(
        [
          { type: "path", d: `M${at(left!)} A6 6 0 0 1 ${at(right!)} Z`, part: "canopy" },
          line(foot!, pivot),
          line([3.25, 13.5], [12.75, 13.5]),
        ],
        -1.25,
        -0.25,
      )
    })(),
  },
  {
    name: "cigarette",
    shapes: nudge(
      [
        { type: "rect", x: 1.75, y: 9.25, w: 12.5, h: 3.25, r: 0.75 },
        line([10.75, 9.25], [10.75, 12.5]),
        { type: "path", d: "M10.25 1.75 C9.25 3 11.25 4.75 10.25 6", part: "smoke" },
        { type: "path", d: "M13 1.75 C12 3 14 4.75 13 6", part: "smoke" },
      ],
      0,
      0.75,
    ),
  },
  {
    name: "fire-extinguisher",
    shapes: nudge(
      [
        { type: "rect", x: 4.75, y: 5.5, w: 6.5, h: 8.75, r: 2.5 },
        line([8, 5.5], [8, 2.25]),
        {
          type: "line",
          points: [
            [5.25, 2.25],
            [11.25, 2.25],
            [13, 4],
          ],
          radius: 0.75,
          part: "hose",
        },
      ],
      -1,
      -0.25,
    ),
  },
  {
    name: "hot-air-balloon",
    shapes: [
      {
        type: "path",
        d: "M6.25 11 C4.75 9.75 3.25 8.5 3.25 6.5 A4.75 4.75 0 0 1 12.75 6.5 C12.75 8.5 11.25 9.75 9.75 11 Z",
      },
      line([8, 1.75], [8, 11]),
      { ...line([6.75, 13.75], [9.25, 13.75]), part: "basket" },
    ],
  },
  {
    name: "blinds",
    shapes: [
      line([1.75, 2.25], [14.25, 2.25]),
      line([2.75, 5.25], [10.25, 5.25]),
      line([2.75, 8.25], [10.25, 8.25]),
      line([2.75, 11.25], [10.25, 11.25]),
      line([2.75, 14.25], [10.25, 14.25]),
      { ...line([13.25, 2.25], [13.25, 10.5]), part: "cord" },
      { ...markDot(13.25, 13), part: "cord" },
    ],
  },
  {
    name: "car-battery",
    shapes: [
      { type: "rect", x: 1.75, y: 4.75, w: 12.5, h: 9, r: 2 },
      line([4.75, 2.25], [4.75, 4.75]),
      line([11.25, 2.25], [11.25, 4.75]),
      line([4.25, 9.25], [6.75, 9.25]),
      line([5.5, 8], [5.5, 10.5]),
      line([9.25, 9.25], [11.75, 9.25]),
    ],
  },

  // Round two
  { name: "brick-wall-fire", shapes: [...brickWall, ...badges.fire] },
  {
    name: "bucket",
    shapes: [
      // Seen from a little above: the opening a full ellipse, the body narrowing to a curved bottom
      { type: "path", d: "M2.25 3.75 A5.75 1.5 0 0 1 13.75 3.75 A5.75 1.5 0 0 1 2.25 3.75 Z" },
      { type: "path", d: "M2.25 3.75 L3.75 12.25 A4.25 1.5 0 0 0 12.25 12.25 L13.75 3.75" },
    ],
  },
  { name: "building-complex", shapes: complex },
  { name: "building-complex-plus", shapes: [...complex, ...badges.plus] },
]
