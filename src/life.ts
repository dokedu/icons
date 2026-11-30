import { coreIcons } from "./core.ts"
// Food, medical, science and sports
import { round, type IconDraft, type IconShape, type Point } from "./engine.ts"
import { markDot, line, nudge, ring, starPoints, starTips, shapesOf, squareOutline } from "./kit.ts"
import { briefcaseBody, briefcaseHandle, vanOutline, vehicle } from "./places.ts"

// Turns points drawn around the origin by `deg` and moves them to the canvas center, for diagonal objects
const turn = (points: Point[], deg: number): Point[] => {
  const angle = (deg * Math.PI) / 180
  const cos = Math.cos(angle)
  const sin = Math.sin(angle)
  return points.map(([u, v]) => [round(8 + u * cos - v * sin), round(8 + u * sin + v * cos)] as Point)
}
// An ellipse around the canvas center as points, its long axis turned by `deg`
const ellipsePoints = (a: number, b: number, deg: number): Point[] =>
  Array.from({ length: 48 }, (_, index) => {
    const t = (index * Math.PI) / 24
    return [a * Math.cos(t), b * Math.sin(t)] as Point
  }).flatMap((point) => turn([point], deg))
const capsule = (half: number, width: number, deg: number): IconShape => ({
  type: "line",
  points: turn(
    [
      [-half, -width],
      [half, -width],
      [half, width],
      [-half, width],
    ],
    deg,
  ),
  closed: true,
  radius: width,
})

// Shared bases, so each family's variants keep the same geometry
const slash: IconShape = { ...line([2.75, 13.25], [13.25, 2.75]), part: "slash", cut: "left" }
const dnaShapes: IconShape[] = [
  { type: "path", d: "M4.5 1.75 C4.5 6 11.5 10 11.5 14.25" },
  { type: "path", d: "M11.5 1.75 C11.5 6 4.5 10 4.5 14.25" },
  // Rungs sit out toward the strands' ends, where they're widest apart, and end on the strands
  line([5, 3.75], [11, 3.75]),
  line([5, 12.25], [11, 12.25]),
]
const flaskConical: IconShape[] = [
  {
    type: "path",
    d: "M6 1.75 V6 L2.5 12.25 A1.35 1.35 0 0 0 3.7 14.25 H12.3 A1.35 1.35 0 0 0 13.5 12.25 L10 6 V1.75",
  },
  line([5, 1.75], [11, 1.75]),
  line([3.75, 10], [12.25, 10]),
]
const eggPath: IconShape = {
  type: "path",
  d: "M8 1.75 C10.75 1.75 12.75 6.5 12.75 9.5 A4.75 4.75 0 0 1 3.25 9.5 C3.25 6.5 5.25 1.75 8 1.75 Z",
}
const fishShapes: IconShape[] = [
  {
    type: "path",
    d: "M1.75 8 C3.25 5 5.5 3.75 7.75 3.75 C9.5 3.75 10.5 5.5 10.75 8 C10.5 10.5 9.5 12.25 7.75 12.25 C5.5 12.25 3.25 11 1.75 8 Z",
  },
  {
    type: "line",
    points: [
      [10.75, 8],
      [14.25, 4.75],
      [14.25, 11.25],
    ],
    closed: true,
    radius: 0.75,
    part: "tail",
  },
  markDot(5, 7.5),
]
const milkBottle: IconShape[] = [
  {
    type: "path",
    d: "M6 1.75 H10 V4 L11.75 6.5 V13 A1.25 1.25 0 0 1 10.5 14.25 H5.5 A1.25 1.25 0 0 1 4.25 13 V6.5 L6 4 Z",
  },
  line([4.25, 9.25], [11.75, 9.25]),
]
const cartonShapes: IconShape[] = [
  {
    type: "line",
    points: [
      [3.75, 5.5],
      [5.5, 1.75],
      [10.5, 1.75],
      [12.25, 5.5],
      [12.25, 14.25],
      [3.75, 14.25],
    ],
    closed: true,
    radius: 1,
  },
  line([3.75, 5.5], [12.25, 5.5]),
]
const beerShapes: IconShape[] = [
  { type: "path", d: "M2.75 4.25 H10.75 V12.25 A2 2 0 0 1 8.75 14.25 H4.75 A2 2 0 0 1 2.75 12.25 Z" },
  { type: "path", d: "M10.75 6.25 H12 A2 2 0 0 1 14 8.25 V9.25 A2 2 0 0 1 12 11.25 H10.75" },
  line([5.5, 7], [5.5, 11.5]),
  line([8, 7], [8, 11.5]),
]
const wineShapes: IconShape[] = [
  { type: "path", d: "M4.5 1.75 H11.5 L11.75 4.5 A3.75 3.75 0 0 1 4.25 4.5 Z" },
  line([8, 8.25], [8, 14.25]),
  line([5.25, 14.25], [10.75, 14.25]),
]
const candyShapes: IconShape[] = [
  { type: "circle", cx: 8, cy: 8, r: 2.75 },
  {
    type: "line",
    points: [
      [5.25, 8],
      [1.75, 5.5],
      [1.75, 10.5],
    ],
    closed: true,
    radius: 0.75,
  },
  {
    type: "line",
    points: [
      [10.75, 8],
      [14.25, 5.5],
      [14.25, 10.5],
    ],
    closed: true,
    radius: 0.75,
  },
]
const sirenShapes: IconShape[] = [
  { type: "path", d: "M4.75 11.25 V8.5 A3.25 3.25 0 0 1 11.25 8.5 V11.25" },
  { type: "rect", x: 2.75, y: 11.25, w: 10.5, h: 3, r: 1 },
  { ...line([8, 1.75], [8, 3]), part: "rays" },
  { ...line([2.75, 4], [3.75, 5]), part: "rays" },
  { ...line([13.25, 4], [12.25, 5]), part: "rays" },
]

