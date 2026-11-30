import { coreIcons, forwardAllShapes } from "./core.ts"
// Files, folders and mail
import type { IconDraft, IconShape, Point } from "./engine.ts"
import {
  badges,
  dot,
  markDot,
  fileFold,
  fileOutline,
  folderOutline,
  line,
  mirrorX,
  nudge,
  shapesOf,
  radiusFor,
} from "./kit.ts"
import { bookClosed, glyphOne, serifT } from "./text.ts"

// Cutters that aren't corner badges (arrows through the file, the scan beam, the mail dot); corner badges come from kit.ts
const badge = (shape: IconShape): IconShape => ({ ...shape, part: "badge", cut: "around" })
const slash: IconShape = { ...line([2.75, 13.25], [13.25, 2.75]), part: "slash", cut: "left" }

const archiveBody: IconShape[] = shapesOf(coreIcons, "archive").slice(0, 2)
const mailBody: IconShape[] = shapesOf(coreIcons, "mail")
// The one package, for package and every package-* variant. The strap runs parallel to the lid's right edge from the
// lid's left edge to the fold, then carries on down the right side for `strapDrop`
const strapDrop = 2.25
const packageBody: IconShape[] = [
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
  { ...line([2.25, 4.75], [8, 7.75], [13.75, 4.75]), radius: 0.5 },
  line([8, 7.75], [8, 14.25]),
  line([5.125, 3.25], [10.875, 6.25], [10.875, 6.25 + strapDrop]),
]
// package-open's rim, drawn once, and its flaps: each hinged on one rim edge and laid out by `flapReach` along the
// box's other top edge. A flap is drawn without its hinge (the rim draws that) and ends on the rim's corner points, so
// the engine joins it to the rim and nothing is drawn twice.
const flapReach = 1.125
const rim = { left: [4, 7], front: [8, 9], right: [12, 7], back: [8, 5] } as const
const packageRim: IconShape = {
  ...line([...rim.left], [...rim.front], [...rim.right], [...rim.back]),
  closed: true,
  radius: 0.5,
}
const flap = (a: readonly [number, number], b: readonly [number, number], dx: number, dy: number): IconShape => ({
  ...line([a[0], a[1]], [a[0] + dx, a[1] + dy], [b[0] + dx, b[1] + dy], [b[0], b[1]]),
  radius: 0.5,
  part: "flap",
})
const packageFlaps: IconShape[] = [
  packageRim,
  flap(rim.left, rim.front, -2 * flapReach, flapReach),
  flap(rim.right, rim.front, 2 * flapReach, flapReach),
  flap(rim.left, rim.back, -2 * flapReach, -flapReach),
  flap(rim.right, rim.back, 2 * flapReach, -flapReach),
]
const saveBody: IconShape[] = shapesOf(coreIcons, "save")
const trashBody: IconShape[] = shapesOf(coreIcons, "trash")
const file = [fileOutline, fileFold]

// Bases from core, so a fix to the base reaches every variant
const folder = shapesOf(coreIcons, "folder")
// The folder outline opened at the bottom around a ring of radius r at (cx, cy), its ends 0.5 clear of the ring
// (folder-archive's zipper pull)
const folderOpenAt = (cx: number, cy: number, r: number): IconShape => {
  const [topLeft, tab, tabFoot, topRight, bottomRight, bottomLeft] = folderOutline.points as Point[]
  const y = bottomLeft![1]
  const reach = r + 1.75
  const dx = Math.round(Math.sqrt(reach * reach - (y - cy) ** 2) * 100) / 100
  return {
    ...folderOutline,
    closed: false,
    points: [[cx - dx, y], bottomLeft!, topLeft!, tab!, tabFoot!, topRight!, bottomRight!, [cx + dx, y]],
  }
}
const folderOpen = shapesOf(coreIcons, "folder-open")

