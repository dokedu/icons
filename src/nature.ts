import { coreIcons } from "./core.ts"
// Time, weather, nature and animals
import type { IconDraft, IconShape, Point } from "./engine.ts"
import { badges, cloudOutline, cloudRaised, cloudSmall, markDot, line, nudge, shapesOf } from "./kit.ts"

const r2 = (value: number) => Math.round(value * 100) / 100

const slash: IconShape = { ...line([2.75, 13.25], [13.25, 2.75]), part: "slash", cut: "left" }

const sunRays = (cx: number, cy: number, inner: number, outer: number, angles: number[]): IconShape[] =>
  angles.map((deg) => {
    const a = (deg * Math.PI) / 180
    return {
      ...line(
        [r2(cx + Math.cos(a) * inner), r2(cy + Math.sin(a) * inner)],
        [r2(cx + Math.cos(a) * outer), r2(cy + Math.sin(a) * outer)],
      ),
      part: "rays",
    }
  })

// Umbrella and droplet match the core icons exactly, so their off variants don't move
const umbrella: IconShape[] = shapesOf(coreIcons, "umbrella")
const wave = (y: number): IconShape => ({
  type: "path",
  d: `M1.75 ${y} C3.31 ${y - 1.5} 4.44 ${y - 1.5} 5.88 ${y} C7.31 ${y + 1.5} 8.69 ${y + 1.5} 10.13 ${y} C11.56 ${y - 1.5} 12.69 ${y - 1.5} 14.25 ${y}`,
})

// Bases from core, so a fix to the base reaches every variant
const droplet = shapesOf(coreIcons, "droplet")

