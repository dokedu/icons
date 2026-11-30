import { coreIcons } from "./core.ts"
// Development and charts
import type { IconDraft, IconShape, Point } from "./engine.ts"
import {
  badges,
  dot,
  markDot,
  gitNode,
  line,
  nudge,
  prSource,
  prTarget,
  ring,
  turn,
  shapesOf,
  squareOutline,
} from "./kit.ts"

// Chart axes: a left and a bottom edge, the data keeps 3 clear of both
const axes: IconShape = {
  type: "line",
  points: [
    [2.25, 2.25],
    [2.25, 13.75],
    [13.75, 13.75],
  ],
  radius: 1.5,
}

const bot: IconShape[] = shapesOf(coreIcons, "bot")

const server: IconShape[] = shapesOf(coreIcons, "server")

// Solid top and sides, the bottom in dashes
const dashedBottom: IconShape[] = [
  { type: "path", d: "M1.75 8.75 V4.25 A2.5 2.5 0 0 1 4.25 1.75 H11.75 A2.5 2.5 0 0 1 14.25 4.25 V8.75" },
  { type: "path", d: "M14.25 11.75 A2.5 2.5 0 0 1 11.75 14.25" },
  line([8.75, 14.25], [7.25, 14.25]),
  { type: "path", d: "M4.25 14.25 A2.5 2.5 0 0 1 1.75 11.75" },
]

// A line between two circles, from edge to edge
function link(a: [number, number, number], b: [number, number, number]): IconShape {
  const [ax, ay, ar] = a
  const [bx, by, br] = b
  const length = Math.hypot(bx - ax, by - ay)
  const ux = (bx - ax) / length
  const uy = (by - ay) / length
  const r = (value: number) => Math.round(value * 100) / 100
  const from: Point = [r(ax + ux * ar), r(ay + uy * ar)]
  const to: Point = [r(bx - ux * br), r(by - uy * br)]
  return line(from, to)
}

// Regular polygon points, first corner straight up
function polygon(cx: number, cy: number, corners: number, radius: number[]): Point[] {
  return Array.from({ length: corners }, (_, index) => {
    const angle = (index * Math.PI * 2) / corners - Math.PI / 2
    const r = radius[index % radius.length]!
    return [Math.round((cx + Math.cos(angle) * r) * 100) / 100, Math.round((cy + Math.sin(angle) * r) * 100) / 100]
  })
}

const bracesShapes: IconShape[] = [
  {
    type: "path",
    d: "M6 2.25 C4.5 2.25 4 3 4 4.25 V6.25 C4 7.25 3.5 8 2.25 8 C3.5 8 4 8.75 4 9.75 V11.75 C4 13 4.5 13.75 6 13.75",
  },
  {
    type: "path",
    d: "M10 2.25 C11.5 2.25 12 3 12 4.25 V6.25 C12 7.25 12.5 8 13.75 8 C12.5 8 12 8.75 12 9.75 V11.75 C12 13 11.5 13.75 10 13.75",
  },
]

// The webhook: a line leaves each node from its center, through the gap in the node's ring, runs straight into the
// next node and wraps around it, leaving a gap where that node's own line leaves
const webhook: IconShape[] = (() => {
  const nodes: Point[] = [
    [8, 4.25],
    [12, 11.5],
    [4, 11.5],
  ]
  const r = 2
  const gap = (55 * Math.PI) / 180
  const q = (value: number) => Math.round(value * 100) / 100
  const angleTo = (a: Point, b: Point) => Math.atan2(b[1] - a[1], b[0] - a[0])
  return nodes.map((node, index) => {
    const from = nodes[(index + 2) % 3]!
    const to = nodes[(index + 1) % 3]!
    const enter = angleTo(node, from)
    const exit = angleTo(node, to)
    let between = enter - exit
    while (between > Math.PI) between -= Math.PI * 2
    while (between < -Math.PI) between += Math.PI * 2
    const direction = Math.sign(between)
    const end = enter + direction * (Math.PI * 2 - Math.abs(between) - gap)
    const at = (a: number) => `${q(node[0] + Math.cos(a) * r)} ${q(node[1] + Math.sin(a) * r)}`
    return {
      type: "path",
      d: `M${from[0]} ${from[1]} L${at(enter)} A${r} ${r} 0 1 ${direction > 0 ? 1 : 0} ${at(end)}`,
    } as IconShape
  })
})()

const slash: IconShape = { ...line([2.75, 13.25], [13.25, 2.75]), part: "slash", cut: "left" }