export const filesIcons: IconDraft[] = [
  // Archive
  {
    name: "archive-arrow-down",
    shapes: [
      ...archiveBody,
      { ...line([8, 8.25], [8, 11.25]), part: "arrow" },
      { ...line([6.5, 9.75], [8, 11.25], [9.5, 9.75]), part: "arrow" },
    ],
  },
  {
    name: "archive-arrow-up",
    shapes: [
      ...archiveBody,
      { ...line([8, 11.25], [8, 8.25]), part: "arrow" },
      { ...line([6.5, 9.75], [8, 8.25], [9.5, 9.75]), part: "arrow" },
    ],
  },
  {
    name: "archive-x",
    shapes: [...archiveBody, ...badges.x],
  },

  // Files with a mark inside
  {
    name: "file-archive",
    shapes: [...file, line([6.5, 1.75], [6.5, 8.75]), { type: "rect", x: 5.25, y: 8.75, w: 2.5, h: 3, r: 0.75 }],
  },
  {
    name: "file-braces",
    shapes: [
      ...file,
      {
        type: "path",
        d: "M6.75 7.75 H6.5 A1 1 0 0 0 5.5 8.75 V9.5 L4.75 10 L5.5 10.5 V11.25 A1 1 0 0 0 6.5 12.25 H6.75",
      },
      {
        type: "path",
        d: "M9.25 7.75 H9.5 A1 1 0 0 1 10.5 8.75 V9.5 L11.25 10 L10.5 10.5 V11.25 A1 1 0 0 1 9.5 12.25 H9.25",
      },
    ],
  },
  {
    name: "file-chart-column",
    shapes: [...file, line([5.25, 11.75], [5.25, 10]), line([8, 11.75], [8, 8]), line([10.75, 11.75], [10.75, 9.5])],
  },
  {
    name: "file-chart-column-increasing",
    shapes: [...file, line([5.25, 11.75], [5.25, 10.5]), line([8, 11.75], [8, 9.25]), line([10.75, 11.75], [10.75, 8])],
  },
  {
    name: "file-chart-line",
    shapes: [...file, { ...line([5.25, 11.75], [7.25, 9.25], [8.75, 10.75], [10.75, 8.25]), radius: 0.5 }],
  },
  {
    name: "file-chart-pie",
    // A chart is the file's content, so it sits inside
    shapes: [
      ...file,
      { type: "circle", cx: 7.75, cy: 10, r: 2.5 },
      { ...line([7.75, 7.5], [7.75, 10], [10.25, 10]), radius: 0.25 },
    ],
  },
  // A check is a state, so it sits on the corner
  { name: "file-check", aliases: ["file-check-corner"], shapes: [...file, ...badges.check] },
  { name: "file-clock", shapes: [...file, ...badges.clock] },
  {
    name: "file-database",
    shapes: [
      ...file,
      { type: "path", d: "M5.25 8.25 A2.75 1 0 1 0 10.75 8.25 A2.75 1 0 1 0 5.25 8.25 Z" },
      { type: "path", d: "M5.25 8.25 V11.25 A2.75 1 0 0 0 10.75 11.25 V8.25" },
    ],
  },
  {
    name: "file-diff",
    shapes: [...file, line([8, 7], [8, 10]), line([6.5, 8.5], [9.5, 8.5]), line([6.5, 12], [9.5, 12])],
  },
  {
    name: "file-digit",
    shapes: [...file, { type: "rect", x: 4.75, y: 8, w: 2.5, h: 4, r: 1.25 }, ...glyphOne(10.5, 8, 12, 2)],
  },
  {
    name: "file-down",
    shapes: [
      ...file,
      { ...line([8, 7.5], [8, 12]), part: "arrow" },
      { ...line([6, 10], [8, 12], [10, 10]), part: "arrow" },
    ],
  },
  {
    name: "file-up",
    shapes: [
      ...file,
      { ...line([8, 12], [8, 7.5]), part: "arrow" },
      { ...line([6, 9.5], [8, 7.5], [10, 9.5]), part: "arrow" },
    ],
  },
  { name: "file-exclamation-point", shapes: [...file, ...badges.alert] },
  { name: "file-heart", shapes: [...file, ...badges.heart] },
  {
    name: "file-image",
    shapes: [
      ...file,
      // Like core's image: the mountain starts and ends just inside the walls, so its caps hide in their strokes
      { type: "circle", cx: 10.25, cy: 9.25, r: 1, part: "sun" },
      { ...line([3.25, 12], [5.75, 9.5], [10, 13.75]), radius: 0.75 },
    ],
  },
  {
    name: "file-input",
    // The file stays where file has it; the arrow crosses its side 1 out
    shapes: [
      ...file,
      badge({ ...line([1.75, 10], [8.25, 10]), part: "arrow" }),
      badge({ ...line([6, 7.75], [8.25, 10], [6, 12.25]), part: "arrow" }),
    ],
  },
  {
    name: "file-output",
    // The file stays where file has it; the arrow crosses its side 1 out
    shapes: [
      ...file,
      badge({ ...line([7.75, 10], [14.25, 10]), part: "arrow" }),
      badge({ ...line([12, 7.75], [14.25, 10], [12, 12.25]), part: "arrow" }),
    ],
  },
  { name: "file-key", shapes: [...file, ...badges.key] },
  {
    name: "file-lock",
    shapes: [...file, ...badges.lock],
  },
  { name: "file-minus", shapes: [...file, ...badges.minus] },
  { name: "file-x", shapes: [...file, ...badges.x] },
  { name: "file-music", shapes: [...file, ...badges.music] },
  { name: "file-pen", shapes: [...file, ...badges.pen] },
  { name: "file-pen-line", shapes: [...file, line([5.25, 8.5], [8.25, 8.5]), ...badges.pen] },
  {
    name: "file-play",
    shapes: [
      ...file,
      { ...line([6.5, 7.75], [10.25, 10], [6.5, 12.25]), closed: true, radius: radiusFor(4.5, 0.2), solid: true },
    ],
  },
  { name: "file-scan", shapes: [...file, badge({ ...line([1.75, 10], [14.25, 10]), part: "beam" })] },
  // Searching is an action, so it sits on the corner
  { name: "file-search", aliases: ["file-search-corner"], shapes: [...file, ...badges.search] },
  {
    name: "file-sliders",
    shapes: [
      ...file,
      line([5.25, 8.25], [10.75, 8.25]),
      line([9, 7.5], [9, 9]),
      line([5.25, 11.25], [10.75, 11.25]),
      line([7, 10.5], [7, 12]),
    ],
  },
  {
    name: "file-spreadsheet",
    shapes: [
      ...file,
      { type: "rect", x: 5, y: 8, w: 6, h: 4.5, r: 1 },
      line([8, 8], [8, 12.5]),
      line([5, 10.25], [11, 10.25]),
    ],
  },
  {
    name: "file-symlink",
    shapes: [
      ...file,
      { type: "path", d: "M5.25 12.25 V11 A2 2 0 0 1 7.25 9 H10.75" },
      { ...line([9, 7.25], [10.75, 9], [9, 10.75]), part: "head" },
    ],
  },
  {
    name: "file-terminal",
    shapes: [
      ...file,
      line([5.25, 8.25], [7, 10], [5.25, 11.75]),
      { ...line([8.75, 11.75], [10.75, 11.75]), part: "cursor" },
    ],
  },
  { name: "file-type", shapes: [...file, ...serifT(8, 7.75, 12, 5)] },
  { name: "file-user", shapes: [...file, ...badges.user] },
  {
    name: "file-video-camera",
    shapes: [
      ...file,
      { type: "rect", x: 4.75, y: 8.75, w: 4, h: 3.5, r: 1 },
      { ...line([8.75, 9.75], [11.25, 8.75], [11.25, 12.25], [8.75, 11.25]), radius: 0.25 },
    ],
  },
  {
    name: "file-volume",
    shapes: [
      ...file,
      { ...line([5, 9], [6.25, 9], [8.25, 7.5], [8.25, 12.5], [6.25, 11], [5, 11]), closed: true, radius: 0.25 },
      { type: "path", d: "M10.25 8.75 A1.75 1.75 0 0 1 10.25 11.25", part: "wave" },
    ],
  },
  {
    name: "files",
    aliases: ["file-stack"],
    // The front file top right, the back one peeking out bottom left, so its fold stays clear of the back sheet
    shapes: [
      {
        type: "line",
        points: [
          [5.25, 1.75],
          [10.25, 1.75],
          [13.75, 5.25],
          [13.75, 11.25],
          [5.25, 11.25],
        ],
        closed: true,
        radius: 2,
        radii: [undefined, 0.5, 0.5],
      },
      { ...line([10.25, 1.75], [10.25, 5.25], [13.75, 5.25]), radius: 1 },
      { ...line([5.25, 4.75], [2.25, 4.75], [2.25, 14.25], [10.75, 14.25], [10.75, 11.25]), radius: 2 },
    ],
  },

  // Folders
  { name: "folder-check", shapes: [...folder, ...badges.check] },
  { name: "folder-minus", shapes: [...folder, ...badges.minus] },
  { name: "folder-x", shapes: [...folder, ...badges.x] },
  { name: "folder-clock", shapes: [...folder, ...badges.clock] },
  { name: "folder-pen", shapes: [...folder, ...badges.pen] },
  { name: "folder-bookmark", shapes: [...folder, ...badges.bookmark] },
  { name: "folder-closed", shapes: [...folder, line([1.75, 6.75], [14.25, 6.75])] },
  {
    name: "folder-code",
    shapes: [...folder, line([6.5, 7.25], [5, 9], [6.5, 10.75]), line([9.5, 7.25], [11, 9], [9.5, 10.75])],
  },
  { name: "folder-dot", shapes: [...folder, dot(8, 9)] },
  {
    name: "folder-down",
    shapes: [
      ...folder,
      { ...line([8, 7], [8, 11.25]), part: "arrow" },
      { ...line([6.25, 9.5], [8, 11.25], [9.75, 9.5]), part: "arrow" },
    ],
  },
  {
    name: "folder-up",
    shapes: [
      ...folder,
      { ...line([8, 11.25], [8, 7]), part: "arrow" },
      { ...line([6.25, 8.75], [8, 7], [9.75, 8.75]), part: "arrow" },
    ],
  },
  {
    name: "folder-git",
    shapes: [...folder, { type: "circle", cx: 8, cy: 9, r: 1.25 }, line([4.5, 9], [6, 9]), line([10, 9], [11.5, 9])],
  },
  { name: "folder-heart", shapes: [...folder, ...badges.heart] },
  {
    name: "folder-input",
    shapes: [
      ...folder,
      badge({ ...line([1.75, 9], [8.75, 9]), part: "arrow" }),
      badge({ ...line([6.5, 6.75], [8.75, 9], [6.5, 11.25]), part: "arrow" }),
    ],
  },
  {
    name: "folder-output",
    shapes: [
      ...folder,
      badge({ ...line([7.25, 9], [14.25, 9]), part: "arrow" }),
      badge({ ...line([12, 6.75], [14.25, 9], [12, 11.25]), part: "arrow" }),
    ],
  },
  {
    name: "folder-kanban",
    shapes: [...folder, line([5, 7], [5, 10.75]), line([8, 7], [8, 9.25]), line([11, 7], [11, 8.5])],
  },
  { name: "folder-key", shapes: [...folder, ...badges.key] },
  {
    name: "folder-lock",
    shapes: [...folder, ...badges.lock],
  },
  {
    name: "folder-open-dot",
    // Core's folder-open as it is, the dot centered on the front panel
    shapes: [folderOpen[0]!, { ...folderOpen[1]!, part: "front" }, dot(8.25, 10.25)],
  },
  { name: "folder-search", aliases: ["folder-search-2"], shapes: [...folder, ...badges.search] },
  {
    name: "folder-symlink",
    shapes: [
      ...folder,
      { type: "path", d: "M5 11.25 V10.5 A1.75 1.75 0 0 1 6.75 8.75 H10.75" },
      { ...line([9, 7], [10.75, 8.75], [9, 10.5]), part: "head" },
    ],
  },
  { name: "folder-user", shapes: [...folder, ...badges.user] },
  {
    name: "folders",
    shapes: [
      {
        type: "line",
        points: [
          [4.75, 5.25],
          [8, 5.25],
          [9.5, 6.75],
          [14.25, 6.75],
          [14.25, 13.75],
          [4.75, 13.75],
        ],
        closed: true,
        radius: 1.5,
      },
      { type: "path", d: "M1.75 10.75 V4.25 A2 2 0 0 1 3.75 2.25 H8.25" },
    ],
  },

  // Mail
  { name: "mail-check", shapes: [...mailBody, ...badges.check] },
  { name: "mail-minus", shapes: [...mailBody, ...badges.minus] },
  { name: "mail-plus", shapes: [...mailBody, ...badges.plus] },
  { name: "mail-x", shapes: [...mailBody, ...badges.x] },
  { name: "mail-clock", shapes: [...mailBody, ...badges.clock] },
  { name: "mail-pen", shapes: [...mailBody, ...badges.pen] },
  { name: "mail-search", shapes: [...mailBody, ...badges.search] },
  { name: "mail-badge", shapes: [...mailBody, badge({ type: "circle", cx: 12.5, cy: 3.5, r: 1.75 })] },
  { name: "mail-dot", shapes: [...mailBody, badge(dot(13, 3))] },
  {
    name: "mail-exclamation-point",
    shapes: [...mailBody, ...badges.alert],
  },
  {
    name: "mailbox",
    // The rounded box seen from the side, its door at the front, and a raised flag whose pole runs down the side panel
    // to a pivot
    shapes: [
      { type: "path", d: "M4.75 5.25 H11.25 A3 3 0 0 1 14.25 8.25 V13.75 H1.75 V8.25 A3 3 0 0 1 4.75 5.25 Z" },
      { type: "path", d: "M7.75 13.75 V8.25 A3 3 0 0 0 4.75 5.25" },
      { ...line([11, 10.75], [11, 1.75], [14, 2.75], [11, 3.75]), radius: 0.25, part: "flag" },
      markDot(11, 10.75),
    ],
  },
  {
    name: "mails",
    shapes: [
      { type: "rect", x: 4.75, y: 5.25, w: 9.5, h: 8.5, r: 2 },
      { ...line([5.75, 7], [9.5, 9.5], [13.25, 7]), radius: 1, part: "flap" },
      { type: "path", d: "M1.75 10.75 V4.25 A2 2 0 0 1 3.75 2.25 H11.25" },
    ],
  },
  {
    name: "reply-all",
    // forward-all mirrored, so its second head sits the same (core.ts, the forward family)
    shapes: mirrorX(forwardAllShapes),
  },
  {
    name: "send-horizontal",
    shapes: [
      { ...line([2.25, 2.5], [14, 8], [2.25, 13.5], [4.5, 8]), closed: true, radius: 1 },
      line([4.5, 8], [8.5, 8]),
    ],
  },

  // Packages
  { name: "package", shapes: packageBody },
  { name: "package-check", shapes: [...packageBody, ...badges.check] },
  { name: "package-minus", shapes: [...packageBody, ...badges.minus] },
  { name: "package-plus", shapes: [...packageBody, ...badges.plus] },
  { name: "package-pen", shapes: [...packageBody, ...badges.pen] },
  // Moved here from development.ts, so it draws the same package as the others
  { name: "package-x", shapes: [...packageBody, ...badges.x] },
  // The lens cuts the strap's side part away and would leave a stub at its bend, so the strap stops at the fold here
  {
    name: "package-search",
    shapes: [...packageBody.slice(0, -1), line([5.125, 3.25], [10.875, 6.25]), ...badges.search],
  },
  // The open box: all four flaps fold flat out from the rim, back ones backwards, front ones forwards, every flap edge
  // parallel to the box's own edges. The front flaps hide the top of the side walls, which start on their edges.
  {
    name: "package-open",
    shapes: nudge(
      [
        { ...line([4, 9.25], [4, 12.5], [8, 14.5], [12, 12.5], [12, 9.25]), radius: 1 },
        line([8, 9], [8, 14.5]),
        ...packageFlaps,
      ],
      0,
      -1.25,
    ),
  },

  // Save and trash
  { name: "save-check", shapes: [...saveBody, ...badges.check] },
  { name: "save-plus", shapes: [...saveBody, ...badges.plus] },
  { name: "save-pen", shapes: [...saveBody, ...badges.pen] },
  { name: "save-off", shapes: [...saveBody, slash] },
  { name: "trash-off", shapes: [...trashBody, slash] },
  {
    name: "shredder",
    shapes: [
      {
        ...line([4.25, 7.75], [4.25, 1.75], [9.25, 1.75], [11.75, 4.25], [11.75, 7.75]),
        radius: 1.5,
        radii: [undefined, 1.5, 0.5, 0.5],
      },
      line([1.75, 7.75], [14.25, 7.75]),
      { ...line([5, 10.75], [5, 14.25]), part: "strip" },
      { ...line([8, 10.75], [8, 14.25]), part: "strip" },
      { ...line([11, 10.75], [11, 14.25]), part: "strip" },
    ],
  },
  // Round two
  {
    name: "file-axis-3d",
    shapes: [...file, { ...line([5.25, 7.75], [5.25, 12], [10.75, 12]), radius: 0.5 }, line([5.25, 12], [8.25, 9])],
  },
  {
    name: "file-badge",
    shapes: [...file, ...badges.award],
  },
  {
    name: "file-box",
    shapes: [...file, ...badges.cube],
  },
  {
    name: "file-headphone",
    shapes: [...file, ...badges.headphones],
  },
  {
    name: "folder-archive",
    // A zipper: dashes down from the folder's top edge, the last one running into the ring pull, which sits on the
    // bottom edge; the edge opens around it, 0.5 clear
    shapes: [
      folderOpenAt(9, 13, 1.25),
      line([9, 4], [9, 5.25]),
      line([9, 7.25], [9, 8.5]),
      line([9, 10.5], [9, 11.75]),
      { type: "circle", cx: 9, cy: 13, r: 1.25 },
    ],
  },
  {
    name: "folder-network",
    shapes: [
      { ...line([3.25, 1.75], [6, 1.75], [7.25, 3], [12.75, 3], [12.75, 9], [3.25, 9]), closed: true, radius: 1.5 },
      // Lines end on the node's outer edge, so they join it without pushing a cap into its hole
      line([8, 9], [8, 10.25]),
      { type: "circle", cx: 8, cy: 12.5, r: 1.5 },
      line([1.75, 12.5], [5.75, 12.5]),
      line([10.25, 12.5], [14.25, 12.5]),
    ],
  },
  {
    name: "folder-root",
    shapes: [...folder, { type: "circle", cx: 8, cy: 8.5, r: 1.5 }, line([8, 10], [8, 13.75])],
  },
  {
    name: "folder-tree",
    shapes: [
      {
        ...line([8.25, 1.75], [10.25, 1.75], [11, 2.5], [14.25, 2.5], [14.25, 6.5], [8.25, 6.5]),
        closed: true,
        radius: 1,
      },
      {
        ...line([8.25, 9.5], [10.25, 9.5], [11, 10.25], [14.25, 10.25], [14.25, 14.25], [8.25, 14.25]),
        closed: true,
        radius: 1,
      },
      { type: "path", d: "M2.25 1.75 V10.25 A2 2 0 0 0 4.25 12.25 H5.25" },
      line([2.25, 4.25], [5.25, 4.25]),
    ],
  },
  {
    name: "inbox-stack",
    shapes: [
      {
        type: "path",
        d: "M1.75 8.25 H5 L6 10 H10 L11 8.25 H14.25 V12.25 A2 2 0 0 1 12.25 14.25 H3.75 A2 2 0 0 1 1.75 12.25 Z",
      },
      line([4.25, 5.25], [11.75, 5.25]),
      line([5.75, 2.25], [10.25, 2.25]),
    ],
  },
  {
    name: "package-arrow-bend-up-left",
    shapes: [...packageBody, ...badges.reply],
  },
  {
    name: "post",
    shapes: [
      { type: "rect", x: 1.75, y: 1.75, w: 12.5, h: 12.5, r: 2.5 },
      markDot(5, 5),
      line([8, 5], [11, 5]),
      line([5, 8.25], [11, 8.25]),
      line([5, 11.25], [9, 11.25]),
    ],
  },
  {
    name: "saved-items",
    shapes: [
      { type: "rect", x: 1.75, y: 1.75, w: 12.5, h: 12.5, r: 2.5 },
      { ...line([6.25, 1.75], [6.25, 7.75], [8, 6.25], [9.75, 7.75], [9.75, 1.75]), radius: 0.25 },
    ],
  },
  {
    name: "save-all",
    shapes: [
      {
        ...line([4.75, 4.75], [11.75, 4.75], [14.25, 7.25], [14.25, 14.25], [4.75, 14.25]),
        closed: true,
        radius: 2,
        radii: [undefined, 0.75, 0.75],
      },
      { type: "path", d: "M7 14.25 V11.75 A0.75 0.75 0 0 1 7.75 11 H11.25 A0.75 0.75 0 0 1 12 11.75 V14.25" },
      { ...line([4.75, 11.25], [1.75, 11.25], [1.75, 1.75], [11.25, 1.75], [11.25, 4.75]), radius: 2 },
    ],
  },
  {
    name: "book-arrow-up",
    aliases: ["book-up-2"],
    shapes: [
      bookClosed,
      { ...line([8, 8.5], [8, 4.25]), part: "arrow" },
      { ...line([6.25, 6], [8, 4.25], [9.75, 6]), part: "arrow" },
    ],
  },
  {
    name: "markdown",
    shapes: [
      // Wide like the markdown mark, its corners tighter than a container's
      { type: "rect", x: 1.75, y: 3.25, w: 12.5, h: 9.5, r: 1.5 },
      line([4.25, 10.25], [4.25, 5.75], [6.25, 8.25], [8.25, 5.75], [8.25, 10.25]),
      { ...line([11.25, 5.75], [11.25, 10.25]), part: "arrow" },
      { ...line([10, 9], [11.25, 10.25], [12.5, 9]), part: "arrow" },
    ],
  },
  {
    name: "ungroup",
    shapes: [
      { type: "rect", x: 1.75, y: 1.75, w: 7.5, h: 4.75, r: 1.5 },
      { type: "rect", x: 6.75, y: 9.5, w: 7.5, h: 4.75, r: 1.5 },
    ],
  },
  {
    name: "group",
    note: "ungroup's two boxes, smaller, held together by corner brackets",
    shapes: [
      { ...line([1.75, 4.75], [1.75, 1.75], [4.75, 1.75]), radius: 1 },
      { ...line([11.25, 1.75], [14.25, 1.75], [14.25, 4.75]), radius: 1 },
      { ...line([14.25, 11.25], [14.25, 14.25], [11.25, 14.25]), radius: 1 },
      { ...line([4.75, 14.25], [1.75, 14.25], [1.75, 11.25]), radius: 1 },
      { type: "rect", x: 4, y: 4, w: 5, h: 3, r: 1 },
      { type: "rect", x: 7, y: 9.25, w: 5, h: 3, r: 1 },
    ],
  },
]
