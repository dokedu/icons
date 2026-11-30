import { coreIcons } from "./core.ts"
// Devices and connectivity
import type { IconDraft, IconShape } from "./engine.ts"
import { badges, dot, markDot, line, nudge, phoneHandset, ring, shapesOf, radiusFor } from "./kit.ts"

// Shared bases, copied from core.ts so each family keeps its parent's geometry
const alarmBody: IconShape = shapesOf(coreIcons, "alarm")[0]!
const alarmBells: IconShape[] = shapesOf(coreIcons, "alarm").slice(2)
const alarmHands: IconShape = shapesOf(coreIcons, "alarm")[1]!
const batteryShapes: IconShape[] = shapesOf(coreIcons, "battery")
const databaseShapes: IconShape[] = shapesOf(coreIcons, "database")
const monitorShapes: IconShape[] = shapesOf(coreIcons, "monitor")
// core's phone, exactly: the shared handset. Marks fit the free top right corner
const phoneShape: IconShape = phoneHandset
const bluetoothShape: IconShape = {
  type: "line",
  points: [
    [4.5, 5],
    [11.5, 11],
    [8, 14],
    [8, 2],
    [11.5, 5],
    [4.5, 11],
  ],
  radius: 0.5,
}
const mouseShapes: IconShape[] = [{ type: "rect", x: 4, y: 1.75, w: 8, h: 12.5, r: 4 }, line([8, 4.5], [8, 6.5])]
const touchpadShapes: IconShape[] = [
  { type: "rect", x: 1.75, y: 2.75, w: 12.5, h: 10.5, r: 2.5 },
  line([1.75, 9.75], [14.25, 9.75]),
  line([8, 9.75], [8, 13.25]),
]
const radioShapes: IconShape[] = [
  markDot(8, 8),
  { type: "path", d: "M5.88 5.88 A3 3 0 0 0 5.88 10.12", part: "wave" },
  { type: "path", d: "M10.12 5.88 A3 3 0 0 1 10.12 10.12", part: "wave" },
  { type: "path", d: "M3.76 3.76 A6 6 0 0 0 3.76 12.24", part: "wave" },
  { type: "path", d: "M12.24 3.76 A6 6 0 0 1 12.24 12.24", part: "wave" },
]
// A wide pill-shaped camera on a short stand, so it doesn't read as a microphone or a target
const webcamShapes: IconShape[] = nudge(
  [
    { type: "rect", x: 1.75, y: 2.75, w: 12.5, h: 7.5, r: 3.75 },
    { type: "circle", cx: 8, cy: 6.5, r: 1.75, part: "lens" },
    line([8, 10.25], [8, 13.75]),
    line([4.75, 13.75], [11.25, 13.75]),
  ],
  0,
  -0.25,
)
const vibratePhone: IconShape[] = [
  { type: "rect", x: 5.25, y: 2.75, w: 5.5, h: 10.5, r: 1.5 },
  { ...line([2, 5.5], [2, 10.5]), part: "wave" },
  { ...line([14, 5.5], [14, 10.5]), part: "wave" },
]
const powerShapes: IconShape[] = shapesOf(coreIcons, "power")
const smallPower: IconShape[] = [{ type: "path", d: "M6.07 5.95 A3 3 0 1 0 9.93 5.95" }, line([8, 4.75], [8, 8])]

// A sleeve of `size` from the top left corner, behind a disc: its lines end where they meet the disc
function album(size: number, cx: number, cy: number, r: number): IconShape[] {
  const round2 = (value: number) => Math.round(value * 100) / 100
  const [lo, hi, corner] = [1.75, 1.75 + size, 2]
  const rightEnd = round2(cy - Math.sqrt(r * r - (hi - cx) ** 2))
  const bottomEnd = round2(cx - Math.sqrt(r * r - (hi - cy) ** 2))
  return [
    {
      type: "path",
      d:
        `M${hi} ${rightEnd} V${lo + corner} A${corner} ${corner} 0 0 0 ${hi - corner} ${lo} H${lo + corner} ` +
        `A${corner} ${corner} 0 0 0 ${lo} ${lo + corner} V${hi - corner} A${corner} ${corner} 0 0 0 ${lo + corner} ${hi} H${bottomEnd}`,
    },
    { type: "circle", cx, cy, r },
    markDot(cx, cy),
  ]
}