const bracketsShapes: IconShape[] = [
  { ...line([6, 2.25], [3.25, 2.25], [3.25, 13.75], [6, 13.75]), radius: 1 },
  { ...line([10, 2.25], [12.75, 2.25], [12.75, 13.75], [10, 13.75]), radius: 1 },
]

// A squareOutline chart: three bars standing on a shared baseline inside the squareOutline
const squareChart: IconShape[] = [squareOutline, line([5, 11], [5, 8]), line([8, 11], [8, 5]), line([11, 11], [11, 7])]

// A pull request's target hook with an arrowhead where it starts: the change flows into the source
const prTargetArrow: IconShape[] = [
  { type: "path", d: "M8.25 3.75 H9.5 A2 2 0 0 1 11.5 5.75 V10", part: "hook" },
  { ...line([10, 2], [8.25, 3.75], [10, 5.5]), part: "head" },
  gitNode(11.5, 12.25),
]

// Graph nodes are git nodes; links end where the node's stroke ends, like a git branch
const nodeGap = 2.25
function edge(a: Point, b: Point, ra = nodeGap, rb = nodeGap): IconShape {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1])
  const ux = (b[0] - a[0]) / length
  const uy = (b[1] - a[1]) / length
  const r = (value: number) => Math.round(value * 100) / 100
  return line([r(a[0] + ux * ra), r(a[1] + uy * ra)], [r(b[0] - ux * rb), r(b[1] - uy * rb)])
}
// Arcs of one circle between nodes on it, each stopping at the nodes' outer edge
function ringArcs(cx: number, cy: number, r: number, angles: number[]): IconShape[] {
  const skip = 2 * Math.asin(nodeGap / (2 * r))
  const at = (a: number) =>
    `${Math.round((cx + Math.cos(a) * r) * 100) / 100} ${Math.round((cy + Math.sin(a) * r) * 100) / 100}`
  return angles.map((degrees, index) => {
    const a = (degrees * Math.PI) / 180 + skip
    const b =
      (angles[(index + 1) % angles.length]! * Math.PI) / 180 - skip + (index === angles.length - 1 ? Math.PI * 2 : 0)
    return { type: "path", d: `M${at(a)} A${r} ${r} 0 0 1 ${at(b)}` }
  })
}

const timelineVertical: IconShape[] = [
  line([3, 1.75], [3, 14.25]),
  { type: "rect", x: 6, y: 1.75, w: 6.75, h: 4.5, r: 1.5 },
  { type: "rect", x: 6, y: 9.75, w: 6.75, h: 4.5, r: 1.5 },
  line([3, 4], [6, 4]),
  line([3, 12], [6, 12]),
]

// Bases from core, so a fix to the base reaches every variant
const database = shapesOf(coreIcons, "database")

