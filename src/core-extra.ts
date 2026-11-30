import { coreIcons, forwardAllShapes } from "./core.ts"
// More core icons, drawn in a second round alongside core.ts (same category). Merge into core.ts once reviewed.
import type { IconDraft, IconShape, Point } from "./engine.ts"
import {
  badge,
  badgeAt,
  badges,
  dot,
  markDot,
  radiusScaled,
  line,
  slash,
  slashAcross,
  starPoints,
  starTips,
  mirrorX,
  mirrorY,
  nudge,
  scaled,
  sparkles,
  underSparkle,
} from "./kit.ts"

// A base drawing from another file, by name, so variants never redraw it
const from = (icons: IconDraft[], name: string, count?: number): IconShape[] => {
  const icon = icons.find((item) => item.name === name)
  if (!icon) throw new Error(`missing base ${name}`)
  return icon.shapes.slice(0, count)
}
const r2 = (value: number) => Math.round(value * 100) / 100

// arrows.ts's pointing hand cut off at the bottom for smartphone-touch: the thumb, the index finger and the closed
// fingers with their knuckles, open below so the cut ends meet the canvas floor once scaled
const handCropped: IconShape[] = [
  {
    type: "path",
    d: "M4.6 13.81 L2.35 10.32 A1.1 1.1 0 0 1 3.97 8.84 L5.25 10.25 V3.5 A1.25 1.25 0 0 1 7.75 3.5 V7.25 H11.75 A1.75 1.75 0 0 1 13.5 9 V13.81",
  },
  line([7.75, 7.25], [7.75, 9.25]),
  line([10.75, 7.25], [10.75, 9.25]),
]

// Bases
const monitor = from(coreIcons, "monitor")
const panelBottom = from(coreIcons, "panel-bottom")
const panelTop = from(coreIcons, "panel-top")
const phone = from(coreIcons, "phone")
const pushpin = from(coreIcons, "pin")
const pinStraight = from(coreIcons, "pin-straight")
const mapPin = from(coreIcons, "map-pin")
const play = from(coreIcons, "play")
const rows = from(coreIcons, "rows")
const scan = from(coreIcons, "scan")
const scanCorners = scan.slice(0, 4)
const search = from(coreIcons, "search")
const send = from(coreIcons, "send")
const server = from(coreIcons, "server")
const settings = from(coreIcons, "settings")
const gear = settings[0]!
const shield = from(coreIcons, "shield")
const sidebar = from(coreIcons, "sidebar")
const sidebarRight = from(coreIcons, "sidebar-right")
const smartphone = from(coreIcons, "smartphone")
const star = from(coreIcons, "star")
const table = from(coreIcons, "table")
const tag = from(coreIcons, "tag")
const trash = from(coreIcons, "trash")
// The user every user-* variant draws (user-plus, user-search, user-lock), so the family stays one figure
const user = from(coreIcons, "user")
const userCircle = from(coreIcons, "user-circle")
const users = from(coreIcons, "users")
const volumeSpeaker = from(coreIcons, "volume", 1)
const wifi = from(coreIcons, "wifi")

// Scales absolute path data by `s` around the origin, then moves it, so a base's curve can come back small as a mark
function place(d: string, s: number, dx: number, dy: number): string {
  let command = ""
  let index = 0
  return d.replace(/[A-Za-z]|-?\d*\.?\d+/g, (token) => {
    if (/[A-Za-z]/.test(token)) {
      command = token
      index = 0
      return token
    }
    const value = Number(token)
    const position = index++
    if (command === "A") {
      const slot = position % 7
      if (slot < 2) return String(r2(value * s))
      if (slot < 5) return token
      return String(r2(value * s + (slot === 5 ? dx : dy)))
    }
    if (command === "H") return String(r2(value * s + dx))
    if (command === "V") return String(r2(value * s + dy))
    return String(r2(value * s + (position % 2 === 0 ? dx : dy)))
  })
}
const pathOf = (shape: IconShape) => (shape.type === "path" ? shape.d : "")
const q = (value: number) => Math.round(value * 4) / 4