// The round flask's outline and rim, shared by flask-round and flask-potion
const flaskRound: IconShape[] = [
  { type: "path", d: "M6.25 1.75 V5.25 A4.25 4.25 0 1 0 9.75 5.25 V1.75" },
  line([5, 1.75], [11, 1.75]),
]

// Bases from core, so a fix to the base reaches every variant
const heart = shapesOf(coreIcons, "heart")

// core scan without its beam, for scan-* marks
const scanCorners = shapesOf(coreIcons, "scan").slice(0, 4)

export const lifeIcons: IconDraft[] = [
  // Medical
  {
    name: "activity",
    shapes: [
      {
        type: "line",
        points: [
          [1.75, 8],
          [4.75, 8],
          [6.5, 3],
          [9.5, 13],
          [11.25, 8],
          [14.25, 8],
        ],
        radius: 0.5,
      },
    ],
  },
  {
    name: "square-activity",
    shapes: [
      squareOutline,
      {
        type: "line",
        points: [
          [4.5, 8],
          [6, 8],
          [7, 5.5],
          [9, 10.5],
          [10, 8],
          [11.5, 8],
        ],
        radius: 0.5,
      },
    ],
  },
  {
    name: "heart-pulse",
    shapes: [
      ...heart,
      {
        type: "line",
        points: [
          [4.25, 7.75],
          [6.25, 7.75],
          [7.25, 6.25],
          [8.75, 9.75],
          [9.75, 7.75],
          [11.75, 7.75],
        ],
        radius: 0.5,
        part: "pulse",
      },
    ],
  },
  {
    name: "scan-heart",
    shapes: [
      ...scanCorners,
      {
        type: "path",
        d: "M8 10.75 C8 10.75 5 9 5 7 C5 6.1 5.7 5.5 6.5 5.5 C7.1 5.5 7.6 5.8 8 6.3 C8.4 5.8 8.9 5.5 9.5 5.5 C10.3 5.5 11 6.1 11 7 C11 9 8 10.75 8 10.75 Z",
      },
    ],
  },
  {
    // A tall middle block with the cross between two low wings, and the entrance below
    name: "hospital",
    shapes: [
      {
        type: "line",
        points: [
          [1.75, 14.25],
          [1.75, 8.25],
          [4.25, 8.25],
          [4.25, 1.75],
          [11.75, 1.75],
          [11.75, 8.25],
          [14.25, 8.25],
          [14.25, 14.25],
        ],
        closed: true,
        radius: 1,
        radii: [undefined, 1, 0, 1.5, 1.5, 0, 1],
      },
      line([8, 4.25], [8, 7.25]),
      line([6.5, 5.75], [9.5, 5.75]),
      {
        type: "line",
        points: [
          [6.75, 14.25],
          [6.75, 11],
          [9.25, 11],
          [9.25, 14.25],
        ],
        radius: 0.75,
      },
    ],
  },
  {
    name: "briefcase-medical",
    shapes: [briefcaseBody, briefcaseHandle, line([8, 7.5], [8, 11]), line([6.25, 9.25], [9.75, 9.25])],
  },
  {
    name: "ambulance",
    // The van, with a cross on its side
    shapes: [...vehicle(vanOutline, 2), line([8, 5.5], [8, 8.5]), line([6.5, 7], [9.5, 7])],
  },
  { name: "siren", shapes: sirenShapes },
  {
    name: "stethoscope",
    shapes: nudge(
      [
        { type: "path", d: "M3.25 1.75 V5 A2.5 2.5 0 0 0 8.25 5 V1.75" },
        { type: "path", d: "M5.75 7.5 V10.5 A3.375 3.375 0 0 0 12.5 10.5 V9.25" },
        { type: "circle", cx: 12.5, cy: 7.5, r: 1.75 },
      ],
      -0.75,
      0,
    ),
  },
  {
    name: "syringe",
    shapes: nudge(
      [
        {
          type: "line",
          points: turn(
            [
              [-3.5, -2],
              [3, -2],
              [3, 2],
              [-3.5, 2],
            ],
            -45,
          ),
          closed: true,
          radius: 1,
        },
        {
          type: "line",
          points: turn(
            [
              [3, 0],
              [5.75, 0],
            ],
            -45,
          ),
          part: "plunger",
        },
        {
          type: "line",
          points: turn(
            [
              [5.75, -2],
              [5.75, 2],
            ],
            -45,
          ),
          part: "plunger",
        },
        {
          type: "line",
          points: turn(
            [
              [-3.5, 0],
              [-6.75, 0],
            ],
            -45,
          ),
        },
      ],
      -0.25,
      0.25,
    ),
  },
  {
    name: "pill",
    shapes: [
      capsule(6, 2.75, -45),
      {
        type: "line",
        points: turn(
          [
            [0, -2.75],
            [0, 2.75],
          ],
          -45,
        ),
      },
    ],
  },
  {
    name: "bandage",
    shapes: [
      capsule(7, 3, -45),
      {
        type: "line",
        points: turn(
          [
            [-2.25, -3],
            [-2.25, 3],
          ],
          -45,
        ),
      },
      {
        type: "line",
        points: turn(
          [
            [2.25, -3],
            [2.25, 3],
          ],
          -45,
        ),
      },
    ],
  },
  {
    name: "tablets",
    // Two round tablets, the front one scored and cutting into the one behind it
    shapes: [
      { type: "circle", cx: 5.5, cy: 5.5, r: 3.25 },
      { type: "circle", cx: 10, cy: 10, r: 3.5, cut: "around" },
      line([6.5, 10], [13.5, 10]),
    ],
  },
  {
    // A cross on the label instead of label stripes
    name: "pill-bottle",
    shapes: [
      { type: "rect", x: 3.25, y: 1.75, w: 9.5, h: 3, r: 1 },
      {
        type: "line",
        points: [
          [4.25, 4.75],
          [4.25, 14.25],
          [11.75, 14.25],
          [11.75, 4.75],
        ],
        radius: 2,
      },
      line([8, 7.75], [8, 11.25]),
      line([6.25, 9.5], [9.75, 9.5]),
    ],
  },

  // Science
  { name: "dna", shapes: dnaShapes },
  { name: "flask-conical", shapes: flaskConical },
  {
    name: "flask-round",
    shapes: nudge([...flaskRound, line([3.95, 9.75], [12.05, 9.75])], 0, 0.5),
  },
  {
    name: "beaker",
    shapes: nudge(
      [
        {
          type: "line",
          points: [
            [2.75, 1.75],
            [3.75, 1.75],
            [3.75, 14.25],
            [12.25, 14.25],
            [12.25, 1.75],
          ],
          radius: 1.5,
        },
        line([3.75, 8.5], [12.25, 8.5]),
      ],
      0.5,
      0,
    ),
  },
  {
    name: "test-tube",
    shapes: [
      { type: "path", d: "M5.75 1.75 V11.5 A2.25 2.25 0 0 0 10.25 11.5 V1.75" },
      line([4.25, 1.75], [11.75, 1.75]),
      line([5.75, 7.5], [10.25, 7.5]),
    ],
  },
  {
    name: "atom",
    shapes: [
      { type: "line", points: ellipsePoints(6.25, 2.5, 0), closed: true },
      { type: "line", points: ellipsePoints(6.25, 2.5, 60), closed: true },
      { type: "line", points: ellipsePoints(6.25, 2.5, 120), closed: true },
    ],
  },
  {
    name: "eclipse",
    shapes: [ring, { type: "path", d: "M9.25 1.87 A6.25 6.25 0 0 0 9.25 14.13" }],
  },
  {
    name: "lens-convex",
    shapes: [{ type: "path", d: "M8 1.75 C10.75 4.5 10.75 11.5 8 14.25 C5.25 11.5 5.25 4.5 8 1.75 Z" }],
  },
  {
    name: "lens-concave",
    shapes: [{ type: "path", d: "M5 1.75 H11 C9.5 5 9.5 11 11 14.25 H5 C6.5 11 6.5 5 5 1.75 Z" }],
  },
  {
    name: "circle-star",
    shapes: [
      ring,
      { type: "line", points: starPoints(8, 8.25, 5, 3.75, 1.75), closed: true, radius: 0.5, radii: starTips(5, 0.5) },
    ],
  },
  {
    name: "square-star",
    shapes: [
      squareOutline,
      { type: "line", points: starPoints(8, 8.25, 5, 3.75, 1.75), closed: true, radius: 0.5, radii: starTips(5, 0.5) },
    ],
  },
  {
    name: "mars",
    shapes: nudge(
      [
        { type: "circle", cx: 6.5, cy: 9.5, r: 4 },
        line([9.33, 6.67], [14.25, 1.75]),
        { ...line([10, 1.75], [14.25, 1.75], [14.25, 6]), part: "head" },
      ],
      -0.5,
      0.25,
    ),
  },
  {
    name: "venus",
    shapes: [
      { type: "circle", cx: 8, cy: 6, r: 4.25 },
      line([8, 10.25], [8, 14.25]),
      line([5.75, 12.25], [10.25, 12.25]),
    ],
  },
  {
    name: "mirror-round",
    shapes: [
      { type: "circle", cx: 8, cy: 6.5, r: 4.75 },
      line([6.25, 7], [8.75, 4.5]),
      line([8, 11.25], [8, 14.25]),
      line([5.5, 14.25], [10.5, 14.25]),
    ],
  },
  {
    name: "mirror-rectangular",
    shapes: [{ type: "rect", x: 3.25, y: 1.75, w: 9.5, h: 12.5, r: 2.5 }, line([5.75, 7.5], [9.25, 4])],
  },
  {
    name: "scale",
    shapes: [
      line([8, 2.25], [8, 14.25]),
      line([3.5, 4.25], [12.5, 4.25]),
      line([5, 14.25], [11, 14.25]),
      { type: "path", d: "M1.75 9.25 L3.5 4.25 L5.25 9.25 A1.75 1.75 0 0 1 1.75 9.25 Z", part: "pan" },
      { type: "path", d: "M10.75 9.25 L12.5 4.25 L14.25 9.25 A1.75 1.75 0 0 1 10.75 9.25 Z", part: "pan" },
    ],
  },
  // Food and drink
  { name: "egg", shapes: [eggPath] },
  { name: "egg-off", shapes: [eggPath, slash] },
  {
    name: "egg-fried",
    shapes: [
      {
        type: "path",
        d: "M8 2 C11.5 2 13.5 3.75 13.5 6.5 C13.5 8.5 14.5 9.75 13.25 12 C12 14 9 14.25 6.5 13.75 C3.5 13.25 1.75 11.5 1.75 8.75 C1.75 5 4.5 2 8 2 Z",
      },
      { type: "circle", cx: 7.5, cy: 8, r: 2.5, part: "yolk" },
    ],
  },
  { name: "fish", shapes: fishShapes },
  {
    name: "fishing-hook",
    shapes: nudge(
      [{ type: "path", d: "M10.5 1.75 V10.25 A3.5 3.5 0 0 1 3.5 10.25 V8.25" }, line([3.5, 8.25], [5.5, 10.25])],
      1,
      0.25,
    ),
  },
  { name: "milk", shapes: milkBottle },
  { name: "carton", shapes: cartonShapes },
  { name: "beer", shapes: nudge(beerShapes, -0.5, -1.25) },
  { name: "wine", shapes: wineShapes },
  {
    name: "martini",
    shapes: [
      {
        type: "line",
        points: [
          [2.25, 2.25],
          [13.75, 2.25],
          [8, 8],
        ],
        closed: true,
        radius: 0.75,
      },
      line([8, 8], [8, 14.25]),
      line([5.25, 14.25], [10.75, 14.25]),
    ],
  },
  {
    name: "bottle-wine",
    shapes: [
      {
        type: "path",
        d: "M6.5 1.75 H9.5 V4.75 C11 5.5 11.75 6.75 11.75 8.25 V12.75 A1.5 1.5 0 0 1 10.25 14.25 H5.75 A1.5 1.5 0 0 1 4.25 12.75 V8.25 C4.25 6.75 5 5.5 6.5 4.75 Z",
      },
      line([4.25, 9.75], [11.75, 9.75]),
    ],
  },
  {
    name: "barrel",
    shapes: [
      { type: "path", d: "M4 1.75 H12 C13.75 4.5 13.75 11.5 12 14.25 H4 C2.25 11.5 2.25 4.5 4 1.75 Z" },
      line([2.88, 5.25], [13.12, 5.25]),
      line([2.88, 10.75], [13.12, 10.75]),
    ],
  },
  {
    name: "glass-water",
    shapes: [
      { type: "path", d: "M3.25 1.75 H12.75 L11.5 13 A1.5 1.5 0 0 1 10 14.25 H6 A1.5 1.5 0 0 1 4.5 13 Z" },
      line([3.75, 6], [12.25, 6]),
    ],
  },
  {
    name: "cup-soda",
    shapes: [
      {
        type: "line",
        points: [
          [3.75, 5.75],
          [4.75, 14.25],
          [11.25, 14.25],
          [12.25, 5.75],
        ],
        radius: 1.5,
      },
      line([2.75, 5.75], [13.25, 5.75]),
      {
        type: "line",
        points: [
          [8, 5.75],
          [9, 1.75],
          [11.25, 1.75],
        ],
        radius: 0.5,
        part: "straw",
      },
    ],
  },
  {
    name: "can",
    // A drink can: the narrower lid and base taper in from the body, the lid's rim marked by the shoulder line
    shapes: [
      {
        type: "line",
        points: [
          [5.25, 1.75],
          [10.75, 1.75],
          [12.25, 4],
          [12.25, 12.5],
          [11, 14.25],
          [5, 14.25],
          [3.75, 12.5],
          [3.75, 4],
        ],
        closed: true,
        radius: 1,
        radii: [0.75, 0.75, 0, 1, 0.75, 0.75, 1, 0],
      },
      line([3.75, 4], [12.25, 4]),
      line([3.75, 12.5], [12.25, 12.5]),
    ],
  },
  { name: "candy", shapes: candyShapes },
  {
    name: "chocolate-bar",
    // A bar with its top right square broken off along a jagged edge
    shapes: [
      {
        type: "line",
        points: [
          [3.75, 1.75],
          [8, 1.75],
          [9, 4.5],
          [10.75, 3.5],
          [12.25, 5.25],
          [12.25, 14.25],
          [3.75, 14.25],
        ],
        closed: true,
        radius: 2,
        radii: [undefined, 0, 0.5, 0.5, 0.5],
      },
      line([8, 1.75], [8, 14.25]),
      line([3.75, 7], [12.25, 7]),
      line([3.75, 10.75], [12.25, 10.75]),
    ],
  },
  {
    name: "cheese",
    shapes: nudge(
      [
        {
          type: "line",
          points: [
            [1.75, 13.75],
            [1.75, 8],
            [11, 3.25],
            [14.25, 8],
            [14.25, 13.75],
          ],
          closed: true,
          radius: 1,
        },
        line([1.75, 8], [14.25, 8]),
        markDot(5.5, 11),
        markDot(10.5, 11),
      ],
      0,
      -0.75,
    ),
  },
  {
    name: "apple",
    shapes: [
      {
        type: "path",
        d: "M8 5 C6.5 4 2.5 4 2.5 8.75 C2.5 11.75 5 14.25 6.75 14.25 C7.25 14.25 7.6 14 8 14 C8.4 14 8.75 14.25 9.25 14.25 C11 14.25 13.5 11.75 13.5 8.75 C13.5 4 9.5 4 8 5 Z",
      },
      { type: "path", d: "M8 5 C8 3.75 8.5 2.5 9.75 1.75", part: "stem" },
    ],
  },
  {
    name: "cherry",
    shapes: [
      { type: "circle", cx: 4.25, cy: 11.5, r: 2.5 },
      { type: "circle", cx: 11.75, cy: 11.5, r: 2.5 },
      { type: "path", d: "M4.25 9 C5.25 6 7.5 3.5 10.25 1.75" },
      { type: "path", d: "M11.75 9 C11.5 6.5 11 4 10.25 1.75" },
    ],
  },
  {
    name: "avocado",
    shapes: [
      {
        type: "path",
        d: "M8 1.75 C9.75 1.75 10.5 3.25 10.75 5 C11 6.75 12.25 7.75 12.25 10 A4.25 4.25 0 0 1 3.75 10 C3.75 7.75 5 6.75 5.25 5 C5.5 3.25 6.25 1.75 8 1.75 Z",
      },
      { type: "circle", cx: 8, cy: 10, r: 1.75, part: "pit" },
    ],
  },
  {
    name: "citrus",
    shapes: nudge(
      [
        { type: "path", d: "M1.75 6.5 A6.25 6.25 0 0 0 14.25 6.5 Z" },
        { type: "path", d: "M4.75 6.5 A3.25 3.25 0 0 0 11.25 6.5" },
      ],
      0,
      -1.5,
    ),
  },
  {
    name: "pizza",
    shapes: [
      { type: "path", d: "M8 14.25 L2 3.75 C5.75 1.75 10.25 1.75 14 3.75 Z" },
      markDot(6.5, 6),
      markDot(9.75, 6.5),
      markDot(8, 9.75),
    ],
  },
  {
    name: "hamburger",
    shapes: nudge(
      [
        { type: "path", d: "M2.25 6.75 C2.25 3.75 5 2.25 8 2.25 C11 2.25 13.75 3.75 13.75 6.75 Z" },
        line([1.75, 9.75], [14.25, 9.75]),
        line([2.25, 12.75], [13.75, 12.75]),
      ],
      0,
      0.5,
    ),
  },
  {
    name: "soup",
    shapes: [
      { type: "path", d: "M1.75 7.75 H14.25 A6.25 6.25 0 0 1 1.75 7.75 Z" },
      { type: "path", d: "M5 1.75 C4.25 2.75 5.75 3.75 5 4.75", part: "steam" },
      { type: "path", d: "M8 1.75 C7.25 2.75 8.75 3.75 8 4.75", part: "steam" },
      { type: "path", d: "M11 1.75 C10.25 2.75 11.75 3.75 11 4.75", part: "steam" },
    ],
  },
  {
    name: "bowl-chopsticks",
    shapes: [
      { type: "path", d: "M1.75 8.25 H14.25 C14.25 11.5 11.5 14 8 14 C4.5 14 1.75 11.5 1.75 8.25 Z" },
      line([3.75, 5.25], [9.25, 1.75]),
      line([9.25, 5.25], [14.25, 2.25]),
    ],
  },
  {
    name: "cooking-pot",
    shapes: [
      { type: "path", d: "M2.75 6.75 H13.25 V11.25 A3 3 0 0 1 10.25 14.25 H5.75 A3 3 0 0 1 2.75 11.25 Z" },
      line([1.75, 3.75], [14.25, 3.75]),
      {
        type: "line",
        points: [
          [6.5, 3.75],
          [6.5, 1.75],
          [9.5, 1.75],
          [9.5, 3.75],
        ],
        radius: 0.75,
        part: "lid",
      },
    ],
  },
  {
    name: "utensils",
    shapes: nudge(
      [
        { type: "path", d: "M2.25 1.75 V5 A2.5 2.5 0 0 0 7.25 5 V1.75" },
        line([4.75, 1.75], [4.75, 14.25]),
        { type: "path", d: "M13 14.25 V1.75 C11 2.75 10.25 5.25 10.25 8.5 H13" },
      ],
      0.5,
      0,
    ),
  },
  {
    name: "chef-hat",
    shapes: [
      {
        type: "path",
        d: "M4.5 9.5 A3 3 0 0 1 6 3.75 A2 2 0 0 1 10 3.75 A3 3 0 0 1 11.5 9.5 V14.25 H4.5 Z",
      },
      line([4.5, 11.25], [11.5, 11.25]),
    ],
  },
  {
    name: "cake",
    shapes: nudge(
      [
        { type: "rect", x: 2.25, y: 7.75, w: 11.5, h: 6.5, r: 1.5 },
        line([2.25, 10.75], [13.75, 10.75]),
        line([5, 7.75], [5, 5.25]),
        line([8, 7.75], [8, 5.25]),
        line([11, 7.75], [11, 5.25]),
        { ...markDot(5, 2.75), part: "flame" },
        { ...markDot(8, 2.75), part: "flame" },
        { ...markDot(11, 2.75), part: "flame" },
      ],
      0,
      -0.5,
    ),
  },
  {
    name: "cupcake",
    shapes: [
      {
        type: "line",
        points: [
          [3.25, 9],
          [12.75, 9],
          [11.25, 14.25],
          [4.75, 14.25],
        ],
        closed: true,
        radius: 1,
      },
      { type: "path", d: "M3.25 9 A2 2 0 0 1 4.75 5.25 A3.25 3.25 0 0 1 11.25 5.25 A2 2 0 0 1 12.75 9" },
    ],
  },
  {
    name: "ice-cream-cone",
    // Scoop and cone are one outline, so the scoop ends exactly where the cone starts; the rim line runs between
    shapes: nudge(
      [{ type: "path", d: "M3.75 7.25 A4.25 4.25 0 0 1 12.25 7.25 L8 14.25 Z" }, line([3.75, 7.25], [12.25, 7.25])],
      0,
      -0.5,
    ),
  },
  {
    name: "popsicle",
    shapes: [{ type: "path", d: "M4.25 10.75 V5.5 A3.75 3.75 0 0 1 11.75 5.5 V10.75 Z" }, line([8, 10.75], [8, 14.25])],
  },
  {
    name: "lollipop",
    shapes: [
      { type: "circle", cx: 8, cy: 6.25, r: 4.5 },
      // A curl: a half turn over the top, then a smaller one back under to the center
      { type: "path", d: "M5.75 6.25 A2.25 2.25 0 0 1 10.25 6.25 A1.25 1.25 0 0 1 7.75 6.25" },
      line([8, 10.75], [8, 14.25]),
    ],
  },

  // Kitchen and home
  {
    name: "faucet",
    // A wall tap: the mounting plate, a hollow spout bending down, the handle on top and a drop
    shapes: nudge(
      [
        line([2.25, 3.75], [2.25, 9.5]),
        { type: "path", d: "M2.25 5 H9 A3.75 3.75 0 0 1 12.75 8.75 V10.5 H10.25 V8.75 A1.25 1.25 0 0 0 9 7.5 H2.25" },
        line([6.25, 5], [6.25, 2.25]),
        line([4.5, 2.25], [8, 2.25]),
        { ...markDot(11.5, 13.25), part: "drop" },
      ],
      0.5,
      0,
    ),
  },
  {
    name: "microwave",
    shapes: [
      { type: "rect", x: 1.75, y: 2.75, w: 12.5, h: 10.5, r: 2.5 },
      { type: "rect", x: 4, y: 5.5, w: 5, h: 5, r: 1 },
      line([11.75, 5.75], [11.75, 10.25]),
    ],
  },
  {
    name: "refrigerator",
    shapes: [
      { type: "rect", x: 3.25, y: 1.75, w: 9.5, h: 12.5, r: 2.5 },
      line([3.25, 6.25], [12.75, 6.25]),
      line([5.75, 8.75], [5.75, 10.75]),
    ],
  },

  // Sports
  {
    name: "medal",
    shapes: [{ type: "circle", cx: 8, cy: 10, r: 3.75 }, line([4, 1.75], [6.25, 6.7]), line([12, 1.75], [9.75, 6.7])],
  },
  {
    name: "podium",
    shapes: nudge(
      [
        {
          type: "line",
          points: [
            [1.75, 14.25],
            [1.75, 8.75],
            [5.75, 8.75],
            [5.75, 4.75],
            [10.25, 4.75],
            [10.25, 10.25],
            [14.25, 10.25],
            [14.25, 14.25],
          ],
          closed: true,
          radius: 1,
          // The inner corners stay sharp so the step dividers end exactly on them
          radii: [undefined, undefined, 0, undefined, undefined, 0],
        },
        line([5.75, 8.75], [5.75, 14.25]),
        line([10.25, 10.25], [10.25, 14.25]),
      ],
      0,
      -1.5,
    ),
  },
  {
    name: "rugby-ball",
    shapes: [
      { type: "line", points: ellipsePoints(6.75, 3.75, -45), closed: true },
      line([6, 10], [10, 6]),
      line([7, 7], [9, 9]),
    ],
  },

  // Round two
  {
    name: "candle",
    shapes: [
      {
        type: "path",
        d: "M8 1.75 C9 3 9.5 3.75 9.5 4.5 A1.5 1.5 0 0 1 6.5 4.5 C6.5 3.75 7 3 8 1.75 Z",
        part: "flame",
      },
      {
        type: "line",
        points: [
          [5.5, 14.25],
          [5.5, 9],
          [10.5, 9],
          [10.5, 14.25],
        ],
        radius: 1,
      },
      line([2.75, 14.25], [13.25, 14.25]),
    ],
  },
  {
    name: "cookie",
    shapes: [
      {
        type: "path",
        d: "M14.25 8 A6.25 6.25 0 1 1 8 1.75 A2.5 2.5 0 0 0 10.75 5.25 A2.5 2.5 0 0 0 14.25 8 Z",
      },
      markDot(5.25, 6.25),
      markDot(6, 10.5),
      // One chip bigger than the others
      { type: "circle", cx: 9.5, cy: 10.25, r: 1.25, fill: true },
      // Crumbs where the bite was
      markDot(12.75, 2.75),
      markDot(14.25, 4.75),
    ],
  },
  {
    name: "golf-flag",
    shapes: [
      line([6.5, 1.75], [6.5, 12]),
      {
        type: "line",
        points: [
          [6.5, 1.75],
          [11.5, 3.75],
          [6.5, 5.75],
        ],
        closed: true,
        radius: 0.75,
        radii: [0, 0, 0],
        part: "flag",
      },
      { type: "path", d: "M8 9.75 A6.25 2.25 0 1 1 5 10.03", part: "hole" },
    ],
  },
  {
    name: "flask-potion",
    shapes: nudge(
      [
        ...flaskRound,
        { type: "path", d: "M3.95 9.75 C5.25 8.75 6.5 8.75 8 9.75 C9.5 10.75 10.75 10.75 12.05 9.75", part: "liquid" },
      ],
      0,
      0.5,
    ),
  },
]