export const developmentIcons: IconDraft[] = [
  // Code glyphs
  {
    name: "braces",
    shapes: bracesShapes,
  },
  {
    name: "brackets",
    shapes: bracketsShapes,
  },
  {
    name: "parentheses",
    shapes: [
      { type: "path", d: "M6 2.25 C3.25 4.5 3.25 11.5 6 13.75" },
      { type: "path", d: "M10 2.25 C12.75 4.5 12.75 11.5 10 13.75" },
    ],
  },
  { name: "slash", shapes: [line([10.75, 2.25], [5.25, 13.75])] },
  {
    name: "variable",
    shapes: [
      { type: "path", d: "M4.25 2.25 C1.75 4.5 1.75 11.5 4.25 13.75" },
      { type: "path", d: "M11.75 2.25 C14.25 4.5 14.25 11.5 11.75 13.75" },
      line([6, 5.75], [10, 10.25]),
      line([10, 5.75], [6, 10.25]),
    ],
  },
  {
    name: "radical",
    shapes: nudge([{ ...line([1.75, 9], [3.75, 9], [6.5, 13.25], [10, 2.75], [14.25, 2.75]), radius: 0.5 }], 0, 0.25),
  },
  {
    name: "command",
    shapes: [
      {
        type: "path",
        d: "M6 6 V4.25 A1.75 1.75 0 1 0 4.25 6 H11.75 A1.75 1.75 0 1 0 10 4.25 V11.75 A1.75 1.75 0 1 0 11.75 10 H4.25 A1.75 1.75 0 1 0 6 11.75 Z",
      },
    ],
  },
  {
    name: "option",
    shapes: [line([2.25, 3.75], [5.75, 3.75], [10.25, 12.25], [13.75, 12.25]), line([9.75, 3.75], [13.75, 3.75])],
  },
  {
    name: "diff",
    shapes: nudge(
      [line([8, 2.75], [8, 8.25]), line([5.25, 5.5], [10.75, 5.5]), line([5.25, 12.25], [10.75, 12.25])],
      0,
      0.5,
    ),
  },
  {
    name: "square-terminal",
    shapes: [
      squareOutline,
      line([4.75, 5.5], [7, 7.75], [4.75, 10]),
      { ...line([8.75, 10.25], [11.25, 10.25]), part: "cursor" },
    ],
  },
  { name: "square-slash", shapes: [squareOutline, line([9.75, 5.25], [6.25, 10.75])] },
  { name: "square-dot", shapes: [squareOutline, dot(8, 8)] },
  {
    name: "square-radical",
    shapes: [squareOutline, { ...line([4.25, 8.5], [5.25, 8.5], [6.75, 11], [9, 5], [11.75, 5]), radius: 0.5 }],
  },
  { name: "circle-slash", shapes: [ring, line([10.25, 5.75], [5.75, 10.25])] },

  // Bots and bugs
  { name: "bot-minus", shapes: [...bot, ...badges.minus] },
  { name: "bot-check", shapes: [...bot, ...badges.check] },
  {
    name: "bot-message-square",
    shapes: [
      {
        type: "line",
        points: [
          [1.75, 5],
          [14.25, 5],
          [14.25, 11.5],
          [8.5, 11.5],
          [4.75, 14.25],
          [4.75, 11.5],
          [1.75, 11.5],
        ],
        closed: true,
        radius: 2.5,
        radii: [undefined, undefined, undefined, 0.5, 0.5, 0.5],
      },
      line([8, 5], [8, 3]),
      markDot(8, 2.25),
      markDot(5.75, 8.25),
      markDot(10.25, 8.25),
    ],
  },
  // Charts with axes
  {
    name: "chart-area",
    shapes: [
      axes,
      {
        ...line([5.25, 10.75], [5.25, 8], [8, 5.5], [10.25, 7.5], [13.25, 4.5], [13.25, 10.75]),
        closed: true,
        radius: 0.75,
        part: "line",
      },
    ],
  },
  {
    name: "chart-column",
    shapes: [axes, line([5.5, 10.75], [5.5, 7.75]), line([8.5, 10.75], [8.5, 4]), line([11.5, 10.75], [11.5, 6.25])],
  },
  {
    name: "chart-column-increasing",
    shapes: [axes, line([5.5, 10.75], [5.5, 8.5]), line([8.5, 10.75], [8.5, 6.25]), line([11.5, 10.75], [11.5, 3.75])],
  },
  {
    name: "chart-column-decreasing",
    shapes: [axes, line([5.5, 10.75], [5.5, 3.75]), line([8.5, 10.75], [8.5, 6.25]), line([11.5, 10.75], [11.5, 8.5])],
  },
  {
    name: "chart-column-big",
    shapes: [
      axes,
      { type: "rect", x: 5.25, y: 6.75, w: 2.5, h: 4, r: 1 },
      { type: "rect", x: 10.75, y: 3.25, w: 2.5, h: 7.5, r: 1 },
    ],
  },
  {
    name: "chart-bar-big",
    shapes: [
      axes,
      { type: "rect", x: 5.25, y: 3.25, w: 4, h: 2.5, r: 1 },
      { type: "rect", x: 5.25, y: 8.25, w: 7.5, h: 2.5, r: 1 },
    ],
  },
  {
    name: "chart-bar-increasing",
    shapes: [axes, line([5.25, 4.75], [7.5, 4.75]), line([5.25, 7.75], [10, 7.75]), line([5.25, 10.75], [12.5, 10.75])],
  },
  {
    name: "chart-bar-decreasing",
    shapes: [axes, line([5.25, 4.75], [12.5, 4.75]), line([5.25, 7.75], [10, 7.75]), line([5.25, 10.75], [7.5, 10.75])],
  },
  {
    name: "chart-gantt",
    shapes: [axes, line([5.25, 4.75], [8.5, 4.75]), line([7.5, 7.75], [11, 7.75]), line([9.75, 10.75], [13, 10.75])],
  },
  {
    name: "chart-scatter",
    shapes: [axes, dot(6, 10), dot(8.75, 6.25), dot(12, 9), dot(12.25, 3.75)],
  },
  {
    name: "chart-spline",
    shapes: [axes, { type: "path", d: "M5.25 10.75 C7.75 2.5 9.5 12 13.25 4.25", part: "line" }],
  },
  {
    name: "chart-bell-curve",
    shapes: [
      axes,
      { type: "path", d: "M5.25 10.75 C7.75 10.75 8 4 9.5 4 C11 4 11.25 10.75 13.75 10.75", part: "line" },
    ],
  },
  {
    name: "chart-network",
    shapes: [
      axes,
      { type: "circle", cx: 6.25, cy: 9.5, r: 1.25 },
      { type: "circle", cx: 9.75, cy: 4.25, r: 1.25 },
      { type: "circle", cx: 12.75, cy: 9, r: 1.25 },
      link([6.25, 9.5, 1.25], [9.75, 4.25, 1.25]),
      link([9.75, 4.25, 1.25], [12.75, 9, 1.25]),
    ],
  },

  // Charts without axes
  {
    name: "chart-no-axes-column-increasing",
    shapes: [line([3.75, 13.25], [3.75, 10]), line([8, 13.25], [8, 6.5]), line([12.25, 13.25], [12.25, 2.75])],
  },
  {
    name: "chart-no-axes-column-decreasing",
    shapes: [line([3.75, 13.25], [3.75, 2.75]), line([8, 13.25], [8, 6.5]), line([12.25, 13.25], [12.25, 10])],
  },
  {
    name: "chart-no-axes-gantt",
    shapes: [line([2.75, 4], [8, 4]), line([5.25, 8], [11, 8]), line([8, 12], [13.25, 12])],
  },
  {
    name: "square-chart-gantt",
    shapes: [squareOutline, line([4.75, 5], [8, 5]), line([6.25, 8], [9.75, 8]), line([8, 11], [11.25, 11])],
  },
  {
    name: "chart-candlestick",
    shapes: [
      { type: "rect", x: 1.75, y: 5, w: 2, h: 5, r: 0.5 },
      line([2.75, 2.75], [2.75, 5]),
      line([2.75, 10], [2.75, 12]),
      { type: "rect", x: 7, y: 7, w: 2, h: 5.25, r: 0.5 },
      line([8, 4], [8, 7]),
      line([8, 12.25], [8, 14.25]),
      { type: "rect", x: 12.25, y: 3.75, w: 2, h: 4.5, r: 0.5 },
      line([13.25, 1.75], [13.25, 3.75]),
      line([13.25, 8.25], [13.25, 10.75]),
    ],
  },
  {
    name: "chart-radar",
    shapes: [
      { type: "line", points: polygon(8, 8.5, 5, [6.5]), closed: true, radius: 1 },
      { type: "line", points: polygon(8, 8.5, 5, [3.5, 2.5, 3, 2, 2.75]), closed: true, radius: 0.5, part: "line" },
    ],
  },
  {
    name: "chart-quadrant",
    shapes: [squareOutline, line([8, 1.75], [8, 14.25]), line([1.75, 8], [14.25, 8]), markDot(11.25, 4.75)],
  },
  // Git
  {
    name: "git-commit-vertical",
    shapes: [{ type: "circle", cx: 8, cy: 8, r: 2 }, line([8, 1.75], [8, 5.25]), line([8, 10.75], [8, 14.25])],
  },
  {
    name: "git-pull-request-closed",
    note: "The source node becomes an ×",
    shapes: [line([3.25, 2.5], [5.75, 5]), line([5.75, 2.5], [3.25, 5]), line([4.5, 7.25], [4.5, 13.25]), ...prTarget],
  },
  {
    name: "git-pull-request-draft",
    note: "The hook breaks off: not ready yet",
    shapes: [
      ...prSource,
      { type: "path", d: "M8.75 3.75 H9.5 A2 2 0 0 1 11.5 5.75", part: "hook" },
      line([11.5, 8], [11.5, 8.25]),
      gitNode(11.5, 12.25),
    ],
  },
  {
    name: "git-pull-request-create",
    shapes: [
      ...prSource,
      { ...line([11.5, 2], [11.5, 5.5]), part: "badge" },
      { ...line([9.75, 3.75], [13.25, 3.75]), part: "badge" },
      line([11.5, 8], [11.5, 10]),
      gitNode(11.5, 12.25),
    ],
  },
  {
    name: "git-compare",
    note: "A pull request's target hook and node, twice: the second turned half around",
    shapes: [...prTarget, ...turn(prTarget, 2)],
  },
  {
    name: "merge",
    shapes: [
      { ...line([5, 4.75], [8, 1.75], [11, 4.75]), part: "head" },
      { type: "path", d: "M8 1.75 V7 C8 9.25 7 10.5 4 13.75" },
      line([12, 13.75], [10.25, 11.75]),
    ],
  },
  {
    name: "split",
    shapes: nudge(
      [
        { ...line([2.75, 6.25], [2.75, 2.75], [6.25, 2.75]), part: "head" },
        { ...line([9.75, 2.75], [13.25, 2.75], [13.25, 6.25]), part: "head" },
        { type: "path", d: "M8 14.25 V10 C8 8 7.25 7.25 2.75 2.75" },
        line([13.25, 2.75], [10, 6]),
      ],
      0,
      -0.5,
    ),
  },
  {
    name: "workflow",
    shapes: [
      { type: "rect", x: 1.75, y: 1.75, w: 5, h: 5, r: 1.5 },
      { type: "rect", x: 9.25, y: 9.25, w: 5, h: 5, r: 1.5 },
      { type: "path", d: "M4.25 6.75 V9.75 A2 2 0 0 0 6.25 11.75 H9.25" },
    ],
  },

  // Storage and servers
  { name: "server-plus", shapes: [...server, ...badges.plus] },
  {
    name: "hard-drive",
    note: "One outline; the front's top edge ends on its corners, so the slanted sides join the front",
    shapes: nudge(
      [
        {
          ...line([4.5, 3.25], [11.5, 3.25], [14.25, 9.25], [14.25, 13.75], [1.75, 13.75], [1.75, 9.25]),
          closed: true,
          radius: 1.5,
        },
        line([1.75, 9.25], [14.25, 9.25]),
        markDot(4.75, 11.5),
      ],
      0,
      -0.5,
    ),
  },
  {
    name: "hard-drive-download",
    shapes: [
      { type: "rect", x: 1.75, y: 9.25, w: 12.5, h: 4.5, r: 1.5 },
      markDot(4.75, 11.5),
      { ...line([8, 1.75], [8, 6.25]), part: "arrow" },
      { ...line([5.75, 4], [8, 6.25], [10.25, 4]), part: "arrow" },
    ],
  },
  {
    name: "hard-drive-upload",
    shapes: [
      { type: "rect", x: 1.75, y: 9.25, w: 12.5, h: 4.5, r: 1.5 },
      markDot(4.75, 11.5),
      { ...line([8, 6.25], [8, 1.75]), part: "arrow" },
      { ...line([5.75, 4], [8, 1.75], [10.25, 4]), part: "arrow" },
    ],
  },
  {
    name: "container",
    note: "A shipping container in 3D, like cuboid: a long low box, ribs across the front",
    shapes: nudge(
      [
        {
          ...line([1.75, 6.25], [4.75, 3.25], [14.25, 3.25], [14.25, 11.25], [11.25, 14.25], [1.75, 14.25]),
          closed: true,
          radius: 1,
        },
        line([1.75, 6.25], [11.25, 6.25], [14.25, 3.25]),
        line([11.25, 6.25], [11.25, 14.25]),
        line([4.75, 6.25], [4.75, 14.25]),
        line([8, 6.25], [8, 14.25]),
      ],
      0,
      -0.75,
    ),
  },

  // Things
  {
    name: "blocks",
    shapes: [
      {
        ...line([1.75, 4.25], [6.75, 4.25], [6.75, 9.25], [11.75, 9.25], [11.75, 14.25], [1.75, 14.25]),
        closed: true,
        radius: 1.5,
        // The inner corner stays sharp, so the dividers meet it in one point
        radii: [undefined, undefined, 0.001],
      },
      line([1.75, 9.25], [6.75, 9.25], [6.75, 14.25]),
      { type: "rect", x: 9.75, y: 1.75, w: 4.5, h: 4.5, r: 1.5 },
    ],
  },
  {
    name: "puzzle",
    note: "One tab out on top, one socket in on the right, both full knobs: a piece, not a shape with two noses",
    shapes: [
      { type: "path", d: "M3.5 5 H6.75 A1.75 1.75 0 1 1 9.25 5 H12.5 V8.25 A1.75 1.75 0 1 0 12.5 10.75 V14 H3.5 Z" },
    ],
  },
  {
    name: "qr-code",
    note: "Three finder squares with their center module, and loose modules in the free corner",
    shapes: [
      { type: "rect", x: 1.75, y: 1.75, w: 5, h: 5, r: 1.25 },
      { type: "rect", x: 9.25, y: 1.75, w: 5, h: 5, r: 1.25 },
      { type: "rect", x: 1.75, y: 9.25, w: 5, h: 5, r: 1.25 },
      markDot(4.25, 4.25),
      markDot(11.75, 4.25),
      markDot(4.25, 11.75),
      markDot(10.25, 10.25),
      markDot(13.25, 13.25),
      line([13.25, 9.75], [13.25, 10.5]),
      line([9.75, 13.25], [10.5, 13.25]),
    ],
  },
  {
    name: "rss",
    shapes: nudge(
      [
        // Dot to inner arc and inner arc to outer arc keep the same clear space
        markDot(3.75, 12.25),
        { type: "path", d: "M2.75 7.5 A5.75 5.75 0 0 1 8.5 13.25" },
        { type: "path", d: "M2.75 3.25 A10 10 0 0 1 12.75 13.25" },
      ],
      0.25,
      -0.25,
    ),
  },
  {
    name: "flag-triangle-right",
    note: "Pole and flag in one line, so they join",
    shapes: [
      {
        ...line([4.25, 13.75], [4.25, 2.25], [12.25, 5.5], [4.25, 8.75]),
        radius: 0.75,
        radii: [undefined, undefined, 0],
        part: "flag",
      },
    ],
  },
  {
    name: "flag-triangle-left",
    note: "flag-triangle-right mirrored",
    shapes: [
      {
        ...line([11.75, 13.75], [11.75, 2.25], [3.75, 5.5], [11.75, 8.75]),
        radius: 0.75,
        radii: [undefined, undefined, 0],
        part: "flag",
      },
    ],
  },
  {
    name: "construction",
    shapes: nudge(
      [
        { type: "rect", x: 1.75, y: 4.25, w: 12.5, h: 5.5, r: 1 },
        // The stripes sit symmetric about the center
        line([4.5, 9.75], [7, 4.25]),
        line([9, 9.75], [11.5, 4.25]),
        line([4, 9.75], [4, 14.25]),
        line([12, 9.75], [12, 14.25]),
      ],
      0,
      -1.25,
    ),
  },
  {
    name: "square-kanban-plus",
    shapes: [squareOutline, line([5, 5], [5, 11]), line([8, 5], [8, 8.5]), line([11, 5], [11, 7]), ...badges.plus],
  },
  // Dashed squares: corner arcs and one dash per side, 3 apart, like design.ts draws them
  { name: "square-dashed-bottom", shapes: dashedBottom },
  {
    name: "square-dashed-bottom-code",
    shapes: [
      ...dashedBottom,
      line([6.25, 5.25], [4.75, 6.75], [6.25, 8.25]),
      line([9.75, 5.25], [11.25, 6.75], [9.75, 8.25]),
    ],
  },
  {
    name: "square-dashed-kanban",
    shapes: [
      { type: "path", d: "M1.75 4.25 A2.5 2.5 0 0 1 4.25 1.75" },
      line([7.25, 1.75], [8.75, 1.75]),
      { type: "path", d: "M11.75 1.75 A2.5 2.5 0 0 1 14.25 4.25" },
      line([14.25, 7.25], [14.25, 8.75]),
      { type: "path", d: "M14.25 11.75 A2.5 2.5 0 0 1 11.75 14.25" },
      line([8.75, 14.25], [7.25, 14.25]),
      { type: "path", d: "M4.25 14.25 A2.5 2.5 0 0 1 1.75 11.75" },
      line([1.75, 8.75], [1.75, 7.25]),
      line([5, 5], [5, 11]),
      line([8, 5], [8, 8.5]),
      line([11, 5], [11, 9.75]),
    ],
  },

  // AI

  // Code glyphs
  {
    name: "code-editor",
    shapes: [
      { type: "rect", x: 1.75, y: 2.75, w: 12.5, h: 10.5, r: 2.5 },
      line([5.25, 2.75], [5.25, 13.25]),
      line([8, 6.5], [11.5, 6.5]),
      line([9.5, 9.5], [11.5, 9.5]),
    ],
  },

  // Charts
  {
    name: "chart-bar-axis-x",
    shapes: [
      line([1.75, 13.75], [14.25, 13.75]),
      { type: "rect", x: 2, y: 7.25, w: 2, h: 3.5, r: 1 },
      { type: "rect", x: 7, y: 2.25, w: 2, h: 8.5, r: 1 },
      { type: "rect", x: 12, y: 5.25, w: 2, h: 5.5, r: 1 },
    ],
  },
  {
    name: "chart-bar-stacked",
    shapes: [
      axes,
      { type: "rect", x: 5.25, y: 2.25, w: 8.5, h: 3, r: 1 },
      line([9.75, 2.25], [9.75, 5.25]),
      { type: "rect", x: 5.25, y: 7.75, w: 6, h: 3, r: 1 },
      line([8.25, 7.75], [8.25, 10.75]),
    ],
  },
  {
    name: "chart-column-stacked",
    shapes: [
      axes,
      { type: "rect", x: 5.25, y: 2.25, w: 3, h: 8.5, r: 1 },
      line([5.25, 6.5], [8.25, 6.5]),
      { type: "rect", x: 10.75, y: 4.75, w: 3, h: 6, r: 1 },
      line([10.75, 7.75], [13.75, 7.75]),
    ],
  },
  {
    name: "chart-column-horizontal",
    shapes: [
      axes,
      line([5.25, 4.75], [9, 4.75]),
      line([5.25, 7.75], [12.5, 7.75]),
      line([5.25, 10.75], [10.25, 10.75]),
    ],
  },
  {
    name: "chart-column-trend-up",
    aliases: ["chart-no-axes-combined"],
    shapes: [
      line([3.5, 13.75], [3.5, 11.75]),
      line([6.5, 13.75], [6.5, 10.5]),
      line([9.5, 13.75], [9.5, 9.25]),
      line([12.5, 13.75], [12.5, 8]),
      { ...line([1.75, 7.5], [6.25, 3.75], [9, 5.75], [14.25, 2.25]), radius: 0.75, part: "line" },
    ],
  },
  {
    name: "chart-column-trend-down",
    shapes: [
      line([3.5, 13.75], [3.5, 8]),
      line([6.5, 13.75], [6.5, 9.25]),
      line([9.5, 13.75], [9.5, 10.5]),
      line([12.5, 13.75], [12.5, 11.75]),
      { ...line([1.75, 2.25], [7, 5.75], [9.75, 3.75], [14.25, 7.5]), radius: 0.75, part: "line" },
    ],
  },
  {
    name: "chart-bubble",
    shapes: [
      { type: "circle", cx: 10.25, cy: 5.5, r: 3.75 },
      { type: "circle", cx: 4.75, cy: 11, r: 2.25 },
      { type: "circle", cx: 11.75, cy: 12.75, r: 1.5 },
    ],
  },
  { name: "square-chart", shapes: squareChart },
  { name: "square-chart-bookmark", shapes: [...squareChart, ...badges.bookmark] },
  { name: "square-chart-heart", shapes: [...squareChart, ...badges.heart] },
  { name: "square-chart-minus", shapes: [...squareChart, ...badges.minus] },
  { name: "square-chart-pen", shapes: [...squareChart, ...badges.pen] },
  { name: "square-chart-plus", shapes: [...squareChart, ...badges.plus] },
  { name: "square-chart-search", shapes: [...squareChart, ...badges.search] },
  { name: "square-chart-settings", shapes: [...squareChart, ...badges.settings] },
  { name: "square-chart-user", shapes: [...squareChart, ...badges.user] },

  // Diagrams and graphs
  {
    name: "diagram-flow-horizontal",
    note: "One small node branching into two, left to right: lighter than network turned",
    shapes: [
      { type: "rect", x: 1.75, y: 6.5, w: 3, h: 3, r: 1 },
      { type: "rect", x: 11.25, y: 1.75, w: 3, h: 3, r: 1 },
      { type: "rect", x: 11.25, y: 11.25, w: 3, h: 3, r: 1 },
      line([4.75, 8], [8, 8]),
      { ...line([11.25, 3.25], [8, 3.25], [8, 12.75], [11.25, 12.75]), radius: 1.5 },
    ],
  },
  {
    name: "graph-hub",
    shapes: [
      gitNode(8, 3.5),
      gitNode(3.25, 12.25),
      gitNode(8, 12.25),
      gitNode(12.75, 12.25),
      line([8, 5.75], [8, 10]),
      { type: "path", d: "M8 7.75 H5.25 A2 2 0 0 0 3.25 9.75 V10" },
      { type: "path", d: "M8 7.75 H10.75 A2 2 0 0 1 12.75 9.75 V10" },
    ],
  },
  {
    name: "graph-path",
    shapes: [
      gitNode(3.5, 12),
      gitNode(6.25, 5.25),
      gitNode(9.75, 10.75),
      gitNode(12.5, 4),
      edge([3.5, 12], [6.25, 5.25]),
      edge([6.25, 5.25], [9.75, 10.75]),
      edge([9.75, 10.75], [12.5, 4]),
    ],
  },
  {
    name: "graph-ring",
    shapes: nudge(
      [gitNode(8, 3), gitNode(12.55, 10.88), gitNode(3.45, 10.88), ...ringArcs(8, 8.25, 5.25, [-90, 30, 150])],
      0,
      0.5,
    ),
  },
  {
    name: "graph-star",
    shapes: [
      gitNode(8, 8),
      ...(
        [
          [3.5, 3.5],
          [12.5, 3.5],
          [12.5, 12.5],
          [3.5, 12.5],
        ] as Point[]
      ).flatMap((point) => [gitNode(point[0], point[1]), edge([8, 8], point)]),
    ],
  },
  {
    name: "waypoints",
    shapes: [
      gitNode(8, 3.25),
      gitNode(3.25, 8),
      gitNode(12.75, 8),
      gitNode(8, 12.75),
      edge([8, 3.25], [3.25, 8]),
      edge([3.25, 8], [12.75, 8]),
      edge([12.75, 8], [8, 12.75]),
    ],
  },
  {
    name: "webhook",
    note: "Three nodes, each sending a hook on to the next",
    shapes: webhook,
  },
  { name: "webhook-off", shapes: [...webhook, slash] },

  // Git
  { name: "git-pull-request-arrow", shapes: [...prSource, ...prTargetArrow] },
  {
    name: "git-merge-conflict",
    note: "git-merge whose branch ends in an × instead of a node",
    shapes: [
      gitNode(4.5, 3.75),
      line([4.5, 6], [4.5, 13.75]),
      { type: "path", d: "M4.5 6.5 C4.5 9.25 6.25 11 9 11", part: "branch" },
      line([10.5, 9.5], [13.5, 12.5]),
      line([13.5, 9.5], [10.5, 12.5]),
    ],
  },

  // Servers and storage
  {
    name: "database-backup",
    shapes: [...database, ...badges.history],
  },
  {
    name: "server-crash",
    shapes: [...server, ...badges.bolt],
  },
  {
    name: "server-nas",
    shapes: [
      { type: "rect", x: 1.75, y: 2.75, w: 12.5, h: 10.5, r: 2.5 },
      markDot(4.75, 8),
      line([8, 5.75], [8, 10.25]),
      line([11, 5.75], [11, 10.25]),
    ],
  },

  // Split
  {
    name: "split-x",
    note: "An object cut in two halves along its middle",
    shapes: [
      { ...line([5, 2.25], [1.75, 2.25], [1.75, 13.75], [5, 13.75]), radius: 2.5 },
      { ...line([11, 2.25], [14.25, 2.25], [14.25, 13.75], [11, 13.75]), radius: 2.5 },
      line([8, 1.75], [8, 14.25]),
    ],
  },
  {
    name: "split-video",
    note: "A playhead splits a clip in two",
    shapes: [
      { ...line([6.25, 1.75], [9.75, 1.75], [8, 4]), closed: true, radius: 0.5, part: "head" },
      line([8, 4], [8, 14.25]),
      { ...line([5, 6], [1.75, 6], [1.75, 12], [5, 12]), radius: 1.5 },
      { ...line([11, 6], [14.25, 6], [14.25, 12], [11, 12]), radius: 1.5 },
    ],
  },

  // Work
  {
    name: "logs",
    shapes: [
      line([2, 4], [2.75, 4]),
      line([2, 8], [2.75, 8]),
      line([2, 12], [2.75, 12]),
      line([5.75, 4], [6.5, 4]),
      line([5.75, 8], [6.5, 8]),
      line([5.75, 12], [6.5, 12]),
      line([9.5, 4], [14, 4]),
      line([9.5, 8], [12.5, 8]),
      line([9.5, 12], [13.25, 12]),
    ],
  },
  { name: "timeline-vertical", shapes: timelineVertical },
  {
    name: "timeline",
    shapes: [
      line([1.75, 8], [14.25, 8]),
      { type: "rect", x: 1.75, y: 1.75, w: 5.5, h: 3.25, r: 1 },
      line([4.5, 5], [4.5, 8]),
      { type: "rect", x: 8.75, y: 11, w: 5.5, h: 3.25, r: 1 },
      line([11.5, 8], [11.5, 11]),
    ],
  },
  {
    name: "workflow-x",
    note: "workflow whose second step is an ×",
    shapes: [
      { type: "rect", x: 1.75, y: 1.75, w: 5, h: 5, r: 1.5 },
      { type: "path", d: "M4.25 6.75 V9.75 A2 2 0 0 0 6.25 11.75 H8.5" },
      line([10.25, 10], [13.5, 13.25]),
      line([13.5, 10], [10.25, 13.25]),
    ],
  },
]