// core's cloud, small: inside a screen, or as a mark
const cloudD = pathOf(from(coreIcons, "cloud")[0]!)
const smallCloud = (s: number, cx: number, bottom: number): IconShape => ({
  type: "path",
  d: place(cloudD, s, r2(cx - 8 * s), r2(bottom - 12.38 * s)),
})
// The sparkle (a four-point star), at any size
const sparkleAt = (cx: number, cy: number, r: number): IconShape => {
  const k = r2(r * 0.2)
  return {
    type: "path",
    solid: true,
    d:
      `M${cx} ${cy - r} C${cx + k} ${cy - k} ${cx + k} ${cy - k} ${cx + r} ${cy} ` +
      `C${cx + k} ${cy + k} ${cx + k} ${cy + k} ${cx} ${cy + r} C${cx - k} ${cy + k} ${cx - k} ${cy + k} ${cx - r} ${cy} ` +
      `C${cx - k} ${cy - k} ${cx - k} ${cy - k} ${cx} ${cy - r} Z`,
  }
}
// The slash moved off its usual line, where it would cross a dot or run along a detail (pin, star, server)
const slashFrom = (a: Point, b: Point): IconShape => ({ ...slash, points: [a, b] })

// Panels: the dashed state draws the panel's divider as a dashed line from wall to wall (layout's lines), its end
// dashes joined to the frame
const sidebarClose = line([10.75, 5.75], [9, 8], [10.75, 10.25])
const sidebarOpen = line([9.25, 5.75], [11, 8], [9.25, 10.25])
const sidebarDashes = [line([6.25, 2.75], [6.25, 4.5]), line([6.25, 7], [6.25, 9]), line([6.25, 11.5], [6.25, 13.25])]
const sidebarFrame = sidebar.slice(0, 1)
const panelFrame = panelTop.slice(0, 1)
// Two dashes between the stubs, the same 2.5 rhythm as sidebarDashes: one long middle piece read as a solid line
const panelTopDashes = [
  line([1.75, 6.5], [3.25, 6.5]),
  line([5.75, 6.5], [6.75, 6.5]),
  line([9.25, 6.5], [10.25, 6.5]),
  line([12.75, 6.5], [14.25, 6.5]),
]
const panelTopClose = line([6.25, 11], [8, 9.25], [9.75, 11])
const panelTopOpen = line([6.25, 9.25], [8, 11], [9.75, 9.25])

const userFigure: IconShape[] = [
  { type: "circle", cx: 8, cy: 6.25, r: 1.75 },
  { type: "path", d: "M4.75 11.75 C5 10.25 6.4 9.5 8 9.5 C9.6 9.5 11 10.25 11.25 11.75" },
]
const sendD = send[0]!
const sendFast: IconShape[] = (() => {
  const s = 0.75
  const shrink = ([x, y]: Point): Point => [q(13.25 + (x - 13.25) * s), q(2.75 + (y - 2.75) * s)]
  // Smaller plane, smaller corners (kit.ts's radiusScaled)
  const body =
    sendD.type === "line"
      ? {
          ...sendD,
          points: sendD.points.map(shrink),
          radius: radiusScaled(sendD.radius ?? 0, s),
          radii: sendD.radii?.map((r) => (r === undefined ? r : radiusScaled(r, s))),
        }
      : sendD
  const inner = send[1]!
  return [
    body,
    inner.type === "line" ? { ...inner, points: inner.points.map(shrink) } : inner,
    { ...line([1.75, 14.25], [4.75, 11.25]), part: "trail" },
    { ...line([1.75, 10.25], [3, 9]), part: "trail" },
    { ...line([5.75, 14.25], [7, 13]), part: "trail" },
  ]
})()

const externalOutline = from(coreIcons, "external-link")[0]!