const slash: IconShape = { ...line([2.75, 13.25], [13.25, 2.75]), part: "slash", cut: "left" }

// --- Round 2 shared parts
const coreShapes = (name: string): IconShape[] => coreIcons.find((icon) => icon.name === name)!.shapes
const laptopMinimal: IconShape[] = [
  { type: "rect", x: 2.75, y: 2.75, w: 10.5, h: 8, r: 2 },
  line([1.75, 13.75], [14.25, 13.75]),
]

// Bases from core, so a fix to the base reaches every variant
const smartphone = shapesOf(coreIcons, "smartphone")

// Bases with variants in this list, so a fix to the base reaches them
const tvMinimalShapes: IconShape[] = [
  { type: "rect", x: 1.75, y: 2.25, w: 12.5, h: 9.5, r: 2.5 },
  line([5, 13.75], [11, 13.75]),
]

export const devicesIcons: IconDraft[] = [
  // Alarm clock family, on core's alarm
  {
    name: "alarm-clock-check",
    shapes: [alarmBody, ...alarmBells, { ...line([5.75, 8.75], [7.25, 10.25], [10.25, 7.25]), part: "check" }],
  },
  { name: "alarm-clock-minus", shapes: [alarmBody, ...alarmBells, line([5.5, 8.75], [10.5, 8.75])] },
  {
    name: "alarm-clock-plus",
    shapes: [alarmBody, ...alarmBells, line([8, 6.25], [8, 11.25]), line([5.5, 8.75], [10.5, 8.75])],
  },
  { name: "alarm-clock-off", shapes: [alarmBody, alarmHands, ...alarmBells, slash] },
  {
    name: "antenna",
    note: "A rooftop mast: one pole with three crossbars getting shorter toward the bottom",
    shapes: [
      line([8, 2.5], [8, 13.5]),
      line([2.5, 2.5], [13.5, 2.5]),
      line([4, 5.5], [12, 5.5]),
      line([5.5, 8.5], [10.5, 8.5]),
    ],
  },

  // Battery family, on core's battery
  {
    name: "battery-full",
    shapes: [...batteryShapes, { type: "rect", x: 4, y: 6.75, w: 6.25, h: 2.5, r: 1, fill: true, part: "level" }],
  },
  {
    name: "battery-medium",
    shapes: [...batteryShapes, { type: "rect", x: 4, y: 6.75, w: 3.75, h: 2.5, r: 1, fill: true, part: "level" }],
  },
  {
    name: "battery-low",
    shapes: [...batteryShapes, { type: "rect", x: 4, y: 6.75, w: 1.5, h: 2.5, r: 0.75, fill: true, part: "level" }],
  },
  {
    name: "battery-plus",
    shapes: [...batteryShapes, line([7.125, 6.75], [7.125, 9.25]), line([5.875, 8], [8.375, 8])],
  },
  {
    name: "battery-charging",
    note: "A bolt taller than the battery, cutting through its top and bottom edges",
    shapes: [
      ...batteryShapes,
      // Sharp corners and a wide middle step, so it zigzags instead of wiggling
      { ...line([8.75, 2.75], [5.5, 8.25], [9.75, 7.75], [6.5, 13.25]), cut: "around", part: "bolt" },
    ],
  },

  // Bluetooth
  { name: "bluetooth", shapes: [bluetoothShape] },
  { name: "bluetooth-connected", shapes: [bluetoothShape, markDot(2.25, 8), markDot(13.75, 8)] },
  { name: "bluetooth-off", shapes: [bluetoothShape, slash] },

  // Cards, tapes, casting
  {
    name: "card-sim",
    shapes: [
      {
        type: "line",
        points: [
          [3.25, 1.75],
          [9.25, 1.75],
          [12.75, 5.25],
          [12.75, 14.25],
          [3.25, 14.25],
        ],
        closed: true,
        radius: 2.5,
        radii: [undefined, 0.75, 0.75],
      },
      { type: "rect", x: 6.25, y: 8, w: 3.5, h: 3.25, r: 1 },
    ],
  },
  {
    name: "cast",
    shapes: nudge(
      [
        {
          type: "line",
          points: [
            [1.75, 4.75],
            [1.75, 2.75],
            [14.25, 2.75],
            [14.25, 13.25],
            [11.25, 13.25],
          ],
          radius: 2.5,
        },
        { type: "path", d: "M1.75 10.75 A3.5 3.5 0 0 1 5.25 14.25", part: "wave" },
        { type: "path", d: "M1.75 7.75 A6.5 6.5 0 0 1 8.25 14.25", part: "wave" },
        markDot(2.25, 13.75),
      ],
      0,
      -0.5,
    ),
  },
  {
    name: "chevrons-left-right-ellipsis",
    shapes: [
      line([4.5, 4.5], [1.75, 8], [4.5, 11.5]),
      line([11.5, 4.5], [14.25, 8], [11.5, 11.5]),
      dot(5.25, 8),
      dot(8, 8),
      dot(10.75, 8),
    ],
  },

  // Power
  { name: "circle-power", shapes: [ring, ...nudge(smallPower, 0, 0.25)] },
  {
    name: "square-power",
    shapes: [{ type: "rect", x: 1.75, y: 1.75, w: 12.5, h: 12.5, r: 2.5 }, ...nudge(smallPower, 0, 0.25)],
  },
  { name: "power-off", shapes: [...powerShapes, slash] },

  // Databases, badges on core's database
  { name: "database-plus", shapes: [...databaseShapes, ...badges.plus] },
  { name: "database-minus", shapes: [...databaseShapes, ...badges.minus] },
  { name: "database-x", shapes: [...databaseShapes, ...badges.x] },
  { name: "database-check", shapes: [...databaseShapes, ...badges.check] },
  {
    name: "database-arrow-down",
    shapes: [...databaseShapes, ...badges.down],
  },
  {
    name: "database-arrow-up",
    shapes: [...databaseShapes, ...badges.up],
  },
  {
    name: "database-search",
    shapes: [...databaseShapes, ...badges.search],
  },

  // Discs and ports
  { name: "disc", shapes: [ring, { type: "circle", cx: 8, cy: 8, r: 2 }] },
  // A wide label ring with the spindle hole as a dot
  { name: "disc-2", shapes: [ring, { type: "circle", cx: 8, cy: 8, r: 3 }, markDot(8, 8)] },
  {
    name: "disc-3",
    shapes: [
      ring,
      { type: "circle", cx: 8, cy: 8, r: 1.75 },
      // Halfway between the hole and the rim, 0.75 clear of both
      { type: "path", d: "M8 4 A4 4 0 0 1 12 8", part: "shine" },
    ],
  },
  {
    name: "disc-album",
    note: "A record in front of its sleeve; the sleeve ends on the disc's edge, stacked like copy",
    shapes: album(9.5, 10, 10, 4.25),
  },
  {
    name: "eject",
    shapes: nudge(
      [
        {
          type: "line",
          points: [
            [8, 2.75],
            [13, 8.75],
            [3, 8.75],
          ],
          closed: true,
          radius: 1,
        },
        line([4, 12.75], [12, 12.75]),
      ],
      0,
      0,
    ),
  },
  {
    name: "hdmi-port",
    shapes: [
      {
        type: "line",
        points: [
          [1.75, 4.75],
          [14.25, 4.75],
          [14.25, 8.5],
          [12, 11.25],
          [4, 11.25],
          [1.75, 8.5],
        ],
        closed: true,
        radius: 1.5,
      },
      line([5, 8], [11, 8]),
    ],
  },
  {
    name: "usb-c-port",
    shapes: [{ type: "rect", x: 1.75, y: 5, w: 12.5, h: 6, r: 3 }, line([5, 8], [11, 8])],
  },
  {
    name: "memory-stick",
    shapes: [
      { type: "rect", x: 1.75, y: 3.25, w: 12.5, h: 7, r: 1.5 },
      line([4.75, 10.25], [4.75, 12.75]),
      line([8, 10.25], [8, 12.75]),
      line([11.25, 10.25], [11.25, 12.75]),
    ],
  },
  {
    name: "microchip",
    shapes: [
      { type: "rect", x: 4.25, y: 1.75, w: 7.5, h: 12.5, r: 2 },
      line([1.75, 4.75], [4.25, 4.75]),
      line([1.75, 8], [4.25, 8]),
      line([1.75, 11.25], [4.25, 11.25]),
      line([11.75, 4.75], [14.25, 4.75]),
      line([11.75, 8], [14.25, 8]),
      line([11.75, 11.25], [14.25, 11.25]),
    ],
  },
  {
    name: "pc-case",
    shapes: [
      { type: "rect", x: 3.75, y: 1.75, w: 8.5, h: 12.5, r: 2 },
      line([6.75, 4.75], [9.25, 4.75]),
      line([6.75, 7.75], [9.25, 7.75]),
      markDot(8, 11.25),
    ],
  },

  // Monitor family, on core's monitor: the screen holds the mark
  {
    name: "monitor-check",
    shapes: [...monitorShapes, { ...line([5.5, 6.75], [7.25, 8.25], [10.5, 5.25]), part: "check" }],
  },
  { name: "monitor-x", shapes: [...monitorShapes, line([6.5, 5.25], [9.5, 8.25]), line([9.5, 5.25], [6.5, 8.25])] },
  {
    name: "monitor-play",
    shapes: [
      ...monitorShapes,
      {
        type: "line",
        points: [
          [6.75, 4.75],
          [10.25, 6.75],
          [6.75, 8.75],
        ],
        closed: true,
        solid: true,
        radius: radiusFor(4, 0.2),
      },
    ],
  },
  { name: "monitor-pause", shapes: [...monitorShapes, line([6.5, 5.25], [6.5, 8.25]), line([9.5, 5.25], [9.5, 8.25])] },
  {
    name: "monitor-stop",
    shapes: [...monitorShapes, { type: "rect", x: 6.5, y: 5.25, w: 3, h: 3, r: 0.75, solid: true }],
  },
  {
    name: "monitor-up",
    shapes: [...monitorShapes, line([8, 8.5], [8, 5]), { ...line([6.25, 6.75], [8, 5], [9.75, 6.75]), part: "head" }],
  },
  {
    name: "monitor-down",
    shapes: [...monitorShapes, line([8, 5], [8, 8.5]), { ...line([6.25, 6.75], [8, 8.5], [9.75, 6.75]), part: "head" }],
  },
  {
    name: "screen-share",
    shapes: [
      ...monitorShapes,
      line([5.75, 8.5], [9.75, 4.75]),
      { ...line([6.75, 4.75], [9.75, 4.75], [9.75, 7.75]), part: "head" },
    ],
  },
  {
    name: "monitor-off",
    note: "The slash stops at the screen's bottom edge, so the stand stays whole",
    shapes: [...monitorShapes, { ...line([3.75, 11.25], [13.25, 1.75]), part: "slash", cut: "left" }],
  },
  {
    name: "monitor-activity",
    shapes: [
      ...monitorShapes,
      {
        type: "line",
        points: [
          [4.75, 6.75],
          [6.25, 6.75],
          [7.25, 5],
          [8.75, 8.5],
          [9.75, 6.75],
          [11.25, 6.75],
        ],
        radius: 0.5,
        part: "pulse",
      },
    ],
  },
  {
    name: "monitor-smartphone",
    shapes: [...monitorShapes, { type: "rect", x: 10.25, y: 6.75, w: 4, h: 7.5, r: 1.25, cut: "around" }],
  },

  // Mouse
  { name: "mouse", shapes: mouseShapes },
  {
    name: "mouse-off",
    note: "The mouse stays where mouse has it; the slash runs below the wheel so the wheel stays whole",
    shapes: [
      ...mouseShapes,
      {
        ...slash,
        points: [
          [4, 13.5],
          [13, 4.5],
        ],
      },
    ],
  },

  // Phone family, on core's phone: marks sit in the empty top right corner
  {
    name: "phone-call",
    shapes: [
      phoneShape,
      { type: "path", d: "M10.97 4.02 A1.25 1.25 0 0 1 11.98 5.03", part: "wave" },
      { type: "path", d: "M10.75 1.75 A3.5 3.5 0 0 1 14.25 5.25", part: "wave" },
    ],
  },
  {
    name: "rectangle-goggles",
    shapes: [
      {
        type: "line",
        points: [
          [1.75, 4.25],
          [14.25, 4.25],
          [14.25, 11.75],
          [10.75, 11.75],
          [8, 9.25],
          [5.25, 11.75],
          [1.75, 11.75],
        ],
        closed: true,
        radius: 2.5,
        radii: [undefined, undefined, undefined, 1, 1, 1],
      },
    ],
  },
  // Radio, broadcast and networking
  { name: "radio", shapes: radioShapes },
  {
    name: "radio-tower",
    shapes: nudge(
      [
        markDot(8, 5.5),
        { type: "path", d: "M6.23 3.73 A2.5 2.5 0 0 0 6.23 7.27", part: "wave" },
        { type: "path", d: "M9.77 3.73 A2.5 2.5 0 0 1 9.77 7.27", part: "wave" },
        { type: "path", d: "M3.5 2.35 A5.5 5.5 0 0 0 3.5 8.65", part: "wave" },
        { type: "path", d: "M12.5 2.35 A5.5 5.5 0 0 1 12.5 8.65", part: "wave" },
        line([5, 14.25], [8, 9], [11, 14.25]),
      ],
      0,
      -0.25,
    ),
  },
  {
    name: "router",
    shapes: [
      { type: "rect", x: 1.75, y: 8.25, w: 12.5, h: 5.5, r: 2 },
      markDot(4.75, 11),
      markDot(7.5, 11),
      line([11.25, 8.25], [11.25, 2.25]),
    ],
  },
  {
    name: "signal",
    shapes: [
      markDot(2, 13.5),
      line([5, 10.75], [5, 13.5]),
      line([8, 8], [8, 13.5]),
      line([11, 5.25], [11, 13.5]),
      line([14, 2.5], [14, 13.5]),
    ],
  },
  {
    name: "wifi-low",
    note: "core's wifi without its outer arc, dot and inner arc where wifi has them",
    shapes: coreShapes("wifi").slice(0, 2),
  },

  // Phones, tablets and screens
  {
    name: "smartphone-charging",
    note: "A small bolt up top, with smartphone's home dot below",
    shapes: [smartphone[0]!, { ...line([8.75, 4], [6.75, 6.5], [9.25, 6.5], [7.25, 9]), part: "bolt" }, smartphone[1]!],
  },
  {
    name: "tablet",
    shapes: [{ type: "rect", x: 2.75, y: 1.75, w: 10.5, h: 12.5, r: 2.5 }, line([7, 11.5], [9, 11.5])],
  },
  {
    name: "tablet-smartphone",
    shapes: [
      { type: "rect", x: 1.75, y: 1.75, w: 10, h: 12.5, r: 2.5 },
      { type: "rect", x: 9.75, y: 5.75, w: 4.5, h: 8.5, r: 1.25, cut: "around" },
    ],
  },
  { name: "touchpad", shapes: touchpadShapes },
  // The pad with its two buttons as short lines inside, instead of the divided bottom (like tv-minimal next to tv)
  {
    name: "touchpad-minimal",
    shapes: [touchpadShapes[0]!, line([4.75, 10.75], [7.25, 10.75]), line([8.75, 10.75], [11.25, 10.75])],
  },
  {
    name: "tv",
    shapes: [
      { type: "rect", x: 1.75, y: 4.25, w: 12.5, h: 9.5, r: 2.5 },
      { ...line([5, 1.75], [8, 4.25], [11, 1.75]), part: "antenna" },
    ],
  },
  {
    name: "tv-minimal",
    shapes: tvMinimalShapes,
  },
  {
    name: "tv-minimal-play",
    shapes: [
      ...tvMinimalShapes,
      {
        type: "line",
        points: [
          [6.75, 5],
          [10.25, 7],
          [6.75, 9],
        ],
        closed: true,
        solid: true,
        radius: radiusFor(4, 0.2),
      },
    ],
  },
  { name: "vibrate", shapes: vibratePhone },
  { name: "vibrate-off", shapes: [...vibratePhone, slash] },
  {
    name: "voicemail",
    shapes: [
      { type: "circle", cx: 4.25, cy: 8, r: 2.25 },
      { type: "circle", cx: 11.75, cy: 8, r: 2.25 },
      line([4.25, 10.25], [11.75, 10.25]),
    ],
  },
  { name: "webcam", shapes: webcamShapes },
  {
    name: "phone-incoming",
    shapes: [phoneShape, line([14, 2], [11, 5]), { ...line([11, 2.75], [11, 5], [13.25, 5]), part: "head" }],
  },
  {
    name: "phone-outgoing",
    shapes: [
      phoneShape,
      line([10.75, 5.25], [14.25, 1.75]),
      { ...line([11.75, 1.75], [14.25, 1.75], [14.25, 4.25]), part: "head" },
    ],
  },
  {
    name: "phone-forwarded",
    shapes: [
      phoneShape,
      line([11.25, 3.5], [14.25, 3.5]),
      { ...line([12.75, 2], [14.25, 3.5], [12.75, 5]), part: "head" },
    ],
  },
  {
    name: "phone-missed",
    shapes: [phoneShape, line([11, 2], [14, 5]), line([14, 2], [11, 5])],
  },

  // --- Round 2
  {
    name: "bluetooth-searching",
    shapes: [
      bluetoothShape,
      markDot(11.75, 8),
      { type: "path", d: "M13.52 6.23 A2.5 2.5 0 0 1 13.52 9.77", part: "wave" },
    ],
  },
  {
    name: "cable",
    note: "Two plugs, one up and one down, joined by one cable",
    shapes: [
      { type: "rect", x: 2.75, y: 3.75, w: 3, h: 3.5, r: 1 },
      line([4.25, 1.75], [4.25, 3.75]),
      { type: "path", d: "M4.25 7.25 V10.5 A1.75 1.75 0 0 0 7.75 10.5 V5.25 A2 2 0 0 1 11.75 5.25 V8.75" },
      { type: "rect", x: 10.25, y: 8.75, w: 3, h: 3.5, r: 1 },
      line([11.75, 12.25], [11.75, 14.25]),
    ],
  },
  {
    name: "dial",
    note: "A knob centred on the canvas, its ticks centred on the padding border so the dial reads big",
    shapes: [
      { type: "circle", cx: 8, cy: 8, r: 4.25 },
      { ...line([8, 8], [10.55, 5.45]), part: "pointer" },
      ...[135, 180, 225, 270, 315, 0, 45].map((degrees) => {
        const a = (degrees * Math.PI) / 180
        return markDot(Math.round((8 + Math.cos(a) * 7) * 100) / 100, Math.round((8 + Math.sin(a) * 7) * 100) / 100)
      }),
    ],
  },
  {
    name: "gpu",
    shapes: [
      line([1.75, 2.25], [1.75, 14.25]),
      {
        type: "line",
        points: [
          [1.75, 3.75],
          [14.25, 3.75],
          [14.25, 11.25],
          [1.75, 11.25],
        ],
        radius: 1.5,
        radii: [0, undefined, undefined, 0],
      },
      { type: "circle", cx: 5.5, cy: 7.5, r: 1.5 },
      { type: "circle", cx: 11, cy: 7.5, r: 1.5 },
      { ...line([5.25, 11.25], [5.25, 13.75], [10.75, 13.75], [10.75, 11.25]), radius: 0.5 },
    ],
  },
  // The cups fill the bottom corners, so the slash runs out to the left cup's corner to stick out past it
  {
    name: "headphones-off",
    aliases: ["headphone-off"],
    shapes: [
      ...coreShapes("headphones"),
      {
        ...slash,
        points: [
          [2.25, 13.75],
          [13.25, 2.75],
        ],
      } as IconShape,
    ],
  },
  {
    name: "headset",
    shapes: [
      { type: "path", d: "M1.75 8.25 A6.25 6.25 0 0 1 14.25 8.25", part: "band" },
      {
        type: "line",
        points: [
          [1.75, 8.25],
          [4.75, 8.25],
          [4.75, 12],
          [1.75, 12],
        ],
        closed: true,
        radii: [0, 1.5, 1, 1.5],
        part: "cup",
      },
      {
        type: "line",
        points: [
          [11.25, 8.25],
          [14.25, 8.25],
          [14.25, 12],
          [11.25, 12],
        ],
        closed: true,
        radii: [1.5, 0, 1.5, 1],
        part: "cup",
      },
      { type: "path", d: "M12.75 12 C12.75 13.4 11.9 14.25 10.5 14.25 H8.25", part: "mic" },
    ],
  },
  { name: "laptop-minimal", shapes: laptopMinimal },
  {
    name: "laptop-minimal-check",
    shapes: [...laptopMinimal, { ...line([5.5, 6.75], [7.25, 8.5], [10.5, 5.25]), part: "check" }],
  },
  {
    name: "mic-vocal",
    // Centred: the head and the cable reach further right than the handle reaches left
    shapes: nudge(
      [
        { type: "circle", cx: 10.5, cy: 5.5, r: 3.75 },
        // The handle tapers from the head to its end, like a cone
        {
          type: "line",
          points: [
            [6.97, 6.77],
            [3.65, 11.22],
            [4.78, 12.35],
            [9.23, 9.03],
          ],
          radius: 0.75,
        },
        // The cable leaves the handle's end in one wide bend, then a wave
        {
          type: "path",
          d: "M4.21 11.79 C3 13 2.5 14.25 4.25 14.25 C6 14.25 6.75 12.75 8.75 12.75 C10.25 12.75 10.75 13.75 12.25 13.75",
          part: "cable",
        },
      ],
      -0.75,
      0,
    ),
  },
  {
    name: "screen-reader",
    shapes: [
      { type: "rect", x: 1.75, y: 1.75, w: 9.5, h: 12.5, r: 2 },
      line([4.75, 5], [8.25, 5]),
      line([4.75, 8], [6.75, 8]),
      {
        type: "line",
        points: [
          [8.25, 10.5],
          [9.75, 10.5],
          [12.25, 8.5],
          [12.25, 15],
          [9.75, 13],
          [8.25, 13],
        ],
        closed: true,
        radius: 0.5,
        part: "badge",
        cut: "around",
      },
      { type: "path", d: "M14.25 10.25 A2.5 2.5 0 0 1 14.25 13.25", part: "badge", cut: "around" },
    ],
  },
  {
    name: "signal-high",
    shapes: [markDot(2, 13.5), line([5, 10.75], [5, 13.5]), line([8, 8], [8, 13.5]), line([11, 5.25], [11, 13.5])],
  },
  { name: "signal-medium", shapes: [markDot(2, 13.5), line([5, 10.75], [5, 13.5]), line([8, 8], [8, 13.5])] },
  { name: "signal-low", shapes: [markDot(2, 13.5), line([5, 10.75], [5, 13.5])] },
  { name: "signal-zero", shapes: [markDot(2, 13.5)] },
  {
    name: "wallpaper",
    shapes: [
      ...monitorShapes,
      { ...line([1.75, 9.5], [4.75, 6.5], [9.5, 11.25]), radius: 0.75 },
      { type: "circle", cx: 10.5, cy: 5.75, r: 1.25, part: "sun" },
    ],
  },
]