export const natureIcons: IconDraft[] = [
  // Weather
  { name: "cloud-off", shapes: [cloudOutline, slash] },
  {
    name: "cloud-rain",
    shapes: [cloudSmall, line([5, 11.25], [5, 13.25]), line([8, 12.25], [8, 14.25]), line([11, 11.25], [11, 13.25])],
  },
  {
    name: "cloud-drizzle",
    shapes: [cloudSmall, line([5, 11], [5, 11.75]), line([8, 13.25], [8, 14]), line([11, 11], [11, 11.75])],
  },
  { name: "cloud-snow", shapes: [cloudSmall, markDot(5, 12.25), markDot(8, 14), markDot(11, 12.25)] },
  {
    name: "cloud-fog",
    shapes: [cloudSmall, line([3.25, 11.25], [12.75, 11.25]), line([5.25, 14.25], [10.75, 14.25])],
  },
  {
    name: "cloud-lightning",
    shapes: [cloudSmall, { ...line([9, 7.5], [6.75, 11], [9.25, 11], [7.25, 14.25]), part: "bolt", cut: "around" }],
  },
  {
    name: "sunrise",
    shapes: [
      line([1.75, 13.75], [14.25, 13.75]),
      { type: "path", d: "M4.75 13.75 A3.25 3.25 0 0 1 11.25 13.75", part: "sun" },
      ...sunRays(8, 13.75, 5.5, 6.75, [225, 315]),
      { ...line([8, 7.5], [8, 1.75]), part: "arrow" },
      { ...line([5.75, 4], [8, 1.75], [10.25, 4]), part: "arrow" },
    ],
  },
  {
    name: "sunset",
    shapes: [
      line([1.75, 13.75], [14.25, 13.75]),
      { type: "path", d: "M4.75 13.75 A3.25 3.25 0 0 1 11.25 13.75", part: "sun" },
      ...sunRays(8, 13.75, 5.5, 6.75, [225, 315]),
      { ...line([8, 1.75], [8, 7.5]), part: "arrow" },
      { ...line([5.75, 5.25], [8, 7.5], [10.25, 5.25]), part: "arrow" },
    ],
  },
  {
    name: "rainbow",
    shapes: nudge(
      [
        { type: "path", d: "M1.75 12 A6.25 6.25 0 0 1 14.25 12" },
        { type: "path", d: "M4.75 12 A3.25 3.25 0 0 1 11.25 12" },
      ],
      0,
      -1,
    ),
  },
  {
    name: "snowflake",
    shapes: [
      ...[90, 30, 150].map((deg) => {
        const a = (deg * Math.PI) / 180
        return line(
          [r2(8 + Math.cos(a) * 6.25), r2(8 - Math.sin(a) * 6.25)],
          [r2(8 - Math.cos(a) * 6.25), r2(8 + Math.sin(a) * 6.25)],
        )
      }),
      ...[90, 30, 150, 210, 270, 330].map((deg) => {
        const at = (radius: number, offset: number): Point => {
          const a = ((deg + offset) * Math.PI) / 180
          return [r2(8 + Math.cos(a) * radius), r2(8 - Math.sin(a) * radius)]
        }
        return line(at(5.5, 22), at(4, 0), at(5.5, -22))
      }),
    ],
  },
  {
    name: "tornado",
    note: "A ring on top, then deeper loops that bow and drift side to side",
    shapes: [
      { type: "path", d: "M1.75 3.25 A6.25 1.25 0 1 0 14.25 3.25 A6.25 1.25 0 1 0 1.75 3.25 Z" },
      { type: "path", d: "M2.5 5.75 A5 2 0 0 0 12.5 5.75" },
      { type: "path", d: "M5.25 8.5 A3.5 1.5 0 0 0 12.25 8.5" },
      { type: "path", d: "M5.5 11 A2.25 1.125 0 0 0 10 11" },
      { type: "path", d: "M7.5 13.25 A1 0.625 0 0 0 9.5 13.25" },
    ],
  },
  {
    name: "wind",
    shapes: nudge(
      [
        { type: "path", d: "M1.75 6.25 H10.25 A2 2 0 1 0 8.25 4.25" },
        { type: "path", d: "M1.75 9.25 H12 A2 2 0 1 1 10 11.25" },
        line([1.75, 12.5], [7.25, 12.5]),
      ],
      0,
      0.25,
    ),
  },
  { name: "waves-horizontal", shapes: [wave(4), wave(8), wave(12)] },
  // The slash shifts right with the droplet's center; the droplet stays put
  {
    name: "droplet-off",
    shapes: [
      ...droplet,
      {
        ...slash,
        points: [
          [3.25, 13.25],
          [13.75, 2.75],
        ],
      },
    ],
  },
  { name: "umbrella-off", shapes: [...umbrella, slash] },
  // Plants and land
  {
    name: "sprout",
    shapes: [
      line([8, 14.25], [8, 7.5]),
      { type: "path", d: "M8 8.5 C8 5.5 6 3.75 2.75 3.75 C2.75 6.75 4.75 8.5 8 8.5 Z", part: "leaf" },
      { type: "path", d: "M8 7.5 C8 4.25 9.75 2.25 13.25 2.25 C13.25 5.5 11.5 7.5 8 7.5 Z", part: "leaf" },
    ],
  },
  {
    name: "tree-pine",
    shapes: [
      {
        type: "line",
        points: [
          [8, 1.75],
          [11.75, 6.5],
          [9.75, 6.5],
          [13.75, 11.25],
          [2.25, 11.25],
          [6.25, 6.5],
          [4.25, 6.5],
        ],
        closed: true,
        radius: 0.75,
      },
      line([8, 11.25], [8, 14.25]),
    ],
  },
  {
    name: "tree-deciduous",
    shapes: [{ type: "circle", cx: 8, cy: 6.25, r: 4.5, part: "crown" }, line([8, 10.75], [8, 14.25])],
  },
  {
    name: "mountain",
    shapes: nudge(
      [
        {
          type: "line",
          points: [
            [1.75, 13.25],
            [6.5, 3.5],
            [9.5, 9.5],
            [11, 7.25],
            [14.25, 13.25],
          ],
          closed: true,
          radius: 1,
        },
      ],
      0,
      -1,
    ),
  },
  {
    name: "feather",
    shapes: [
      { type: "path", d: "M13.25 2.75 C8 2.75 4.75 6.25 4.75 11.25 H9.25 C12 9 13.25 6.25 13.25 2.75 Z" },
      line([2.75, 13.25], [10.25, 5.75]),
    ],
  },
  {
    name: "paw-print",
    note: "A big pad, two tall oval toes above it and two smaller outer toes tilted outward, all well apart",
    shapes: nudge(
      [
        {
          type: "path",
          d: "M8 8.75 C10.25 8.75 12 11 12 12.75 C12 13.75 11.25 14.25 10.25 14.25 C9.25 14.25 8.75 13.75 8 13.75 C7.25 13.75 6.75 14.25 5.75 14.25 C4.75 14.25 4 13.75 4 12.75 C4 11 5.75 8.75 8 8.75 Z",
          part: "pad",
        },
        { type: "path", d: "M4.25 4.25 A1.25 1.75 0 1 0 6.75 4.25 A1.25 1.75 0 1 0 4.25 4.25 Z" },
        { type: "path", d: "M9.25 4.25 A1.25 1.75 0 1 0 11.75 4.25 A1.25 1.75 0 1 0 9.25 4.25 Z" },
        { type: "path", d: "M1.82 8.57 A0.75 1.25 -25 1 0 3.18 7.93 A0.75 1.25 -25 1 0 1.82 8.57 Z" },
        { type: "path", d: "M12.82 7.93 A0.75 1.25 25 1 0 14.18 8.57 A0.75 1.25 25 1 0 12.82 7.93 Z" },
      ],
      0,
      -0.5,
    ),
  },
  {
    name: "stone",
    shapes: [
      {
        type: "line",
        points: [
          [3, 13.25],
          [1.75, 9],
          [4.5, 4.25],
          [10, 2.75],
          [14.25, 7.75],
          [13, 13.25],
        ],
        closed: true,
        radius: 2.5,
      },
    ],
  },
  {
    name: "doghouse",
    shapes: [
      { ...line([1.75, 7.25], [8, 2], [14.25, 7.25]), part: "roof" },
      line([3.5, 5.78], [3.5, 14.25], [12.5, 14.25], [12.5, 5.78]),
      { type: "path", d: "M5.75 14.25 V11.5 A2.25 2.25 0 0 1 10.25 11.5 V14.25", part: "door" },
    ],
  },

  // Round two
  {
    name: "birdhouse",
    shapes: [
      { ...line([1.75, 6.75], [8, 2], [14.25, 6.75]), part: "roof" },
      {
        type: "line",
        points: [
          [3.75, 5.23],
          [3.75, 12.25],
          [12.25, 12.25],
          [12.25, 5.23],
        ],
        radius: 1.5,
      },
      { type: "circle", cx: 8, cy: 8, r: 1.5 },
      line([8, 12.25], [8, 14.25]),
    ],
  },
  {
    name: "cloud-backup",
    shapes: [cloudRaised, ...badges.history],
  },
  {
    name: "cloud-rain-wind",
    shapes: [
      cloudSmall,
      // cloud-rain's three columns (5, 8, 11), slanted, so they sit under the cloud's middle
      line([5.75, 11.25], [4.25, 13.75]),
      line([8.75, 11.25], [7.25, 13.75]),
      line([11.75, 11.25], [10.25, 13.75]),
    ],
  },
  {
    name: "haze",
    shapes: [
      { type: "path", d: "M5 8.25 A3 3 0 0 1 11 8.25", part: "sun" },
      ...sunRays(8, 8.25, 5.25, 6.5, [225, 270, 315]),
      line([1.75, 8.25], [14.25, 8.25]),
      line([3.25, 11.25], [12.75, 11.25]),
      line([5.25, 14.25], [10.75, 14.25]),
    ],
  },
]