// Three rows with a chevron beside them
const rowsOffsetLeft: IconShape[] = [
  { type: "rect", x: 6.25, y: 1.75, w: 8, h: 2.25, r: 1.125 },
  { type: "rect", x: 6.25, y: 6.875, w: 8, h: 2.25, r: 1.125 },
  { type: "rect", x: 6.25, y: 12, w: 8, h: 2.25, r: 1.125 },
  line([3.5, 6], [1.75, 8], [3.5, 10]),
]

// A five-point star outline turned `degrees` clockwise, sharp tips (star-trail)
const starTurned = (cx: number, cy: number, outer: number, inner: number, degrees: number): IconShape => ({
  type: "line",
  points: Array.from({ length: 10 }, (_, index) => {
    const radius = index % 2 ? inner : outer
    const angle = ((index * 36 + degrees - 90) * Math.PI) / 180
    return [r2(cx + Math.cos(angle) * radius), r2(cy + Math.sin(angle) * radius)] as Point
  }),
  closed: true,
  radius: 0.5,
  radii: starTips(5, 0.5),
})

const variants = (base: string, shapes: IconShape[], list: [string, IconShape[], string[]?][]): IconDraft[] =>
  list.map(([mod, extra, aliases]) => ({
    name: `${base}-${mod}`,
    ...(aliases ? { aliases } : {}),
    shapes: [...shapes, ...extra],
  }))

export const coreExtraIcons: IconDraft[] = [
  // Monitor: marks inside the screen, like monitor-check, settings as a corner badge; pc and speaker stand in front of
  // it, like monitor-smartphone
  ...variants("monitor", monitor, [
    // Bars as close as laptop-chart-column's
    ["chart-columns", [line([5.5, 8.75], [5.5, 7]), line([8, 8.75], [8, 4.75]), line([10.5, 8.75], [10.5, 6])]],
    ["chart-line", [{ ...line([4.75, 8.5], [7, 6.25], [8.75, 7.75], [11.25, 5]), radius: 0.5 }]],
    ["cloud", [smallCloud(0.45, 8, 8.75)]],
    ["dot", [{ type: "circle", cx: 12.75, cy: 3.25, r: 1.5, part: "badge", cut: "around" }]],
    // A detailed mark: in the corner, top right so the stand stays whole
    ["video", badgeAt(badges.video, "top-right")],
    [
      "speaker",
      [
        // Wide enough that the woofer keeps 0.5 clear of the sides
        { type: "rect", x: 8.75, y: 5.25, w: 5.5, h: 9, r: 1.5, cut: "around" },
        { type: "circle", cx: 11.5, cy: 10.75, r: 1 },
        markDot(11.5, 7.75),
        // Only the stand's foot shows, drawn after the speaker so it isn't cut away; it ends where the speaker's cut
        // ends the screen's edges (1.5 from it), like monitor-pc
        line([3.75, 13.75], [6, 13.75]),
      ],
    ],
  ]),
  {
    name: "monitor-pc",
    // computer was the same monitor and tower drawn on its own; this one replaced it
    aliases: ["computer"],
    // The tower in front, wide enough to read as a tower, not a phone: two lines across its full width (the drive
    // bays) and the power button low. Only the stand's foot shows, drawn after the tower so it isn't cut away; it ends
    // where the tower's cut ends the screen's edges (1.5 from it)
    shapes: [
      monitor[0]!,
      { type: "rect", x: 8.25, y: 1.75, w: 6, h: 12.5, r: 1.5, cut: "around" },
      line([8.25, 4.5], [14.25, 4.5]),
      line([8.25, 7.5], [14.25, 7.5]),
      markDot(11.25, 11.75),
      line([3.25, 13.75], [5.5, 13.75]),
    ],
  },

  // Open
  {
    name: "open-in-browser",
    shapes: [
      { ...line([5.5, 12.75], [1.75, 12.75], [1.75, 2.25], [14.25, 2.25], [14.25, 12.75], [10.5, 12.75]), radius: 2.5 },
      line([1.75, 5.75], [14.25, 5.75]),
      { ...line([8, 13.75], [8, 8.5]), part: "arrow" },
      { ...line([6, 10.5], [8, 8.5], [10, 10.5]), part: "arrow" },
    ],
  },

  // Panels and sidebars: a chevron says which way the panel goes, dashes stand in for a hidden panel
  ...variants("panel-top", panelTop, [
    ["close", [panelTopClose]],
    ["open", [panelTopOpen]],
  ]),
  { name: "panel-top-dashed", shapes: [...panelFrame, ...panelTopDashes] },
  ...variants("panel-bottom", panelBottom, [
    ["close", mirrorY([panelTopClose])],
    ["open", mirrorY([panelTopOpen])],
  ]),
  { name: "panel-bottom-dashed", shapes: [...panelFrame, ...mirrorY(panelTopDashes)] },
  ...variants("sidebar", sidebar, [
    ["close", [sidebarClose]],
    ["open", [sidebarOpen]],
    ["pen", badges.pen],
  ]),
  { name: "sidebar-dashed", shapes: [...sidebarFrame, ...sidebarDashes] },
  ...variants("sidebar-right", sidebarRight, [
    ["close", mirrorX([sidebarClose])],
    ["open", mirrorX([sidebarOpen])],
  ]),
  { name: "sidebar-right-dashed", shapes: [...sidebarFrame, ...mirrorX(sidebarDashes)] },

  // Phone: marks in the handset's free top right corner, like phone-call
  ...variants("phone", phone, [
    ["check", [{ ...line([10.25, 3.75], [11.75, 5.25], [14.25, 2.25]), part: "check" }]],
    ["plus", [line([12, 1.75], [12, 6.25]), line([9.75, 4], [14.25, 4])]],
    ["more", [dot(9, 3.25), dot(11.5, 3.25), dot(14, 3.25)]],
    ["log", [line([9.75, 2.25], [14.25, 2.25]), line([11.75, 5.25], [14.25, 5.25])]],
    [
      "message",
      [
        {
          type: "line",
          points: [
            [9.25, 1.75],
            [14.25, 1.75],
            [14.25, 5.25],
            [11.5, 5.25],
            [9.75, 6.75],
            [9.75, 5.25],
            [9.25, 5.25],
          ],
          closed: true,
          radius: 1,
          radii: [undefined, undefined, undefined, 0.25, 0.25, 0.25, 0.25],
        },
      ],
    ],
    ["off", [slashFrom([2.75, 13.25], [13.25, 2.75])]],
  ]),
  // Pins: the pushpin's off states, and map-pin marks bottom right
  {
    name: "pin-off",
    note: "The pin lies along the usual slash, so this one runs the other way, above the center: it crosses the body and leaves the needle whole",
    shapes: [
      ...pushpin,
      {
        ...slashAcross,
        points: [
          [3.75, 1.75],
          [14.25, 12.25],
        ],
      },
    ],
  },
  { name: "pin-straight-off", shapes: [...pinStraight, slash] },
  ...variants("map-pin", mapPin.slice(0, 1), [
    ["search", [{ type: "circle", cx: 7.5, cy: 6.25, r: 1.75 }, line([8.75, 7.5], [10, 8.75])]],
    [
      "star",
      [
        {
          type: "line",
          points: starPoints(8, 7, 5, 2.75, 1.25),
          closed: true,
          radius: 0.5,
          radii: starTips(5, 0.5),
          solid: true,
        },
      ],
    ],
  ]),

  // Play
  // The triangle's lower edge lies along the usual slash, so this one runs the other way
  { name: "play-off", shapes: [...play, slashAcross] },
  // A small play above a progress bar and its knob, so it reads as media progress and not a prompt
  {
    name: "play-progress",
    shapes: [
      { ...line([5.75, 2.25], [11, 5.5], [5.75, 8.75]), closed: true, radius: 0.75, radii: [0.75, 0, 0.75] },
      line([1.75, 12.75], [14.25, 12.75]),
      { type: "circle", cx: 6.25, cy: 12.75, r: 1.5, cut: "around", part: "knob" },
    ],
  },
  {
    name: "play-pause",
    note: "The play and pause toggle: a small play, then pause's bars",
    shapes: [
      {
        type: "line",
        points: [
          [1.75, 3.75],
          [8, 8],
          [1.75, 12.25],
        ],
        closed: true,
        radius: 1.25,
      },
      // Shorter than the play, which looks shorter than it is
      line([11, 4.75], [11, 11.25]),
      line([14, 4.75], [14, 11.25]),
    ],
  },

  // Rows
  ...variants("rows", rows, [
    ["plus", badges.plus, ["rows-2-plus-bottom"]],
    ["minus", badges.minus],
  ]),
  {
    name: "rows-plus-top",
    aliases: ["rows-2-plus-top"],
    shapes: [...rows, ...badgeAt(badges.plus, "top-right")],
  },
  { name: "rows-offset-left", shapes: rowsOffsetLeft },
  { name: "rows-offset-right", shapes: mirrorX(rowsOffsetLeft) },

  // Scan: scan's corners hold the mark
  ...variants("scan", scanCorners, [
    [
      "cube",
      [
        {
          ...line([8, 4.75], [10.75, 6.25], [10.75, 9.75], [8, 11.25], [5.25, 9.75], [5.25, 6.25]),
          closed: true,
          radius: 0.5,
        },
        line([5.25, 6.25], [8, 7.75], [10.75, 6.25]),
        line([8, 7.75], [8, 11.25]),
      ],
      ["scan-box"],
    ],
    // image's picture: the sun top right, the mountain rising from the left
    [
      "image",
      [
        { type: "circle", cx: 10.25, cy: 5.75, r: 1, part: "sun" },
        // Both sides end on one line, so the right one doesn't run on down
        { ...line([4.5, 11], [7, 8.5], [9.5, 11]), radius: 0.5 },
      ],
    ],
    [
      "lock",
      [
        { type: "rect", x: 5.25, y: 7.25, w: 5.5, h: 4, r: 1 },
        { type: "path", d: "M6.5 7.25 V6.25 A1.5 1.5 0 0 1 9.5 6.25 V7.25" },
      ],
    ],
    [
      "qr-code",
      [
        { type: "rect", x: 4.5, y: 4.5, w: 2.5, h: 2.5, r: 0.75 },
        { type: "rect", x: 9, y: 4.5, w: 2.5, h: 2.5, r: 0.75 },
        { type: "rect", x: 4.5, y: 9, w: 2.5, h: 2.5, r: 0.75 },
        markDot(10.25, 10.25),
      ],
    ],
  ]),

  // Search: marks inside the lens, like search-check
  ...variants("search", search, [
    ["chart", [{ ...line([4.5, 8.5], [6.25, 6.5], [7.5, 7.75], [9.5, 5.5]), radius: 0.5 }]],
    ["clock", [{ ...line([7, 4.75], [7, 7], [8.75, 8]), radius: 0.5, part: "hands" }]],
    ["code", [line([5.75, 5.25], [4.5, 7], [5.75, 8.75]), line([8.25, 5.25], [9.5, 7], [8.25, 8.75])]],
  ]),

  // Send
  ...variants("send", send, [
    ["clock", badges.clock],
    ["link", badges.link],
  ]),
  { name: "send-fast", shapes: nudge(sendFast, 0.75, -0.75) },

  // Server
  // The units fill the live area, so the slash runs corner to corner and sticks out past the rounded corners; the lower
  // light sits right on it, so it goes under it
  { name: "server-off", shapes: [...server.slice(0, 3), slashFrom([2.25, 13.75], [13.75, 2.25])] },
  { name: "server-settings", aliases: ["server-cog"], shapes: [...server, ...badges.settings] },

  // Settings: the gear's hole holds the mark, or a badge
  { name: "settings-key", shapes: [gear, markDot(8, 7), line([8, 7], [8, 9.5])] },
  { name: "settings-sparkle", shapes: [gear, sparkleAt(8, 8, 2.25)] },
  { name: "settings-right", shapes: [...settings, ...badges.right] },

  // Share
  {
    name: "share-right",
    shapes: [
      externalOutline,
      // The arrow starts near the center and leaves well out of the box, its head big in the open top right corner
      { type: "path", d: "M7.75 9 C7.75 6 9.5 4.25 11.75 4.25 H14.25", part: "arrow" },
      { ...line([11.75, 1.75], [14.25, 4.25], [11.75, 6.75]), part: "arrow" },
    ],
  },
  {
    name: "forward-all",
    note: "A big arrow, closed, curving up from the bottom left, with a second head behind it",
    shapes: forwardAllShapes,
  },

  // Shield: simple marks sit inside, like shield-plus and shield-user; detailed ones (a padlock, a gear, a key, a
  // globe) are too much for the frame and go in the corner
  ...variants("shield", shield, [
    ["lock", badges.lock],
    ["settings", badges.settings, ["shield-cog"]],
    ["key", badges.key],
    ["globe", badges.globe],
  ]),

  // Smartphone
  ...variants("smartphone", smartphone, [
    ["heart", badges.heart],
    // The waves beside the phone, cutting its right side like a badge
    [
      "nfc",
      badge(
        { type: "path", d: "M12.25 6.25 A2.5 2.5 0 0 1 12.25 9.75", part: "wave" },
        { type: "path", d: "M13.5 4.5 A4.5 4.5 0 0 1 13.5 11.5", part: "wave" },
      ),
    ],
    // A base dot on the top right corner and two waves around it, cutting the corner like a badge. The waves sit at r
    // and 2r, so the gap to the dot and the gap between the waves are the same
    [
      "signal",
      badge(
        markDot(10.75, 5.25),
        { type: "path", d: "M10.75 3 A2.25 2.25 0 0 1 13 5.25", part: "wave" },
        { type: "path", d: "M10.75 0.75 A4.5 4.5 0 0 1 15.25 5.25", part: "wave" },
      ),
    ],
  ]),
  // The phone behind a big pointing hand cut off at the canvas floor: thumb, index finger and the closed fingers, the
  // fingertip on the screen. The phone opens behind the hand (its home dot and bottom are hidden), so it draws its own
  // outline; the hand's cut trims the phone's ends
  {
    name: "smartphone-touch",
    shapes: [
      {
        type: "path",
        d: "M12 10 V4.25 A2.5 2.5 0 0 0 9.5 1.75 H6.5 A2.5 2.5 0 0 0 4 4.25 V11.75 A2.5 2.5 0 0 0 6.5 14.25",
      },
      ...badge(...scaled(handCropped, 0.8, [9.95, 10.6])),
    ],
  },

  // Star
  ...variants("star", star, [
    ["lock", badges.lock],
    // The lower left arm's bottom edge lies along the slash wherever it crosses, so this one cuts below itself and takes
    // the whole arm away instead of leaving a sliver beside it
    ["off", [{ ...slashFrom([2.25, 13.75], [13.75, 2.25]), cut: "right" }]],
    ["arrow-up", badges.up],
  ]),
  // The sparkle rule: the heavy sparkle low left, cutting the leg; a medium one top right, a dot top left
  {
    name: "star-sparkle",
    shapes: [...underSparkle(star), sparkles.heavy(3, 12), sparkles.medium(12.75, 3.25), sparkles.dot(3, 3)],
  },
  {
    name: "star-trail",
    // The star turned 45° toward the top right, so the trails come from behind it: the middle one points into the gap
    // between its back points, all of them short and clear of it
    shapes: [
      starTurned(9.5, 6.75, 5.25, 2.3, 45),
      { ...line([5.75, 10.5], [3, 13.25]), part: "trail" },
      { ...line([3.25, 9.25], [2.25, 10.25]), part: "trail" },
      { ...line([7, 13], [6, 14]), part: "trail" },
    ],
  },

  // Table
  ...variants("table", table, [
    ["code", badges.code],
    ["down", badges.down],
    ["lock", badges.lock],
    ["search", badges.search],
    ["settings", badges.settings],
    ["sparkle", badges.sparkle],
    ["user", badges.user],
  ]),

  // Tag: the point takes the bottom right, so marks go top right
  ...variants("tag", tag, [
    ["check", badgeAt(badges.check, "top-right")],
    ["minus", badgeAt(badges.minus, "top-right")],
    ["info", badgeAt(badges.info, "top-right")],
    ["off", [slashFrom([2.75, 13.25], [13.25, 2.75])]],
  ]),

  // Trash
  {
    name: "trash-lines",
    shapes: [...trash, line([6.5, 7.25], [6.5, 11.25]), line([9.5, 7.25], [9.5, 11.25])],
  },
  // The x inside the can: the body is a container
  { name: "trash-x", shapes: [...trash, line([6.25, 7.5], [9.75, 11]), line([9.75, 7.5], [6.25, 11])] },

  // User: user-search's figure with a mark bottom right
  ...variants("user", user, [
    ["ban", badges.ban],
    ["bookmark", badges.bookmark],
    ["clock", badges.clock],
    ["cloud", badges.cloud],
    ["more", badges.dots],
    ["down", badges.down],
    ["up", badges.up],
    ["left", badges.left],
    ["right", badges.right],
    ["globe", badges.globe],
    ["heart", badges.heart],
    ["link", badges.link],
    ["message", badges.message],
    ["music", badges.music],
    ["pen", badges.pen],
    ["pin", badges.pin],
    ["settings", badges.settings, ["user-cog"]],
    ["sparkle", badges.sparkle],
    ["switch", badges.switch],
    ["sync", badges.sync],
  ]),
  { name: "user-focus", shapes: [...scanCorners, ...userFigure] },
  { name: "user-circle-sparkle", shapes: [...userCircle, ...badges.sparkle] },

  // Users
  ...variants("users", users, [
    ["alert", badges.alert],
    ["bookmark", badges.bookmark],
    ["check", badges.check],
    ["cloud", badges.cloud],
    ["more", badges.dots],
    ["flag", badges.flag],
    ["heart", badges.heart],
    ["key", badges.key],
    ["link", badges.link],
    ["lock", badges.lock],
    ["minus", badges.minus],
    ["plus", badges.plus],
    ["pin", badges.pin],
    ["search", badges.search],
    ["settings", badges.settings],
    ["shield", badges.shield],
    ["sparkle", badges.sparkle],
    ["star", badges.star],
  ]),

  // Volume
  { name: "volume-plus", shapes: [...volumeSpeaker, line([13, 6.75], [13, 9.25]), line([11.75, 8], [14.25, 8])] },

  // Wifi
  { name: "wifi-zero", note: "Only wifi's dot, where wifi has it", shapes: [wifi[0]!] },
  {
    name: "hotspot",
    shapes: [
      // On the circle grid: the outer arc is the ring, all three around the center
      markDot(8, 8),
      { type: "path", d: "M5.88 10.12 A3 3 0 1 1 10.12 10.12" },
      { type: "path", d: "M3.58 12.42 A6.25 6.25 0 1 1 12.42 12.42" },
    ],
  },
  // Wifi's dot sits where a badge would cut it, so it comes last, uncut. The gear and the sync arrow reach far enough
  // left to cover it, so those two come smaller, still on the corner (15.25): the gear 20%, the sync arrow only 10%, so
  // its head still reads
  ...(
    [
      ["lock", badges.lock],
      ["pen", badges.pen],
      ["settings", scaled(badges.settings, 0.8, [9.45, 9.45]), ["wifi-cog"]],
      ["sync", scaled(badges.sync, 0.9, [8.725, 8.725])],
    ] as [string, IconShape[], string[]?][]
  ).map(([mod, mark, aliases]) => ({
    name: `wifi-${mod}`,
    ...(aliases ? { aliases } : {}),
    shapes: [...wifi.slice(1), ...mark, wifi[0]!],
  })),
]
